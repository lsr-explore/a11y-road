import { expect, test } from '@playwright/test';

test('the media criteria map opens the authored video and its captions', async ({ page }) => {
  await page.goto('/criteria-map/p1-g12-media');
  await page.getByRole('link', { name: 'Captioned clinic check-in video' }).click();
  await expect(page).toHaveURL(/\/accessibility#prerecorded-captions$/);

  const example = page.getByRole('region', { name: 'Prerecorded video with captions' });
  const video = example.locator('video');
  await expect
    .poll(() => video.evaluate((player) => (player as HTMLVideoElement).readyState))
    .toBeGreaterThan(0);
  await expect(video).toHaveJSProperty('paused', true);
  const track = video.locator('track');
  await track.evaluate((element) => {
    (element as HTMLTrackElement).track.mode = 'hidden';
  });
  await expect
    .poll(() => track.evaluate((element) => (element as HTMLTrackElement).track.cues?.length))
    .toBe(2);

  await example.getByRole('link', { name: 'Read the full media alternative' }).click();
  await expect(page).toHaveURL(/#complete-media-alternative$/);
  await expect(page.getByText(/a second sign points right to the waiting area/i)).toBeVisible();
});

test('scripted captions and live audio alternatives follow the selected update', async ({
  page,
}) => {
  await page.goto('/accessibility');
  const captioned = page.getByRole('region', { name: 'Simulated live captions', exact: true });
  const audioOnly = page.getByRole('region', { name: 'Simulated live audio only' });

  await captioned.getByRole('button', { name: 'Update 2' }).click();
  await expect(captioned.getByText('Waiting area →')).toBeVisible();
  await expect(captioned.getByText('Then wait for your name to be called.')).toBeVisible();
  await captioned.getByRole('checkbox', { name: 'Show simulated live captions' }).uncheck();
  await expect(captioned.getByText('Then wait for your name to be called.')).toBeHidden();

  await expect(audioOnly.getByText('When you arrive, look for the check-in desk.')).toBeVisible();
  await audioOnly.getByRole('button', { name: 'Update 2' }).click();
  await expect(audioOnly.getByText('Then wait for your name to be called.')).toBeVisible();
  await expect(audioOnly.locator('audio')).toHaveJSProperty('paused', true);
});
