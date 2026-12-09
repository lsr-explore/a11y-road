import { expect, test } from '@playwright/test';
import { openExample, openExamplesPanel } from './open-example';

test('the character shortcut runs only on the practice button in Accessible mode', async ({
  page: map,
}) => {
  await map.goto('/criteria-map/p2-g21');
  const page = await openExample(map.getByRole('link', { name: 'Practice character shortcut' }));
  await expect(page).toHaveURL(
    /\/maple-valley-health\/book\/variations\/navigation#practice-key-shortcut$/,
  );
  await openExamplesPanel(page);

  const example = page.getByRole('region', { name: 'Character shortcut' });
  const help = example.getByText('Provider help', { exact: true });
  const time = example.getByRole('button', { name: 'Practice time: 10:00 a.m.' });
  const card = page.locator('#booking-practice-key-shortcut');
  await expect(card).toContainText('The unrelated practice time changes.');

  await help.press('g');
  await expect(time).toHaveAttribute('aria-pressed', 'true');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(card).toContainText('The practice time stays as it was.');
  await help.press('g');
  await expect(time).toHaveAttribute('aria-pressed', 'true');
  await time.press('g');
  await expect(time).toHaveAttribute('aria-pressed', 'false');
});

test('both focus-obscured criteria link to a sticky header comparison', async ({ page: map }) => {
  await map.goto('/criteria-map/p2-g24-focus');
  for (const criterion of ['2.4.11', '2.4.12']) {
    await expect(
      map.locator(`[id="sc-${criterion}"]`).getByRole('link', { name: 'Sticky schedule header' }),
    ).toHaveAttribute(
      'href',
      '/maple-valley-health/book/variations/navigation#schedule-focus-visibility',
    );
  }
  const page = await openExample(
    map.locator('[id="sc-2.4.11"]').getByRole('link', { name: 'Sticky schedule header' }),
  );
  await openExamplesPanel(page);

  const example = page.getByRole('region', { name: 'Focus under a sticky header' });
  const jump = example.getByRole('button', { name: 'Focus the 11:00 a.m. slot' });
  const slot = example.getByRole('button', { name: 'Bookmark 11:00 a.m.' });
  const header = example.getByText('Practice schedule', { exact: true });
  const card = page.locator('#booking-schedule-focus-visibility');
  await expect(card).toContainText('entirely covered');

  await jump.press('Enter');
  await expect(slot).toBeFocused();
  const brokenSlot = (await slot.boundingBox())!;
  const coveringHeader = (await header.boundingBox())!;
  expect(brokenSlot.y).toBeGreaterThanOrEqual(coveringHeader.y);
  expect(brokenSlot.y + brokenSlot.height).toBeLessThanOrEqual(
    coveringHeader.y + coveringHeader.height,
  );

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(card).toContainText('fully below the sticky header');
  await jump.press('Enter');
  await expect(slot).toBeFocused();
  const fixedSlot = (await slot.boundingBox())!;
  const headerBounds = (await header.boundingBox())!;
  expect(fixedSlot.y).toBeGreaterThan(headerBounds.y + headerBounds.height);
  await slot.press('Enter');
  await expect(slot).toHaveAttribute('aria-pressed', 'true');
});

test('the enhanced focus outline has a greater area on the same background', async ({
  page: map,
}) => {
  await map.goto('/criteria-map/p2-g24-focus');
  const page = await openExample(map.getByRole('link', { name: 'Practice focus indicator' }));
  await expect(page).toHaveURL(
    /\/maple-valley-health\/book\/variations\/navigation#practice-focus-indicator$/,
  );
  await openExamplesPanel(page);

  const control = page.locator('#practice-focus-indicator summary');
  const card = page.locator('#booking-practice-focus-indicator');
  await expect(card).toContainText('1 CSS pixel thick');

  await page.keyboard.press('Tab');
  await control.focus();
  await expect(control).toHaveCSS('outline-width', '1px');
  await expect(control).toHaveCSS('outline-style', 'solid');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await page.keyboard.press('Tab');
  await control.focus();
  await expect(control).toHaveCSS('outline-width', '3px');
  await expect(control).toHaveCSS('outline-color', 'rgb(29, 78, 216)');
  await expect(card).toContainText('3:1 contrast-change');
});
