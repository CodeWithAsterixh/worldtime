/**
 * @module luminance
 * @description Provides functionality for calculating the relative luminance of colors.
 */

/**
 * Calculates the relative luminance of a color using the WCAG formula.
 * 
 * Why it exists: Relative luminance is the basis for calculating contrast ratios between colors, 
 * which is a key requirement for web accessibility (WCAG).
 * 
 * Inputs:
 * @param {number} r - Red component (0-255).
 * @param {number} g - Green component (0-255).
 * @param {number} b - Blue component (0-255).
 * 
 * @returns {number} The relative luminance (0-1), where 0 is darkest black and 1 is lightest white.
 * 
 * Assumptions:
 * - Inputs are within the 0-255 range.
 * - The formula used follows the sRGB color space definition for relative luminance.
 */
export const getLuminance = (r: number, g: number, b: number): number => {
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};
