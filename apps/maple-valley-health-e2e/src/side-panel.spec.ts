import { expect, test } from '@playwright/test';

test(
  'example numbers follow DOM order and cards scroll to their targets',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.goto('/maple-valley-health/check-in');
    await page.getByRole('button', { name: 'Open WCAG Examples', exact: true }).click();

    const panel = page.getByRole('complementary', { name: 'WCAG examples' });
    const headings = panel.getByRole('heading', { level: 3 });
    await expect(headings.first()).toHaveText(/^1: Reading presentation/);

    const all = panel.getByRole('checkbox', { name: 'Highlight all examples' });
    await expect(all).not.toBeChecked();
    await expect(page.locator('main [data-a11y-selected]')).toHaveCount(0);
    await all.check();
    const annotated = page.locator('main [data-a11y-name-label]').filter({ hasText: /^\d+: / });
    await expect(annotated.first()).toBeVisible();
    // The label for a containing section follows its nested examples in the DOM.
    const pageLabels = await page
      .locator('main [data-a11y-selected]')
      .evaluateAll((targets) =>
        targets.map((target) => target.nextElementSibling?.textContent ?? ''),
      );
    const cardLabels = await headings.allTextContents();
    expect(pageLabels.length).toBeGreaterThan(2);
    expect(pageLabels.map((label) => label.split(' - ')[0])).toEqual(
      cardLabels.slice(0, pageLabels.length).map((label) => label.split(' - ')[0]),
    );

    const instruction = page.locator('main [data-a11y-name="Spanish check-in instruction"]');
    const card = panel.locator('#landing-check-in-language');
    await card.getByRole('checkbox', { name: 'Highlight Spanish check-in instruction' }).uncheck();
    await page.locator('#practice-pronunciation').scrollIntoViewIfNeeded();
    await expect(instruction).not.toBeInViewport();
    await card
      .getByRole('button', { name: 'Jump to example: Spanish check-in instruction' })
      .click();
    await expect(instruction).toBeInViewport();
    await expect(
      card.getByRole('checkbox', { name: 'Highlight Spanish check-in instruction' }),
    ).toBeChecked();
    await expect(instruction).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(
      card.getByRole('button', { name: 'Jump to example: Spanish check-in instruction' }),
    ).toBeFocused();
  },
);

test(
  'desktop example cards scroll independently and the footer stays in the main column',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/maple-valley-health');
    await page.getByRole('button', { name: 'Open WCAG Examples', exact: true }).click();

    const panel = page.getByRole('complementary', { name: 'WCAG examples' });
    const cards = panel.getByRole('region', { name: 'Example cards' });
    const close = panel.getByRole('button', { name: 'Close panel' });
    const footer = page.getByRole('contentinfo');
    const main = page.getByRole('main');
    const pageScroll = () => page.evaluate(() => window.scrollY);
    const cardsScroll = () => cards.evaluate((element) => element.scrollTop);

    const start = await pageScroll();
    await cards.hover();
    await page.mouse.wheel(0, 550);
    await expect.poll(cardsScroll).toBeGreaterThan(0);
    expect(await pageScroll()).toBe(start);
    await expect(close).toBeInViewport();

    const currentCardsScroll = await cardsScroll();
    await main.hover({ position: { x: 20, y: 200 } });
    await page.mouse.wheel(0, 600);
    await expect.poll(pageScroll).toBeGreaterThan(start);
    expect(await cardsScroll()).toBe(currentCardsScroll);
    await expect(close).toBeInViewport();

    const panelBounds = await panel.boundingBox();
    const footerBounds = await footer.boundingBox();
    expect(panelBounds!.y + panelBounds!.height).toBeCloseTo(720, 0);
    expect(footerBounds!.x + footerBounds!.width).toBeCloseTo(panelBounds!.x, 0);
  },
);

test(
  'example cards have a bounded scroll area at a narrow viewport',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 740 });
    await page.goto('/maple-valley-health');
    await page.getByRole('button', { name: 'Open WCAG Examples', exact: true }).click();

    const cards = page.getByRole('region', { name: 'Example cards' });
    await expect(cards).toBeVisible();
    expect(await cards.evaluate((element) => element.scrollHeight)).toBeGreaterThan(
      await cards.evaluate((element) => element.clientHeight),
    );
  },
);

test(
  'the example card list can be scrolled with the keyboard',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/maple-valley-health');

    const toggle = page.getByRole('button', { name: 'Open WCAG Examples' });
    await toggle.focus();
    await page.keyboard.press('Enter');
    const panel = page.getByRole('complementary', { name: 'WCAG examples' });
    await expect(panel.getByRole('button', { name: 'Close panel' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(panel.getByRole('checkbox', { name: 'Highlight all examples' })).toBeFocused();
    await page.keyboard.press('Tab');
    const cards = panel.getByRole('region', { name: 'Example cards' });
    await expect(cards).toBeFocused();
    const initialPageScroll = await page.evaluate(() => window.scrollY);
    await page.keyboard.press('PageDown');
    await expect.poll(() => cards.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
    expect(await page.evaluate(() => window.scrollY)).toBe(initialPageScroll);

    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Enter');
    await expect(toggle).toBeFocused();
  },
);
