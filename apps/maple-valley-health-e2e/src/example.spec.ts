import { expect, test } from '@playwright/test';

test('the A11y Road homepage links to the criteria map', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'A11y Road', level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: /WCAG 2\.2 Criteria Map/ })).toHaveAttribute(
    'href',
    '/criteria-map',
  );
});
