import { expect, test } from '@playwright/test';
import { openExample, openExamplesPanel } from './open-example';

test(
  'the media criteria map opens the authored video and its captions',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page: map }) => {
    await map.goto('/criteria-map/p1-g12-media');
    const page = await openExample(
      map.getByRole('link', { name: 'Captioned clinic check-in video' }),
    );
    await expect(page).toHaveURL(
      /\/maple-valley-health\/check-in\/variations\/media#prerecorded-captions$/,
    );

    const mode = page.getByRole('switch', { name: /accessibility mode/i });
    await expect(async () => {
      if (!(await mode.isChecked())) await mode.click();
      await expect(mode).toBeChecked({ timeout: 500 });
    }).toPass({ timeout: 10_000 });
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
  },
);

test(
  'scripted captions and live audio alternatives follow the selected update',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.goto('/maple-valley-health/check-in/variations/media');
    await page.getByRole('switch', { name: /accessibility mode/i }).click();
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
  },
);

test(
  'the Audio and video variations sidebar highlights authored media examples',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.goto('/maple-valley-health/check-in/variations/media');
    await openExamplesPanel(page);
    const sidebar = page.getByRole('complementary', { name: 'WCAG examples' });
    await expect(
      sidebar.getByRole('heading', { name: /Prerecorded video with captions/ }),
    ).toBeVisible();
    await expect(
      sidebar.getByRole('checkbox', { name: 'Highlight all examples' }),
    ).not.toBeChecked();
    const target = page.locator('#prerecorded-captions');
    await expect(target).not.toHaveAttribute('data-a11y-selected');
    await sidebar
      .getByRole('checkbox', { name: 'Highlight Prerecorded video with captions' })
      .check();
    await expect(target).toHaveAttribute('data-a11y-selected', '');
    await sidebar
      .getByRole('button', { name: 'Jump to example: Prerecorded video with captions' })
      .click();
    await expect(target).toBeInViewport();
  },
);

test(
  'the demo toggle switches between media barriers and corrected alternatives',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.goto('/maple-valley-health/check-in/variations/media');
    const mode = page.getByRole('switch', { name: /accessibility mode/i });
    const captions = page.locator('#prerecorded-captions track');
    const describedVideo = page.locator('#audio-description video');
    const alternatives = [
      page.locator('#prerecorded-audio').getByText('Transcript.', { exact: true }),
      page.locator('#prerecorded-video').getByText('Text alternative.', { exact: true }),
      page.locator('#complete-media-alternative').getByText(/a second sign points right/i),
      page.getByRole('checkbox', { name: 'Show simulated live captions' }),
      page.getByText('Simulated live transcript', { exact: true }),
    ];

    await expect(mode).toHaveAttribute('aria-checked', 'false');
    await expect(captions).toHaveCount(0);
    await expect(describedVideo).toHaveAttribute('src', /\/captioned\.mp4$/);
    for (const alternative of alternatives) await expect(alternative).toBeHidden();

    await openExamplesPanel(page);
    const sidebar = page.getByRole('complementary', { name: 'WCAG examples' });
    await sidebar
      .getByRole('article', { name: /Prerecorded video with captions/ })
      .getByText('Reveal what changes and who benefits')
      .click();
    await expect(
      sidebar.getByText('The spoken directions play without a captions track.'),
    ).toBeVisible();

    await mode.click();
    await expect(mode).toHaveAttribute('aria-checked', 'true');
    await expect(captions).toHaveAttribute('src', /\/captioned\.vtt$/);
    await expect(describedVideo).toHaveAttribute('src', /\/described\.mp4$/);
    await expect(describedVideo).toHaveJSProperty('paused', true);
    for (const alternative of alternatives) await expect(alternative).toBeVisible();
    await expect(sidebar.getByText(/turn on english captions and compare/i)).toBeVisible();

    await mode.click();
    await expect(captions).toHaveCount(0);
    await expect(describedVideo).toHaveAttribute('src', /\/captioned\.mp4$/);
    for (const alternative of alternatives) await expect(alternative).toBeHidden();
  },
);
