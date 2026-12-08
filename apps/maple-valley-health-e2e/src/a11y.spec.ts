import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('landing page has no critical a11y violations when accessible mode is on', async ({
  page,
}) => {
  await page.addInitScript(() => sessionStorage.setItem('a11y-kit-mode', 'true'));
  await page.goto('/maple-valley-health');
  await expect(page.getByRole('switch', { name: /Accessibility mode/ })).toBeChecked();
  await expect(page.locator('[data-a11y-name="Book appointment button"]')).toHaveCSS(
    'color',
    'rgb(255, 255, 255)',
  );

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  expect(results.violations).toEqual([]);
});

test('booking contact step has no critical a11y violations when accessible mode is on', async ({
  page,
}) => {
  await page.addInitScript(() => sessionStorage.setItem('a11y-kit-mode', 'true'));
  await page.goto('/maple-valley-health/book');
  await expect(page.getByRole('switch', { name: 'Accessibility mode' })).toBeChecked();
  await page.locator('input[type=date]').fill('2026-12-15');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'Contact and instructions' })).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  expect(results.violations).toEqual([]);
});

test('landing page has a11y violations when accessible mode is off', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('a11y-kit-mode', 'false'));
  await page.goto('/maple-valley-health');
  await expect(page.getByRole('switch', { name: /Accessibility mode/ })).not.toBeChecked();

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  expect(results.violations.length).toBeGreaterThan(0);
});
