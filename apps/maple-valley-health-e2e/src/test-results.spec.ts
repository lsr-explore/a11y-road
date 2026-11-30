import { expect, test } from '@playwright/test';

test('the criteria map links to a chart with an equivalent results table', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/criteria-map/p1-g11');
  await page.getByRole('link', { name: 'Hemoglobin chart' }).click();

  await expect(page).toHaveURL(/\/maple-valley-health\/test-results#hemoglobin$/);
  await expect(page.getByText('Hemoglobin over time', { exact: true })).toBeVisible();
  const chart = page.getByRole('img', { name: 'Hemoglobin over time' });
  await expect(chart).toBeVisible();
  await expect(chart).toHaveAccessibleDescription(/rose from 12\.4 to 13\.8 g\/dL/);

  const table = page.getByRole('table', { name: 'Hemoglobin results by date' });
  await expect(table.getByRole('row')).toHaveCount(4);
  await expect(table.getByRole('rowheader', { name: 'October 5, 2026' })).toBeVisible();
  await expect(table.getByRole('cell', { name: '13.8' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
