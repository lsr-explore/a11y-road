import { expect, test } from '@playwright/test';
import { openExample, openExamplesPanel } from './open-example';

test(
  'the chart is visual only in Broken mode and has an equivalent table in Accessible mode',
  {
    annotation: [
      { type: 'flow', description: 'clinic.results' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page: map }) => {
    await map.setViewportSize({ width: 320, height: 800 });
    await map.goto('/criteria-map/p1-g11');
    const page = await openExample(map.getByRole('link', { name: 'Try hemoglobin chart' }));
    await expect(page).toHaveURL(
      /\/maple-valley-health\/test-results\?example=test-results-hemoglobin-chart#hemoglobin$/,
    );

    const example = page.getByRole('region', { name: 'Hemoglobin chart' });
    const chart = example.getByRole('img', { name: 'Hemoglobin over time' });
    await expect(example.getByText('Hemoglobin over time', { exact: true })).toBeVisible();
    await expect(chart).toHaveCount(0);
    await expect(example.locator('table')).toHaveCount(0);
    await expect(example.locator('#hemoglobin-summary')).toHaveCount(0);

    await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
    await expect(chart).toBeVisible();
    await expect(chart).toHaveAccessibleDescription(/rose from 12\.4 to 13\.8 g\/dL/);
    const data = example.getByRole('table', { name: 'Hemoglobin results by date' });
    await expect(data).toBeVisible();
    await expect(data.getByRole('row')).toHaveCount(4);
    await expect(data.getByRole('rowheader', { name: 'October 5, 2026' })).toBeVisible();
    await expect(data.getByRole('cell', { name: '13.8' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      320,
    );
  },
);

test(
  'the visual results grid becomes a semantic table with associated headers',
  {
    annotation: [
      { type: 'flow', description: 'clinic.results' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page: map }) => {
    await map.goto('/criteria-map/p1-g13');
    const page = await openExample(map.getByRole('link', { name: 'Potassium results table' }));
    await expect(page).toHaveURL(/\/maple-valley-health\/test-results#potassium-data$/);
    await openExamplesPanel(page);

    const panel = page.getByRole('complementary', { name: 'WCAG examples' });
    await expect(panel.getByRole('heading', { name: 'Test Results WCAG Examples' })).toBeVisible();
    const chartCard = panel.locator('#test-results-hemoglobin-chart');
    const tableCard = panel.locator('#test-results-potassium-table');
    const example = page.getByRole('region', { name: 'Potassium table' });
    const table = example.getByRole('table', { name: 'Potassium results by date' });
    await expect(chartCard).toContainText('missing from the accessibility tree');
    await expect(tableCard).toContainText('no associated headers or row and column positions');
    await expect(example.getByText('October 12, 2026', { exact: true })).toBeVisible();
    await expect(example.getByText('4.3', { exact: true })).toBeVisible();
    await expect(table).toHaveCount(0);
    await expect(example.getByRole('columnheader')).toHaveCount(0);

    await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
    await expect(chartCard).toContainText('Find the named chart and its trend summary');
    await expect(tableCard).toContainText('Navigate the semantic table');
    await tableCard
      .getByRole('button', { name: 'Jump to example: Potassium results table' })
      .click();
    await expect(table).toBeInViewport();
    await expect(example).toHaveAttribute('data-a11y-selected', '');
    await expect(table.getByRole('row')).toHaveCount(4);
    await expect(table.getByRole('columnheader')).toHaveText(['Test date', 'Result (mmol/L)']);
    const lastRow = table.getByRole('row').last();
    await expect(lastRow.getByRole('rowheader')).toHaveText('October 12, 2026');
    await expect(lastRow.getByRole('rowheader')).toHaveAttribute('scope', 'row');
    await expect(lastRow.getByRole('cell')).toHaveText('4.3');
  },
);
