import { expect, test } from '@playwright/test';

test('the A11y Road homepage links to the criteria map and includes the guide after the options', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'A11y Road', level: 1 })).toBeVisible();
  const mapOption = page.getByRole('link', { name: /^WCAG 2\.2 Criteria Map/ });
  await expect(mapOption).toHaveAttribute('href', '/criteria-map');
  const guide = page.getByRole('region', { name: 'A11y Road Guide' });
  const mainHeadings = await page
    .getByRole('main')
    .getByRole('heading', { level: 2 })
    .allTextContents();
  expect(mainHeadings).toEqual([
    'A11y Workflow Tutorial',
    'Maple Valley Health Demo',
    'WCAG 2.2 Criteria Map',
    'A11y Road Guide',
  ]);
  await expect(guide.getByRole('heading', { level: 3 })).toHaveText([
    'Plan from a mockup',
    'Find barriers',
    'Experience the accessible version',
    'Explore the criteria map',
  ]);
  await guide.getByText('Reveal example requirements', { exact: true }).click();
  await expect(
    guide.getByText('Provide an equivalent text alternative', { exact: false }),
  ).toBeVisible();

  await page.goto('/maple-valley-health/getting-started');
  await expect(page).toHaveURL(/\/#guide$/);
  await expect(guide).toBeVisible();
});
