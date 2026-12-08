import { expect, test } from '@playwright/test';

test('check-in criteria link to both demo states and their side-panel examples', async ({
  page,
}) => {
  await page.goto('/criteria-map/p3-g31');
  await page.getByRole('link', { name: 'Primary care abbreviation' }).click();
  await expect(page).toHaveURL(
    /\/maple-valley-health\/check-in\/variations#primary-care-abbreviation$/,
  );
  await page.goBack();
  await page.getByRole('link', { name: 'Check-in instructions in Spanish' }).click();
  await expect(page).toHaveURL(/\/maple-valley-health\/check-in\/variations#check-in-language$/);

  const spanish = page.locator('#check-in-language span');
  const abbreviation = page.locator('#primary-care-abbreviation');
  await expect(spanish).toBeVisible();
  expect(await spanish.getAttribute('lang')).toBeNull();
  await expect(abbreviation).toContainText('your PCP');
  await page.getByRole('button', { name: 'Open WCAG Examples', exact: true }).click();
  const panel = page.getByRole('complementary', { name: 'WCAG examples' });
  for (const id of ['landing-check-in-language', 'landing-primary-care-abbreviation']) {
    await panel.locator(`#${id}`).getByText('Reveal what changes and who benefits').click();
  }
  await expect(panel.getByText('It inherits English', { exact: false })).toBeVisible();
  await expect(
    panel.getByText('PCP appears without an explanation', { exact: false }),
  ).toBeVisible();

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(spanish).toHaveAttribute('lang', 'es');
  await expect(abbreviation).toContainText('primary care provider (PCP)');
  await expect(panel.getByText('look for lang="es"', { exact: false })).toBeVisible();
  await expect(
    panel.getByText('expands PCP as primary care provider', { exact: false }),
  ).toBeVisible();
});
