/**
 * @module contrast
 * @description Utilities for calculating contrast ratios and checking against WCAG accessibility standards.
 */

import { hexToRgb } from './converters';
import { getLuminance } from './luminance';

/**
 * Calculates the contrast ratio between two hex colors using the WCAG formula.
 * 
 * Why it exists: To provide a numerical measure of the readability of text against its background.
 * 
 * @param {string} color1 - The first hex color string (e.g., "#000000").
 * @param {string} color2 - The second hex color string (e.g., "#FFFFFF").
 * @returns {number} The contrast ratio (a value between 1 and 21).
 * 
 * Assumptions:
 * - If either color is invalid, the function returns a safe default of 1 (no contrast).
 */
export const getContrastRatio = (color1: string, color2: string): number => {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  
  if (!rgb1 || !rgb2) return 1;
  
  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  
  return (brightest + 0.05) / (darkest + 0.05);
};

/**
 * Checks if a color combination meets specified WCAG contrast standards.
 * 
 * Why it exists: To programmatically verify if UI elements are accessible to users with visual impairments.
 * 
 * @param {string} foreground - Hex color of the foreground (e.g., text).
 * @param {string} background - Hex color of the background.
 * @param {'AA' | 'AAA'} [level='AA'] - The WCAG level to check against.
 * @param {'normal' | 'large'} [size='normal'] - The text size ('normal' or 'large').
 * 
 * @returns {{ passes: boolean; ratio: number; required: number }} An object containing:
 * - passes: Whether the combination meets the requirement.
 * - ratio: The actual calculated contrast ratio.
 * - required: The minimum required ratio for the specified level and size.
 */
export const meetsWCAGStandards = (
  foreground: string, 
  background: string, 
  level: 'AA' | 'AAA' = 'AA',
  size: 'normal' | 'large' = 'normal'
): { passes: boolean; ratio: number; required: number } => {
  const ratio = getContrastRatio(foreground, background);
  
  const requirements = {
    'AA': { normal: 4.5, large: 3 },
    'AAA': { normal: 7, large: 4.5 }
  };
  
  const required = requirements[level][size];
  
  return {
    passes: ratio >= required,
    ratio,
    required
  };
};
