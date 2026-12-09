import { expect, test } from '@playwright/test';
import { openExample, openExamplesPanel } from './open-example';

test('the practice slot supports aborting a pointer press and keyboard activation', async ({
  page: map,
}) => {
  await map.goto('/criteria-map/p2-g25-pointer');
  const page = await openExample(map.getByRole('link', { name: 'Practice slot selection' }));
  await expect(page).toHaveURL(
    /\/maple-valley-health\/book\/variations\/visit-time#practice-slot-selection$/,
  );

  const practice = page.getByRole('region', { name: 'Select a practice time' });
  const selectTime = practice.getByRole('button', { name: 'Select 9:00 a.m.' });
  const status = practice.getByRole('status');

  await openExamplesPanel(page);
  const card = page.locator('#booking-practice-slot-selection');
  await expect(card).toContainText('already selected when you press down');

  await selectTime.hover();
  await page.mouse.down();
  await expect(status).toHaveText('Practice time selected: 9:00 a.m.');
  await page.mouse.move(0, 0);
  await page.mouse.up();

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await practice.getByRole('button', { name: 'Reset practice selection' }).click();
  await expect(card).toContainText('The time stays unselected');

  await selectTime.hover();
  await page.mouse.down();
  await expect(status).toHaveText('No practice time selected.');
  await page.mouse.move(0, 0);
  await page.mouse.up();
  await expect(status).toHaveText('No practice time selected.');

  await selectTime.click();
  await expect(status).toHaveText('Practice time selected: 9:00 a.m.');
  await practice.getByRole('button', { name: 'Reset practice selection' }).click();
  await selectTime.press('Enter');
  await expect(status).toHaveText('Practice time selected: 9:00 a.m.');
});

for (const example of [
  {
    title: 'Minimum-size time controls',
    id: 'minimum-slot-targets',
    broken: 18,
    accessible: 24,
  },
  {
    title: 'Enhanced-size time controls',
    id: 'enhanced-slot-targets',
    broken: 24,
    accessible: 44,
  },
]) {
  test(`${example.title} compare actual clickable dimensions`, async ({ page: map }) => {
    await map.goto('/criteria-map/p2-g25-targets');
    const page = await openExample(map.getByRole('link', { name: example.title }));
    await expect(page).toHaveURL(`/maple-valley-health/book/variations/visit-time#${example.id}`);

    const region = page.getByRole('region', { name: example.title });
    const earlier = region.getByRole('button', { name: 'Earlier time' });
    const later = region.getByRole('button', { name: 'Later time' });
    const measure = (element: HTMLElement) => {
      const { width, height } = element.getBoundingClientRect();
      return { width, height };
    };
    await openExamplesPanel(page);
    const card = page.locator(`#booking-${example.id}`);
    await expect(card).toContainText(`${example.broken} by ${example.broken}`);
    expect(await earlier.evaluate(measure)).toEqual({
      width: example.broken,
      height: example.broken,
    });
    if (example.broken === 18) {
      const earlierLeft = (await earlier.boundingBox())!.x;
      const laterLeft = (await later.boundingBox())!.x;
      expect(laterLeft - earlierLeft).toBe(20);
    }

    await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
    await expect(card).toContainText(`${example.accessible} by ${example.accessible}`);
    expect(await later.evaluate(measure)).toEqual({
      width: example.accessible,
      height: example.accessible,
    });
    await later.press('Space');
    await expect(region.getByRole('status')).toHaveText('Practice time: 11:00 a.m.');
  });
}
