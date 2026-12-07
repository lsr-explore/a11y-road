type Rgb = { red: number; green: number; blue: number };

export const hexToRgb = (color: string): Rgb => ({
  red: Number.parseInt(color.slice(1, 3), 16),
  green: Number.parseInt(color.slice(3, 5), 16),
  blue: Number.parseInt(color.slice(5, 7), 16),
});

/** WCAG 2.x relative luminance from an 8-bit sRGB triplet. */
const relativeLuminance = ({ red, green, blue }: Rgb): number => {
  const linearise = (channel: number) => {
    const scaled = channel / 255;
    return scaled <= 0.04045 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linearise(red) + 0.7152 * linearise(green) + 0.0722 * linearise(blue);
};

/**
 * WCAG 2.x contrast ratio, at full precision.
 *
 * Deliberately *not* rounded. Callers round for display; nothing rounds before
 * comparing against a bar. An earlier version rounded here to two decimals,
 * which meant a true 2.996:1 was compared as 3.00 and passed — the gate
 * agreeing with the report because both were reading the same rounded fiction.
 */
export const contrastRatio = (foreground: Rgb, background: Rgb): number => {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
};
