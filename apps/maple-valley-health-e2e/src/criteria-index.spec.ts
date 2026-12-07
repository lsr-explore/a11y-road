import { expect, test } from '@playwright/test';

test(
  'the map filters all cards in a guideline across the detail pages',
  {
    annotation: [
      { type: 'flow', description: 'learning.criteria' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.goto('/criteria-map');
    const mapGroup = page.getByRole('combobox', { name: 'Guideline' });
    await expect(mapGroup.locator('optgroup')).toHaveCount(4);
    await expect(mapGroup.getByRole('option')).toHaveCount(14);
    await expect(mapGroup.locator('optgroup[label="Perceivable"] option')).toHaveText([
      '1.1 Text Alternatives',
      '1.2 Time-based Media',
      '1.3 Adaptable',
      '1.4 Distinguishable',
    ]);
    await expect(page.getByRole('status')).toHaveText('86 of 86 criteria');

    await expect(async () => {
      await mapGroup.selectOption('1.4 Distinguishable');
      await expect(page.getByRole('status')).toHaveText('13 of 86 criteria', { timeout: 500 });
    }).toPass({ timeout: 10_000 });
    const perceivable = page.getByRole('region', { name: 'Perceivable' });
    await expect(perceivable.getByRole('heading', { name: '1.4 Distinguishable' })).toBeVisible();
    await expect(perceivable.locator('a[href^="/criteria-map/"]')).toHaveCount(13);
    await expect(page.getByRole('region', { name: 'Operable' })).toHaveCount(0);
    await expect(perceivable.getByRole('link', { name: 'Audio Control' })).toBeVisible();
    await expect(
      perceivable.getByRole('link', { name: 'Content on Hover or Focus' }),
    ).toBeVisible();

    await page.getByRole('combobox', { name: 'Level', exact: true }).selectOption('AA');
    await expect(page.getByRole('status')).toHaveText('7 of 86 criteria');
    await page
      .getByRole('searchbox', { name: 'Search criteria' })
      .fill('Content on Hover or Focus');
    await expect(page.getByRole('status')).toHaveText('1 of 86 criteria');
    await page.getByRole('button', { name: 'Show all criteria' }).click();
    await expect(page.getByRole('status')).toHaveText('86 of 86 criteria');
    await expect(mapGroup).toHaveValue('');
    await expect(page.getByRole('searchbox', { name: 'Search criteria' })).toHaveValue('');
  },
);

test(
  'the map and criterion details share navigation, theme controls and copyright',
  {
    annotation: [
      { type: 'flow', description: 'learning.criteria' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    const viewport = { width: 320, height: 800 };
    await page.setViewportSize(viewport);
    await page.goto('/criteria-map');
    const menu = page.getByRole('button', { name: 'Menu', exact: true });
    await expect(async () => {
      if ((await menu.getAttribute('aria-expanded')) === 'false') await menu.click();
      await expect(menu).toHaveAttribute('aria-expanded', 'true', { timeout: 500 });
    }).toPass({ timeout: 10_000 });
    const nav = page.getByRole('navigation', { name: 'A11y Road navigation' });
    const aboutToggle = nav.locator('summary').filter({ hasText: /^About$/ });
    await aboutToggle.press('Enter');
    await expect(nav.getByRole('link', { name: 'About', exact: true })).toHaveAttribute(
      'href',
      '/about',
    );
    const statement = nav.getByRole('link', { name: 'Accessibility Statement' });
    await expect(statement).toHaveAttribute('href', '/about/accessibility');
    await expect(nav.getByRole('link', { name: 'Privacy' })).toHaveAttribute(
      'href',
      '/about/privacy',
    );
    await expect(nav.getByRole('link', { name: 'Terms of use' })).toHaveAttribute(
      'href',
      '/about/terms-of-use',
    );
    await statement.press('Escape');
    await expect(aboutToggle).toBeFocused();
    await expect(statement).toBeHidden();

    await nav
      .locator('summary')
      .filter({ hasText: /^Challenges$/ })
      .press('Enter');
    await expect(nav.getByRole('link', { name: 'Booking challenge' })).toHaveAttribute(
      'href',
      '/challenges/booking',
    );
    await expect(nav.getByRole('link', { name: 'Accessibility Playbook' })).toHaveAttribute(
      'href',
      '/tutorial',
    );
    await expect(nav.getByRole('link', { name: 'Maple Valley Health Demo' })).toHaveAttribute(
      'href',
      '/maple-valley-health',
    );
    await expect(page.getByRole('contentinfo')).toContainText('Laurie Reynolds');

    await nav.getByRole('button', { name: /^Theme:/ }).click();
    await page.getByRole('menuitemradio', { name: 'Dark' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      320,
    );

    const search = page.getByRole('searchbox', { name: 'Search criteria' });
    await search.pressSequentially('alt text');
    await expect(search).toHaveValue('alt text');
    await page.getByRole('combobox', { name: 'Level', exact: true }).selectOption('A');
    await expect(page.getByRole('link', { name: 'Provider portraits' })).toBeVisible();
    const [detail] = await Promise.all([
      page.waitForEvent('popup'),
      page.getByRole('link', { name: 'Non-text Content' }).click(),
    ]);
    await expect(detail).toHaveURL(/\/criteria-map\/p1-g11\?q=alt\+text&level=A#sc-1\.1\.1$/);
    await detail.setViewportSize(viewport);
    const detailMenu = detail.getByRole('button', { name: 'Menu', exact: true });
    await expect(async () => {
      if ((await detailMenu.getAttribute('aria-expanded')) === 'false') await detailMenu.click();
      await expect(detailMenu).toHaveAttribute('aria-expanded', 'true', { timeout: 500 });
    }).toPass({ timeout: 10_000 });
    await expect(detail.getByRole('button', { name: 'Theme: Dark' })).toBeVisible();
    await expect(detail.getByRole('contentinfo')).toContainText('Laurie Reynolds');
    await detail.close();
    await expect(search).toHaveValue('alt text');
    await expect(page.getByRole('combobox', { name: 'Level', exact: true })).toHaveValue('A');
  },
);
