import { expect, it } from 'vitest';
import { contrastRatio, hslToRgb, hexToRgb } from './contrast';

// @trace flow=learning.booking-challenge category=data
it('retains fractional channel values when measuring a near-threshold color', () => {
  const gray = hslToRgb(0, 0, 46.55);
  expect(gray.red).toBeCloseTo(118.7025);
  expect(contrastRatio(gray, hexToRgb('#ffffff'))).toBeLessThan(4.5);
});

// @trace flow=learning.booking-challenge category=data
it('wraps hue and converts saturated colors to the expected channels', () => {
  expect(hslToRgb(-120, 100, 50)).toEqual(hexToRgb('#0000ff'));
  expect(hslToRgb(480, 100, 50)).toEqual(hexToRgb('#00ff00'));
});
