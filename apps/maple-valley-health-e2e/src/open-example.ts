import { expect, type Locator, type Page } from '@playwright/test';

export const openExample = async (link: Locator) => {
  const map = link.page();
  const [example] = await Promise.all([map.waitForEvent('popup'), link.click()]);
  const viewport = map.viewportSize();
  if (viewport) await example.setViewportSize(viewport);
  return example;
};

export const openExamplesPanel = async (page: Page) => {
  const panel = page.getByRole('complementary', { name: 'WCAG examples' });
  const open = page.getByRole('button', { name: 'Open WCAG Examples' });
  await expect(async () => {
    if (!(await panel.isVisible())) await open.click({ timeout: 500 });
    await expect(panel).toBeVisible({ timeout: 500 });
  }).toPass({ timeout: 10_000 });
};
