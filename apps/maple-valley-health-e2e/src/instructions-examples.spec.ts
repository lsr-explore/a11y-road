import { expect, test } from '@playwright/test';
import { openExample, openExamplesPanel } from './open-example';

test('morning booking instructions name the control and time in accessible mode', async ({
  page: map,
}) => {
  await map.goto('/criteria-map/p1-g13');
  const page = await openExample(
    map.getByRole('link', { name: 'Morning appointment instructions' }),
  );
  await expect(page).toHaveURL(/\/maple-valley-health\/book#appointment-time-instructions$/);

  const instruction = page.locator('#appointment-time-instructions');
  await expect(instruction).toContainText('the top option');
  await openExamplesPanel(page);
  const card = page.locator('#booking-morning-instructions');
  await expect(card).toContainText('only by its position');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(instruction).toContainText('9:00 a.m. from the Appointment time list');
  await page
    .getByRole('combobox', { name: 'Appointment time', exact: true })
    .selectOption({ label: '9:00 a.m.' });
  await expect(card).toContainText('names both the list and 9:00 a.m.');
});

test('the preparation notice offers a plain-language alternative in accessible mode', async ({
  page: map,
}) => {
  await map.goto('/criteria-map/p3-g31');
  const page = await openExample(
    map.getByRole('link', { name: 'Visit preparation reading level' }),
  );
  await expect(page).toHaveURL(/\/maple-valley-health\/check-in#visit-preparation$/);

  const notice = page.locator('#visit-preparation');
  const simpler = notice.getByRole('heading', { name: 'Plain-language version' });
  await expect(notice).toContainText('photographic identification');
  await expect(simpler).toHaveCount(0);
  await openExamplesPanel(page);
  const card = page.locator('#landing-visit-preparation');
  await expect(card).toContainText('without a simpler version');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(simpler).toBeVisible();
  await expect(notice.getByRole('listitem')).toHaveCount(3);
  await expect(card).toContainText('Read the plain-language version');
});

test('normal-size clinic hours demonstrate the enhanced contrast threshold', async ({
  page: map,
}) => {
  await map.goto('/criteria-map/p1-g14-presentation');
  const page = await openExample(map.getByRole('link', { name: 'Clinic hours text contrast' }));
  await expect(page).toHaveURL(/\/maple-valley-health\/check-in#sample-clinic-hours$/);

  const hours = page.locator('#sample-clinic-hours');
  await expect(hours).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(hours).toHaveCSS('color', 'rgb(102, 102, 102)');
  await openExamplesPanel(page);
  const card = page.locator('#landing-clinic-hours-contrast');
  await expect(card).toContainText('5.74:1');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(hours).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(hours).toHaveCSS('color', 'rgb(51, 51, 51)');
  await expect(card).toContainText('12.63:1');
});
