import { expect, test } from '@playwright/test';
import { openExample, openExamplesPanel } from './open-example';

for (const example of [
  {
    id: 'practice-flash-threshold',
    title: 'Flash count and area at Level A',
    broken: 'area limits',
  },
  {
    id: 'practice-flash-frequency',
    title: 'Flash count at Level AAA',
    broken: 'Level AAA frequency limit',
  },
]) {
  test(`${example.title} uses static timestamps in both modes`, async ({ page: map }) => {
    await map.goto('/criteria-map/p2-g23-motion');
    const page = await openExample(map.getByRole('link', { name: example.title }));
    await expect(page).toHaveURL(`/maple-valley-health/check-in/variations#${example.id}`);
    await openExamplesPanel(page);

    const exercise = page.getByRole('region', { name: example.title });
    const card = page.locator(`#accessibility-${example.id}`);
    const timestamps = exercise.getByRole('listitem');
    await expect(timestamps).toHaveCount(4);
    await expect(card).toContainText(example.broken);
    expect(await exercise.evaluate((element) => element.getAnimations({ subtree: true }))).toEqual(
      [],
    );

    await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
    await expect(timestamps).toHaveCount(3);
    expect(await exercise.evaluate((element) => element.getAnimations({ subtree: true }))).toEqual(
      [],
    );
  });
}

test('Accessible mode respects system and local reduced-motion choices', async ({ page: map }) => {
  await map.goto('/criteria-map/p2-g23-motion');
  const page = await openExample(map.getByRole('link', { name: 'Optional schedule motion' }));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page).toHaveURL(
    /\/maple-valley-health\/check-in\/variations#practice-interaction-motion$/,
  );
  await openExamplesPanel(page);

  const exercise = page.getByRole('region', { name: 'Animation from interaction' });
  const card = page.locator('#accessibility-practice-interaction-motion');
  const moving = exercise.getByRole('status');
  const move = exercise.getByRole('button', { name: 'Move card' });
  await expect(moving).toHaveCSS('transition-duration', '0.7s');
  await expect(card).toContainText('even with a system preference');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(moving).toHaveCSS('transition-duration', '0s');
  await move.press('Enter');
  await expect(moving).toHaveText('Card position: right');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(moving).toHaveCSS('transition-duration', '0.7s');
  await exercise.getByRole('checkbox', { name: 'Move card without animation' }).check();
  await expect(moving).toHaveCSS('transition-property', 'none');
  await move.press('Enter');
  await expect(moving).toHaveText('Card position: left');
});
