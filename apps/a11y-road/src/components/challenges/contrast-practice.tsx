import type { ReactNode } from 'react';
import { PaletteWorkbench, type Palette } from './palette-workbench';

export const clinicPalette: Palette = {
  light: {
    text: '#111827',
    background: '#ffffff',
    actionText: '#ffffff',
    actionBackground: '#0d9488',
  },
  dark: {
    text: '#f3f4f6',
    background: '#111827',
    actionText: '#ccfbf1',
    actionBackground: '#134e4a',
  },
};

export const ContrastPractice = ({ children }: { children: ReactNode }) => (
  <div className="space-y-3 border-t border-gray-400 pt-4">
    <h4 className="font-semibold">Practice text contrast</h4>
    <p>{children}</p>
    <PaletteWorkbench defaults={clinicPalette} />
  </div>
);
