import { expect, test } from '@playwright/test';

test('a path-based swipe has a single-pointer alternative', async ({ page }) => {
  await page.goto('/criteria-map/p2-g25-pointer');
  await page.getByRole('link', { name: 'Schedule swipe and button' }).click();
  await expect(page).toHaveURL(
    /\/maple-valley-health\/book\/variations\/visit-time#practice-swipe-schedule$/,
  );
  await page.getByRole('button', { name: 'Open WCAG Examples' }).click();
  const example = page.getByRole('region', { name: 'Browse calendar days' });
  const status = example.getByRole('status');
  const next = example.getByRole('button', { name: 'Next practice day' });
  const card = page.locator('#booking-practice-swipe-schedule');
  await expect(next).toHaveCount(0);
  await expect(card).toContainText('same endpoints does not work');
  await status.scrollIntoViewIfNeeded();
  const bounds = (await status.boundingBox())!;
  const start = bounds.x + 95;
  const end = bounds.x + 10;
  const height = bounds.y + 10;

  await page.mouse.move(start, height);
  await page.mouse.down();
  await page.mouse.move(start - 40, height + 24);
  await page.mouse.move(end, height);
  await page.mouse.up();
  await expect(status).toHaveText('Practice day: Monday');

  await page.mouse.move(start, height);
  await page.mouse.down();
  await page.mouse.move(end, height, { steps: 4 });
  await page.mouse.up();
  await expect(status).toHaveText('Practice day: Tuesday');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(card).toContainText('advances without requiring a swipe');
  await next.click();
  await expect(status).toHaveText('Practice day: Wednesday');
});

test('an appointment can move by dragging, a click, or the keyboard', async ({ page }) => {
  await page.goto('/criteria-map/p2-g21');
  await expect(page.getByRole('link', { name: 'Move a practice appointment' })).toHaveAttribute(
    'href',
    '/maple-valley-health/book/variations/visit-time#practice-drag-appointment',
  );
  await page.goto('/criteria-map/p2-g25-targets');
  await page.getByRole('link', { name: 'Move a practice appointment' }).click();
  await page.getByRole('button', { name: 'Open WCAG Examples' }).click();

  const example = page.getByRole('region', { name: 'Move an appointment' });
  const status = example.getByRole('status');
  const card = page.locator('#booking-practice-drag-appointment');
  await expect(card).toContainText('no way to move it with a click');
  await expect(example.getByRole('button', { name: /^Move to/ })).toHaveCount(0);
  await example
    .getByText('Sample appointment', { exact: true })
    .dragTo(example.getByRole('group', { name: '11:00 a.m. slot' }));
  await expect(status).toHaveText('Sample appointment: 11:00 a.m.');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(card).toContainText('click, tap, Enter, or Space');
  await example.getByRole('button', { name: 'Move to 9:00 a.m.' }).press('Enter');
  await expect(status).toHaveText('Sample appointment: 9:00 a.m.');
  await example.getByRole('button', { name: 'Move to 11:00 a.m.' }).click();
  await expect(status).toHaveText('Sample appointment: 11:00 a.m.');
});

test('Accessible mode allows a keyboard choice after pointer use', async ({ page }) => {
  await page.goto('/criteria-map/p2-g25-targets');
  await page.getByRole('link', { name: 'Switch input methods while scheduling' }).click();
  await expect(page).toHaveURL(
    /\/maple-valley-health\/book\/variations\/visit-time#practice-mixed-input$/,
  );
  await page.getByRole('button', { name: 'Open WCAG Examples' }).click();

  const example = page.getByRole('region', { name: 'Switch between pointer and keyboard' });
  const status = example.getByRole('status');
  const morning = example.getByRole('button', { name: 'Morning' });
  const afternoon = example.getByRole('button', { name: 'Afternoon' });
  const card = page.locator('#booking-practice-mixed-input');
  await expect(card).toContainText('prevents keyboard activation');
  await morning.click();
  await afternoon.press('Enter');
  await expect(status).toHaveText('Practice choice: Morning');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(card).toContainText('even though you started with the pointer');
  await afternoon.press('Enter');
  await expect(status).toHaveText('Practice choice: Afternoon');
});
