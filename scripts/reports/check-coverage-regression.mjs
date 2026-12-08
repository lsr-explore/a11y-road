import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const suites = ['apps/a11y-road', 'libs/a11y-kit', 'libs/a11y-ui'];
const metrics = ['statements', 'branches', 'functions', 'lines'];

const readSummary = (directory, suite) => {
  const path = join(directory, suite, 'coverage-summary.json');
  const { total } = JSON.parse(readFileSync(path, 'utf8'));
  for (const metric of metrics) {
    const counts = total?.[metric];
    if (
      !Number.isSafeInteger(counts?.covered) ||
      !Number.isSafeInteger(counts?.total) ||
      counts.covered < 0 ||
      counts.covered > counts.total
    ) {
      throw new Error(`Invalid ${metric} coverage totals in ${path}`);
    }
  }
  return total;
};

const percentage = ({ covered, total }) => (total === 0 ? 100 : (covered / total) * 100);
const format = (counts) => `${percentage(counts).toFixed(4)}% (${counts.covered}/${counts.total})`;

const [baseDirectory, currentDirectory] = process.argv.slice(2);
if (!baseDirectory || !currentDirectory) {
  throw new Error('Usage: node scripts/reports/check-coverage-regression.mjs <base> <current>');
}

for (const suite of suites) {
  const current = readSummary(currentDirectory, suite);
  // Older target commits have no a11y-ui suite.
  if (
    suite === 'libs/a11y-ui' &&
    !existsSync(join(baseDirectory, suite, 'coverage-summary.json'))
  ) {
    console.log(`No base coverage for ${suite}; Vitest enforces the per-file thresholds.`);
    continue;
  }
  const base = readSummary(baseDirectory, suite);
  for (const metric of metrics) {
    const before = base[metric];
    const after = current[metric];
    const comparison = `${suite} ${metric}: ${format(before)} → ${format(after)}`;
    if (percentage(after) < percentage(before)) {
      console.error(`Coverage decreased: ${comparison}`);
      process.exitCode = 1;
    } else {
      console.log(comparison);
    }
  }
}
