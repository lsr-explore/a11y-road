import { expect, test } from '@playwright/test';
import { openExample, openExamplesPanel } from './open-example';

test('unusual words map to a check-in definition and side-panel example', async ({ page: map }) => {
  await map.goto('/criteria-map/p3-g31');
  const page = await openExample(map.getByRole('link', { name: 'Ambulatory visit definition' }));
  await expect(page).toHaveURL(/\/maple-valley-health\/check-in#ambulatory-visit$/);

  const term = page.locator('#ambulatory-visit');
  await expect(term).toHaveText('This is an ambulatory visit.');
  await openExamplesPanel(page);
  const example = page.locator('#landing-ambulatory-visit');
  await expect(example).toContainText('without explaining the term');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(term).toContainText('a visit where you go home the same day');
  await expect(example).toContainText('immediately after the term');
});

test('booking date help is available before entry and stays associated when validation fails', async ({
  page: map,
}) => {
  await map.goto('/criteria-map/p3-g33-auth');
  const page = await openExample(map.getByRole('link', { name: 'Appointment date instructions' }));
  await expect(page).toHaveURL(/\/maple-valley-health\/book#appointment-date-example$/);

  const date = page.getByLabel('Appointment date (required)');
  const help = page.locator('#appointment-date-help');
  await expect(help).toHaveCount(0);
  await openExamplesPanel(page);
  const example = page.locator('#booking-date-help');
  await expect(example).toContainText('no contextual help');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(help).toBeVisible();
  await expect(date).toHaveAccessibleDescription(/Use any calendar date/);
  await expect(example).toContainText('Read the help below the date field');

  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(date).toHaveAccessibleDescription(
    /Use any calendar date.*Choose an appointment date before continuing/,
  );
});
