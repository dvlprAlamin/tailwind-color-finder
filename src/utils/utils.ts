import { tailwindColors } from '../data/tailwind-colors';

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface ColorMatch {
  name: string;
  shade: string;
  hex: string;
  distance: number;
  className: string;
  isExact: boolean;
}

const hexToRgb = (hex: string): RGB | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

const colorDistance = (color1: string, color2: string): number => {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  if (!rgb1 || !rgb2) return Infinity;
  return Math.sqrt(
    Math.pow(rgb1.r - rgb2.r, 2) +
      Math.pow(rgb1.g - rgb2.g, 2) +
      Math.pow(rgb1.b - rgb2.b, 2)
  );
};

export const findClosestColors = (inputHex: string): ColorMatch[] => {
  if (!inputHex) return [];

  const normalizedInput = inputHex.startsWith('#') ? inputHex : `#${inputHex}`;
  if (!/^#[0-9A-F]{6}$/i.test(normalizedInput)) return [];

  const matches: ColorMatch[] = [];

  Object.entries(tailwindColors).forEach(([colorName, shades]) => {
    Object.entries(shades).forEach(([shade, hex]) => {
      const distance = colorDistance(normalizedInput, hex);
      matches.push({
        name: colorName,
        shade,
        hex,
        distance,
        className: `${colorName}-${shade}`,
        isExact: distance === 0,
      });
    });
  });

  return matches.sort((a, b) => a.distance - b.distance).slice(0, 10);
};
