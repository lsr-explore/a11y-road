import { expect, test } from '@playwright/test';

test('clinic hours switch from pixels to selectable HTML without changing the wording', async ({
  page,
}) => {
  await page.goto('/criteria-map/p1-g14-presentation');
  await expect(page.getByRole('link', { name: 'Clinic hours image and text' })).toHaveAttribute(
    'href',
    '/maple-valley-health/check-in/variations#practice-hours-text',
  );
  await page.goto('/criteria-map/p1-g14-visual');
  await page.getByRole('link', { name: 'Clinic hours image and text' }).click();
  await page.getByRole('button', { name: 'Open WCAG Examples' }).click();

  const example = page.getByRole('region', { name: 'Clinic hours notice' });
  const card = page.locator('#landing-practice-hours-text');
  const image = example.getByRole('img', { name: /Sample clinic hours/ });
  await expect(image).toHaveJSProperty('complete', true);
  expect(await image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(
    0,
  );
  await expect(card).toContainText('the visible text is still a bitmap');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(image).toHaveCount(0);
  await expect(example.getByText('Monday to Friday', { exact: true })).toBeVisible();
  await expect(example.getByText('9 a.m. to 5 p.m.', { exact: true })).toBeVisible();
  await expect(card).toContainText('reflowable text');
});

test('reading settings change colors and allow 200 percent text without overflow', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto('/criteria-map/p1-g14-presentation');
  await page.getByRole('link', { name: 'Reading presentation' }).click();
  await expect(page).toHaveURL(
    /\/maple-valley-health\/check-in\/variations#practice-reading-presentation$/,
  );
  const example = page.getByRole('region', { name: 'Getting ready for your visit' });
  const text = page.locator('#practice-reading-text');
  await expect(text).toHaveCSS('text-align', 'justify');
  await expect(example.getByRole('combobox')).toHaveCount(0);
  await page.getByRole('button', { name: 'Open WCAG Examples' }).click();
  const card = page.locator('#landing-practice-reading-presentation');
  await expect(card).toContainText('no way to choose');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await example.getByRole('combobox', { name: 'Text color' }).selectOption('Navy');
  await example.getByRole('combobox', { name: 'Background color' }).selectOption('Cream');
  await expect(text).toHaveCSS('color', 'rgb(23, 37, 84)');
  await expect(text).toHaveCSS('background-color', 'rgb(255, 248, 228)');
  await expect(text).toHaveCSS('text-align', 'left');
  const base = await text.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
  await example.getByRole('checkbox', { name: 'Double the text size' }).check();
  await expect(text).toHaveCSS('font-size', `${base * 2}px`);
  await expect(text).toHaveCSS('line-height', `${base * 3}px`);
  expect(await text.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
  await expect(card).toContainText('Enlarged text wraps within the page');
});

test('pronunciation aids distinguish the meanings of lead', async ({ page }) => {
  await page.goto('/criteria-map/p3-g31');
  await page.getByRole('link', { name: 'Pronunciation of two meanings of lead' }).click();
  await expect(page).toHaveURL(
    /\/maple-valley-health\/check-in\/variations#practice-pronunciation$/,
  );
  await page.getByRole('button', { name: 'Open WCAG Examples' }).click();
  const example = page.getByRole('region', { name: 'Questions to ask at check-in' });
  const card = page.locator('#landing-practice-pronunciation');
  await expect(example.getByRole('listitem')).toHaveText([
    'Can I ask for a lead exposure test?',
    'Who should I tell if a lead from my heart monitor comes loose?',
  ]);
  await expect(card).toContainText('neither question gives a pronunciation guide');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(example.getByRole('listitem')).toHaveText([
    'Can I ask for a lead (rhymes with red) exposure test?',
    'Who should I tell if a lead (rhymes with seed) from my heart monitor comes loose?',
  ]);
  await expect(card).toContainText('rhymes with seed');
});
