/**
 * @module converters
 * @description Provides functions for converting color values between different formats such as Hex, RGB, and HSL.
 * These utilities are essential for manipulating colors and performing contrast calculations.
 */

/**
 * Converts a hex color string to an RGB object.
 * 
 * Why it exists: Hex strings are the most common way to represent colors in web design, 
 * but RGB values are needed for mathematical operations like luminance and contrast calculations.
 * 
 * Assumptions:
 * - The input string should be a valid hex color (3 or 6 characters, with or without '#').
 * - Invalid hex strings will result in a null return value.
 * 
 * @param {string} hex - The hex color string (e.g., "#FFFFFF" or "FFFFFF").
 * @returns {{ r: number; g: number; b: number } | null} An object with r, g, b values (0-255), or null if the input is invalid.
 */
export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

/**
 * Converts RGB values to a hex color string.
 * 
 * Why it exists: To convert processed color values back into a format that can be easily used in CSS or stored.
 * 
 * Inputs:
 * @param {number} r - Red component (0-255).
 * @param {number} g - Green component (0-255).
 * @param {number} b - Blue component (0-255).
 * 
 * @returns {string} A hex color string starting with "#" (e.g., "#ffffff").
 * 
 * Side effects: None.
 */
export const rgbToHex = (r: number, g: number, b: number): string => {
  return "#" + [r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  }).join("");
};

/**
 * Converts RGB values to HSL (Hue, Saturation, Lightness).
 * 
 * Why it exists: HSL is often more intuitive for humans to work with when adjusting lightness or saturation 
 * while keeping the same hue, which is useful for generating accessible color variants.
 * 
 * @param {number} r - Red component (0-255).
 * @param {number} g - Green component (0-255).
 * @param {number} b - Blue component (0-255).
 * @returns {{ h: number; s: number; l: number }} An object with h (0-360), s (0-100), and l (0-100).
 */
export const rgbToHsl = (r: number, g: number, b: number): { h: number; s: number; l: number } => {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: h = 0;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
};

/**
 * Converts HSL values back to RGB.
 * 
 * Why it exists: To convert color adjustments made in HSL back into RGB for hex conversion or direct CSS usage.
 * 
 * @param {number} h - Hue (0-360).
 * @param {number} s - Saturation (0-100).
 * @param {number} l - Lightness (0-100).
 * @returns {{ r: number; g: number; b: number }} An object with r, g, b values (0-255).
 */
export const hslToRgb = (h: number, s: number, l: number): { r: number; g: number; b: number } => {
  h /= 360;
  s /= 100;
  l /= 100;

  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1/6) return p + (q - p) * 6 * t;
    if (t < 1/2) return q;
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
    return p;
  };

  let r, g, b;

  if (s === 0) {
    r = g = b = l; // achromatic
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
};
