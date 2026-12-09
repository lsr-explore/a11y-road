import { expect, test } from '@playwright/test';

test(
  'the map filters cards by principle and guideline',
  {
    annotation: [
      { type: 'flow', description: 'learning.criteria' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.goto('/criteria-map');
    const mapGroup = page.getByRole('combobox', { name: 'Principle or guideline' });
    await expect(mapGroup.locator('hr + option')).toHaveText([
      '1. Perceivable (all guidelines)',
      '2. Operable (all guidelines)',
      '3. Understandable (all guidelines)',
      '4. Robust (all guidelines)',
    ]);
    await expect(mapGroup.getByRole('option')).toHaveCount(18);
    await expect(page.getByRole('status')).toHaveText('86 of 86 criteria');
    await expect(async () => {
      await mapGroup.selectOption({ label: '4. Robust (all guidelines)' });
      await expect(page.getByRole('status')).toHaveText('2 of 86 criteria', { timeout: 500 });
    }).toPass({ timeout: 10_000 });
    await expect(page.getByRole('region', { name: 'Robust' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Perceivable' })).toHaveCount(0);

    await expect(async () => {
      await mapGroup.selectOption('1.4 Distinguishable');
      await expect(page.getByRole('status')).toHaveText('13 of 86 criteria', { timeout: 500 });
    }).toPass({ timeout: 10_000 });
    const perceivable = page.getByRole('region', { name: 'Perceivable' });
    await expect(perceivable.getByRole('heading', { name: '1.4 Distinguishable' })).toBeVisible();
    await expect(perceivable.locator('details')).toHaveCount(13);
    await expect(page.getByRole('region', { name: 'Operable' })).toHaveCount(0);
    await expect(perceivable.getByRole('heading', { name: 'Audio Control' })).toBeVisible();
    await expect(
      perceivable.getByRole('heading', { name: 'Content on Hover or Focus' }),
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
    const disclosure = page.getByLabel('Guidance and examples for Non-text Content', {
      exact: true,
    });
    await disclosure.press('Enter');
    await expect(disclosure.locator('..')).toHaveAttribute('open', '');
    await expect(page.getByRole('link', { name: /Try provider portraits/i })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      320,
    );
    const [example] = await Promise.all([
      page.waitForEvent('popup'),
      page.getByRole('link', { name: /Try hemoglobin chart/i }).press('Enter'),
    ]);
    await expect(example).toHaveURL(
      /test-results\?example=test-results-hemoglobin-chart#hemoglobin$/,
    );
    await example.close();
    await disclosure.press('Space');
    await expect(disclosure.locator('..')).not.toHaveAttribute('open');

    await expect(search).toHaveValue('alt text');
    await expect(page.getByRole('combobox', { name: 'Level', exact: true })).toHaveValue('A');

    await page.goto('/criteria-map/p1-g11?q=alt+text&level=A#sc-1.1.1');
    await expect(page.getByRole('heading', { name: /1.1.1 Non-text Content/ })).toBeVisible();
    await expect(page.getByRole('contentinfo')).toContainText('Laurie Reynolds');
  },
);

test(
  'demo cards open the matching expanded criterion in a new tab',
  {
    annotation: [
      { type: 'flow', description: 'learning.criteria' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    for (const example of [
      {
        path: '/maple-valley-health',
        id: 'landing-hero-img-alt',
        criterion: '1.1.1',
        title: 'Non-text Content',
        anchor: 'non-text-content',
        broken: /photo has no text alternative/,
        accessible: /doctor consulting with a patient/,
      },
      {
        path: '/maple-valley-health/book',
        id: 'booking-date-error',
        criterion: '3.3.1',
        title: 'Error Identification',
        anchor: 'error-identification',
        broken: /Focus stays on Continue/,
        accessible: /Focus returns to the date field/,
      },
    ]) {
      await page.goto(example.path);
      await page.getByRole('button', { name: 'Open WCAG Examples' }).click();
      const card = page.locator(`#${example.id}`);
      await card.getByText('Reveal what changes and who benefits').click();
      await expect(card.getByText(example.broken)).toBeVisible();
      const mode = page.getByRole('switch', { name: 'Accessibility mode' });
      await mode.click();
      await expect(card.getByText(example.accessible)).toBeVisible();
      await mode.click();

      const [map] = await Promise.all([
        page.waitForEvent('popup'),
        card
          .getByRole('link', { name: `${example.criterion} ${example.title} (opens in a new tab)` })
          .press('Enter'),
      ]);
      await expect(map).toHaveURL(
        new URL(`/criteria-map?criterion=${example.criterion}#sc-${example.criterion}`, page.url())
          .href,
      );
      const heading = map.getByRole('heading', { name: example.title, exact: true });
      await expect(heading).toBeFocused();
      await expect(heading).toBeInViewport();
      const reference = map.getByRole('link', {
        name: `Understanding ${example.criterion} (opens in a new tab)`,
      });
      await expect(reference).toBeVisible();
      await expect(reference).toHaveAttribute(
        'href',
        `https://www.w3.org/WAI/WCAG22/Understanding/${example.anchor}`,
      );
      await map
        .getByLabel(`Guidance and examples for ${example.title}`, { exact: true })
        .press('Space');
      await expect(reference).toBeHidden();
      await map.close();
    }
  },
);
