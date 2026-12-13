import type { ReactNode } from 'react';
import { PaletteWorkbench, type Palette } from './palette-workbench';

export const ContrastPractice = ({
  children,
  palette,
}: {
  children: ReactNode;
  palette: Palette;
}) => (
  <div className="space-y-3 border-t border-gray-400 pt-4">
    <h4 className="font-semibold">Practice text contrast</h4>
    <p>{children}</p>
    <PaletteWorkbench defaults={palette} />
  </div>
);
