import { expect, test } from '@playwright/test';

test('the map filters all cards in a guideline across the detail pages', async ({ page }) => {
  await page.goto('/criteria-map');
  const mapGroup = page.getByRole('combobox', { name: 'Guideline' });
  await expect(mapGroup.locator('optgroup')).toHaveCount(4);
  await expect(mapGroup.getByRole('option')).toHaveCount(14);
  await expect(mapGroup.locator('optgroup[label="Perceivable"] option')).toHaveText([
    '1.1 Text Alternatives',
    '1.2 Time-based Media',
    '1.3 Adaptable',
    '1.4 Distinguishable',
  ]);
  await expect(page.getByRole('status')).toHaveText('86 of 86 criteria');

  await mapGroup.selectOption('1.4 Distinguishable');
  const perceivable = page.getByRole('region', { name: 'Perceivable' });
  await expect(perceivable.getByRole('heading', { name: '1.4 Distinguishable' })).toBeVisible();
  await expect(perceivable.locator('a[href^="/criteria-map/"]')).toHaveCount(13);
  await expect(page.getByRole('region', { name: 'Operable' })).toHaveCount(0);
  await expect(perceivable.getByRole('link', { name: 'Audio Control' })).toBeVisible();
  await expect(perceivable.getByRole('link', { name: 'Content on Hover or Focus' })).toBeVisible();

  await page.getByRole('combobox', { name: 'Level', exact: true }).selectOption('AA');
  await expect(page.getByRole('status')).toHaveText('7 of 86 criteria');
  await page.getByRole('searchbox', { name: 'Search criteria' }).fill('Content on Hover or Focus');
  await expect(page.getByRole('status')).toHaveText('1 of 86 criteria');
  await page.getByRole('button', { name: 'Show all criteria' }).click();
  await expect(page.getByRole('status')).toHaveText('86 of 86 criteria');
  await expect(mapGroup).toHaveValue('');
  await expect(page.getByRole('searchbox', { name: 'Search criteria' })).toHaveValue('');
});

test('the map and criterion details share navigation, theme controls and copyright', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/criteria-map');
  const nav = page.getByRole('navigation', { name: 'A11y Road navigation' });
  await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
  await expect(nav.getByRole('link', { name: 'Accessibility Playbook' })).toHaveAttribute(
    'href',
    '/tutorial',
  );
  await expect(nav.getByRole('link', { name: 'Maple Valley Health Demo' })).toHaveAttribute(
    'href',
    '/maple-valley-health',
  );
  await expect(page.getByRole('contentinfo')).toContainText('Laurie Reynolds');

  await nav.getByRole('button', { name: /^Theme:/ }).click();
  await page.getByRole('menuitemradio', { name: 'Dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  const search = page.getByRole('searchbox', { name: 'Search criteria' });
  await search.pressSequentially('alt text');
  await expect(search).toHaveValue('alt text');
  await page.getByRole('combobox', { name: 'Level', exact: true }).selectOption('A');
  await expect(page.getByRole('link', { name: 'Provider portraits' })).toBeVisible();
  await page.getByRole('link', { name: 'Non-text Content' }).click();
  await expect(page).toHaveURL(/\/criteria-map\/p1-g11\?q=alt\+text&level=A#sc-1\.1\.1$/);
  await expect(nav.getByRole('button', { name: 'Theme: Dark' })).toBeVisible();
  await expect(page.getByRole('contentinfo')).toContainText('Laurie Reynolds');
  await page.goBack();
  await expect(search).toHaveValue('alt text');
  await expect(page.getByRole('combobox', { name: 'Level', exact: true })).toHaveValue('A');
});
