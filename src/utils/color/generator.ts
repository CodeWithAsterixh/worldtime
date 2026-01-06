/**
 * @module generator
 * @description Provides logic for generating accessible color variations and palettes based on a base color.
 */

import { hexToRgb, rgbToHex, rgbToHsl, hslToRgb } from './converters';
import { getLuminance } from './luminance';
import { getContrastRatio } from './contrast';

/**
 * Generates an accessible secondary color based on a primary color and target background.
 * Uses HSL adjustments to find a color with sufficient contrast.
 * 
 * Why it exists: Automating the selection of accessible color schemes helps developers maintain 
 * accessibility standards without manual trial and error.
 * 
 * @param {string} primaryColor - The base primary hex color.
 * @param {string} [targetBackground='#ffffff'] - The background hex color to check contrast against.
 * @param {'lighter' | 'darker' | 'auto'} [preference='auto'] - Preference for generating a color that is lighter or darker than the primary.
 * 
 * @returns {Object} An object with the generated secondary color and its contrast properties.
 * @returns {string} secondary - The generated accessible hex color.
 * @returns {number} contrastRatio - The calculated contrast ratio between secondary and background.
 * @returns {boolean} meetsAA - Whether the generated color meets WCAG AA standards.
 * @returns {boolean} meetsAAA - Whether the generated color meets WCAG AAA standards.
 * @returns {string[]} alternatives - A list of other color candidates that were considered.
 */
export const generateAccessibleSecondary = (
  primaryColor: string,
  targetBackground: string = '#ffffff',
  preference: 'lighter' | 'darker' | 'auto' = 'auto'
): { 
  secondary: string; 
  contrastRatio: number; 
  meetsAA: boolean; 
  meetsAAA: boolean;
  alternatives: string[];
} => {
  const primaryRgb = hexToRgb(primaryColor);
  if (!primaryRgb) {
    return {
      secondary: primaryColor,
      contrastRatio: 1,
      meetsAA: false,
      meetsAAA: false,
      alternatives: []
    };
  }

  const primaryHsl = rgbToHsl(primaryRgb.r, primaryRgb.g, primaryRgb.b);
  const backgroundRgb = hexToRgb(targetBackground);
  const backgroundLuminance = backgroundRgb ? getLuminance(backgroundRgb.r, backgroundRgb.g, backgroundRgb.b) : 1;
  
  // Determine if we should go lighter or darker
  let shouldGoLighter = preference === 'lighter';
  if (preference === 'auto') {
    shouldGoLighter = backgroundLuminance > 0.5;
  } else if (preference === 'darker') {
    shouldGoLighter = false;
  }

  const alternatives: string[] = [];
  let bestColor = primaryColor;
  let bestRatio = getContrastRatio(primaryColor, targetBackground);

  // Try different lightness values
  const lightnessAdjustments = shouldGoLighter 
    ? [10, 20, 30, 40, 50, -10, -20, -30, -40] 
    : [-10, -20, -30, -40, -50, 10, 20, 30, 40];

  for (const adjustment of lightnessAdjustments) {
    const newLightness = Math.max(0, Math.min(100, primaryHsl.l + adjustment));
    const newRgb = hslToRgb(primaryHsl.h, primaryHsl.s, newLightness);
    const newHex = rgbToHex(newRgb.r, newRgb.g, newRgb.b);
    const ratio = getContrastRatio(newHex, targetBackground);

    alternatives.push(newHex);

    if (ratio > bestRatio) {
      bestColor = newHex;
      bestRatio = ratio;
    }

    // If we found a color that meets AAA standards, use it
    if (ratio >= 7) {
      bestColor = newHex;
      bestRatio = ratio;
      break;
    }
  }

  // Try saturation adjustments if we still don't have good contrast
  if (bestRatio < 4.5) {
    const saturationAdjustments = [-20, -40, -60, 20];
    
    for (const satAdjustment of saturationAdjustments) {
      for (const lightAdjustment of lightnessAdjustments.slice(0, 5)) {
        const newSaturation = Math.max(0, Math.min(100, primaryHsl.s + satAdjustment));
        const newLightness = Math.max(0, Math.min(100, primaryHsl.l + lightAdjustment));
        const newRgb = hslToRgb(primaryHsl.h, newSaturation, newLightness);
        const newHex = rgbToHex(newRgb.r, newRgb.g, newRgb.b);
        const ratio = getContrastRatio(newHex, targetBackground);

        if (ratio > bestRatio) {
          bestColor = newHex;
          bestRatio = ratio;
          alternatives.push(newHex);
        }

        if (ratio >= 7) break;
      }
      if (bestRatio >= 7) break;
    }
  }

  return {
    secondary: bestColor,
    contrastRatio: bestRatio,
    meetsAA: bestRatio >= 4.5,
    meetsAAA: bestRatio >= 7,
    alternatives: [...new Set(alternatives)].slice(0, 8)
  };
};

/**
 * Generates a complete accessible color palette based on a single primary color.
 * Includes derived colors for secondary, success, warning, error, info, light, and dark states.
 * 
 * Why it exists: To provide a consistent, cohesive, and accessible color scheme for the entire 
 * application based on a single user-selected or brand color.
 * 
 * @param {string} primaryColor - The base primary hex color.
 * @returns {Object} A complete palette object with hex color strings.
 */
export const generateAccessiblePalette = (primaryColor: string): {
  primary: string;
  secondary: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  light: string;
  dark: string;
} => {
  const primaryRgb = hexToRgb(primaryColor);
  if (!primaryRgb) {
    return {
      primary: primaryColor,
      secondary: '#6B7280',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
      light: '#F9FAFB',
      dark: '#1F2937'
    };
  }

  // Generate secondary color
  const secondaryResult = generateAccessibleSecondary(primaryColor, '#ffffff', 'auto');
  
  // Generate other colors based on primary hue but with different saturations and lightness
  const successRgb = hslToRgb(140, 60, 45); // Green
  const warningRgb = hslToRgb(45, 90, 50); // Orange
  const errorRgb = hslToRgb(0, 75, 55); // Red
  const infoRgb = hslToRgb(210, 80, 50); // Blue

  return {
    primary: primaryColor,
    secondary: secondaryResult.secondary,
    success: rgbToHex(successRgb.r, successRgb.g, successRgb.b),
    warning: rgbToHex(warningRgb.r, warningRgb.g, warningRgb.b),
    error: rgbToHex(errorRgb.r, errorRgb.g, errorRgb.b),
    info: rgbToHex(infoRgb.r, infoRgb.g, infoRgb.b),
    light: '#F9FAFB',
    dark: '#1F2937'
  };
};
