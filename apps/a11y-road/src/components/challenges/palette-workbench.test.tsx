import { fireEvent, render, screen } from '@testing-library/react';
import { PaletteWorkbench, type Palette } from './palette-workbench';

const defaults: Palette = {
  light: {
    text: '#111827',
    background: '#ffffff',
    actionText: '#ffffff',
    actionBackground: '#085e57',
  },
  dark: {
    text: '#ffffff',
    background: '#111827',
    actionText: '#000000',
    actionBackground: '#99f6e4',
  },
};

// @trace flow=learning.booking-challenge category=a11y
it('shows and describes the current RGB values for both color pickers', () => {
  render(<PaletteWorkbench defaults={defaults} />);

  const text = screen.getByLabelText('Edit text color');
  const background = screen.getByLabelText('Edit background color');
  const mode = screen.getByLabelText('Preview mode');
  expect(text).toHaveAccessibleDescription('RGB (255, 255, 255)');
  expect(background).toHaveAccessibleDescription('RGB (8, 94, 87)');
  expect(screen.getByText('RGB (17, 24, 39) on RGB (255, 255, 255)')).toBeVisible();

  fireEvent.input(text, { target: { value: '#010203' } });
  fireEvent.input(background, { target: { value: '#abcdef' } });
  expect(text).toHaveAccessibleDescription('RGB (1, 2, 3)');
  expect(background).toHaveAccessibleDescription('RGB (171, 205, 239)');
  expect(screen.getByText('RGB (1, 2, 3) on RGB (171, 205, 239)')).toBeVisible();

  fireEvent.change(mode, { target: { value: 'dark' } });
  expect(text).toHaveAccessibleDescription('RGB (0, 0, 0)');
  expect(background).toHaveAccessibleDescription('RGB (153, 246, 228)');

  fireEvent.click(screen.getByRole('button', { name: 'Reset palette' }));
  fireEvent.change(mode, { target: { value: 'light' } });
  expect(text).toHaveAccessibleDescription('RGB (255, 255, 255)');
  expect(background).toHaveAccessibleDescription('RGB (8, 94, 87)');
});
