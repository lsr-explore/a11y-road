import { useId } from 'react';

export interface BarChartDatum {
  id: string;
  label: string;
  value: number;
}

export interface BarChartProps {
  /** Values must be finite and nonnegative. */
  data: readonly BarChartDatum[];
  label: string;
  describedBy?: string;
  unit?: string;
  /** Minimum upper bound for the scale. The scale grows to fit larger values. */
  maximum?: number;
}

export const BarChart = ({ data, label, describedBy, unit, maximum = 1 }: BarChartProps) => {
  const labelId = useId();
  const scaleMaximum = data.reduce(
    (largest, { value }) => Math.max(largest, value),
    Math.max(1, maximum),
  );

  const valueColumnWidth = data.reduce(
    (longest, { value }) => Math.max(longest, String(value).length),
    0,
  );

  return (
    <figure className="space-y-3 rounded-lg border border-gray-400 bg-white p-4 sm:p-6 dark:border-gray-500 dark:bg-gray-900">
      <figcaption id={labelId} className="text-lg font-semibold">
        {label}
      </figcaption>
      <div
        role="img"
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        className="grid items-center gap-x-2 gap-y-3 tabular-nums"
        style={{ gridTemplateColumns: `fit-content(30%) minmax(0, 1fr) ${valueColumnWidth}ch` }}
      >
        <div className="col-start-2 flex justify-between gap-2 border-b border-gray-600 pb-2 text-sm dark:border-gray-400">
          <span>0</span>
          <span>
            {scaleMaximum} {unit}
          </span>
        </div>
        {data.map(({ id, label, value }) => (
          <div key={id} className="col-span-full grid grid-cols-subgrid items-center">
            <span className="break-words">{label}</span>
            <div className="border-l border-gray-600 dark:border-gray-400">
              <div
                className="relative h-8 bg-teal-800 dark:bg-teal-300"
                style={{ width: `${(value / scaleMaximum) * 100}%` }}
              >
                <span className="absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap">
                  {value}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
};
