'use client';

import { CircleCheck, CircleX, TriangleAlert } from 'lucide-react';
import { useId, useState } from 'react';

type PaletteMode = 'light' | 'dark';

export type Palette = Record<
  PaletteMode,
  {
    text: string;
    background: string;
    actionText: string;
    actionBackground: string;
  }
>;

const rgbChannels = (color: string) =>
  [1, 3, 5].map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16));

const formatRgb = (color: string) => `RGB (${rgbChannels(color).join(', ')})`;

const luminance = (color: string) => {
  const [red, green, blue] = rgbChannels(color).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrastStatuses = {
  both: {
    Icon: CircleCheck,
    label: 'Both sizes pass',
    style: 'bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-200',
  },
  large: {
    Icon: TriangleAlert,
    label: 'Large text only',
    style: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-200',
  },
  neither: {
    Icon: CircleX,
    label: 'Neither size passes',
    style: 'bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-200',
  },
};

const ContrastSample = ({
  label,
  text,
  background,
}: {
  label: string;
  text: string;
  background: string;
}) => {
  const foreground = luminance(text);
  const surface = luminance(background);
  const ratio = (Math.max(foreground, surface) + 0.05) / (Math.min(foreground, surface) + 0.05);
  const regularPasses = ratio >= 4.5;
  const largePasses = ratio >= 3;
  const status = regularPasses ? 'both' : largePasses ? 'large' : 'neither';
  const { Icon, label: statusLabel, style } = contrastStatuses[status];
  // Truncate the display so a failing value never rounds up to a passing threshold.
  const displayRatio = (Math.floor(ratio * 100) / 100).toFixed(2);

  return (
    <div className="min-w-0 space-y-2">
      <h3 className="font-semibold">{label}</h3>
      <div
        className="space-y-2 rounded border border-gray-400 p-3"
        style={{ color: text, backgroundColor: background }}
        aria-hidden="true"
      >
        <p className="text-[16px]">Sample text</p>
        <p className="text-[24px]">Sample text</p>
      </div>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span>
          {text} on {background} ({displayRatio}:1)
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-semibold ${style}`}
        >
          <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
          {statusLabel}
        </span>
      </p>
      <p className="text-sm">
        {formatRgb(text)} on {formatRgb(background)}
      </p>
      <ul className="text-sm">
        <li>16 px regular · {regularPasses ? 'Meets' : 'Below'} AA (4.5:1)</li>
        <li>24 px regular · {largePasses ? 'Meets' : 'Below'} AA (3:1)</li>
      </ul>
    </div>
  );
};

const colorControlStyle =
  'inline-flex cursor-pointer items-center gap-3 rounded-md border border-gray-500 px-3 py-1.5 font-semibold hover:bg-muted focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-teal-800 dark:focus-within:outline-teal-200';

const ColorControl = ({
  label,
  color,
  onChange,
}: {
  label: string;
  color: string;
  onChange: (color: string) => void;
}) => {
  const labelId = useId();
  const valueId = useId();

  return (
    <label className={colorControlStyle}>
      <span>
        <span id={labelId} className="block">
          {label}
        </span>
        <span id={valueId} className="block text-sm font-normal">
          {formatRgb(color)}
        </span>
      </span>
      <input
        type="color"
        aria-labelledby={labelId}
        aria-describedby={valueId}
        className="h-8 w-10 shrink-0 cursor-pointer"
        value={color}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
};

export const PaletteWorkbench = ({ defaults }: { defaults: Palette }) => {
  const [mode, setMode] = useState<PaletteMode>('light');
  const [palette, setPalette] = useState(defaults);
  const colors = palette[mode];
  const colorHintId = useId();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2">
          Preview mode
          <select
            className="rounded border border-gray-500 bg-background p-2"
            value={mode}
            onChange={(event) => setMode(event.target.value === 'dark' ? 'dark' : 'light')}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
        <button
          type="button"
          className="rounded border border-gray-500 px-3 py-2"
          onClick={() => setPalette(defaults)}
        >
          Reset palette
        </button>
      </div>
      <fieldset aria-describedby={colorHintId} className="flex flex-wrap gap-3">
        <legend className="mb-2 font-semibold">Change action colors</legend>
        <p id={colorHintId} className="w-full text-sm">
          Select either swatch to open the color picker.
        </p>
        <ColorControl
          label="Edit text color"
          color={colors.actionText}
          onChange={(actionText) => setPalette({ ...palette, [mode]: { ...colors, actionText } })}
        />
        <ColorControl
          label="Edit background color"
          color={colors.actionBackground}
          onChange={(actionBackground) =>
            setPalette({ ...palette, [mode]: { ...colors, actionBackground } })
          }
        />
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2" aria-live="polite">
        <ContrastSample
          label="Page text and surface"
          text={colors.text}
          background={colors.background}
        />
        <ContrastSample
          label="Action text and background"
          text={colors.actionText}
          background={colors.actionBackground}
        />
      </div>
    </div>
  );
};
