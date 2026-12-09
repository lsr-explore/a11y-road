import { expect, test } from '@playwright/test';

const desktopSizes = {
  desktop: { width: 1280, height: 800 },
  'small-desktop': { width: 1024, height: 768 },
  'ipad-landscape': { width: 1024, height: 768 },
  'ipad-portrait': { width: 768, height: 1024 },
  'wide-mobile-landscape': { width: 844, height: 390 },
} as const;

const mobileSizes = {
  'below-tablet-breakpoint': { width: 767, height: 1024 },
  'mobile-landscape': { width: 740, height: 390 },
  'mobile-portrait': { width: 390, height: 844 },
} as const;

/* ------------------------------------------------------------------ */
/*  Demo site – desktop viewports                                     */
/* ------------------------------------------------------------------ */
test.describe(
  'Demo site desktop navigation',
  {
    annotation: [
      { type: 'flow', description: 'platform.navigation' },
      { type: 'category', description: 'a11y' },
    ],
  },
  () => {
    for (const [name, size] of Object.entries(desktopSizes)) {
      test.describe(`at ${name} (${size.width}x${size.height})`, () => {
        test.use({ viewport: size });

        test('both nav bars are visible with all links', async ({ page }) => {
          await page.goto('/maple-valley-health');

          const platformNav = page.getByRole('navigation', { name: 'A11y Road navigation' });
          const siteNav = page.getByRole('navigation', { name: 'Maple Valley Health' });
          const menu = page.getByRole('button', { name: 'Menu', exact: true });
          if (await menu.isVisible()) await menu.click();
          await expect(platformNav).toBeVisible();
          await expect(siteNav).toBeVisible();

          await expect(siteNav.getByRole('link', { name: 'Home' })).toBeVisible();
          await expect(siteNav.getByRole('link', { name: 'Our Team', exact: true })).toBeVisible();
          await expect(
            siteNav.getByRole('link', { name: 'Check in for a Visit', exact: true }),
          ).toBeVisible();
          await expect(siteNav.getByRole('link', { name: 'Test Results' })).toBeVisible();
          await expect(siteNav.getByRole('link', { name: 'Contact', exact: true })).toHaveCount(0);
          await expect(
            platformNav.getByRole('link', { name: 'Accessibility Playbook' }),
          ).toBeVisible();
          await platformNav
            .locator('summary')
            .filter({ hasText: /^Challenges$/ })
            .click();
          await expect(platformNav.getByRole('link', { name: 'Booking challenge' })).toBeVisible();
          await expect(
            platformNav.getByRole('link', { name: 'WCAG 2.2 Criteria Map' }),
          ).toBeVisible();
          await page.getByRole('button', { name: 'Open WCAG examples' }).focus();
          await page.keyboard.press('Tab');
          await expect(page.getByRole('switch', { name: 'Accessibility mode' })).toBeFocused();
          await platformNav
            .locator('summary')
            .filter({ hasText: /^About$/ })
            .press('Enter');
          const about = platformNav.getByRole('link', { name: 'About', exact: true });
          await expect(about).toHaveAttribute('href', '/about');
          await about.press('Enter');
          await expect(page.getByRole('link', { name: 'Codex by OpenAI' })).toBeVisible();
        });

        test('A11y Road link points to hub', async ({ page }) => {
          await page.goto('/maple-valley-health');

          const a11yRoadLink = page.getByRole('link', { name: 'A11y Road' }).first();
          await expect(a11yRoadLink).toBeVisible();
          await expect(a11yRoadLink).toHaveAttribute('href', '/');
        });

        test('footer shows demo site text', async ({ page }) => {
          await page.goto('/maple-valley-health');
          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

          await expect(page.getByText('Demo Site for Accessibility Learning')).toBeVisible();
          const footer = page.getByRole('contentinfo');
          await expect(footer.getByRole('link', { name: 'About', exact: true })).toHaveAttribute(
            'href',
            '/about',
          );
          await expect(footer.getByText('Built by Laurie with', { exact: false })).toHaveCount(0);
        });
      });
    }
  },
);

/* ------------------------------------------------------------------ */
/*  Demo site – mobile viewports                                      */
/* ------------------------------------------------------------------ */
test.describe(
  'Demo site mobile navigation',
  {
    annotation: [
      { type: 'flow', description: 'platform.navigation' },
      { type: 'category', description: 'a11y' },
    ],
  },
  () => {
    for (const [name, size] of Object.entries(mobileSizes)) {
      test.describe(`at ${name} (${size.width}x${size.height})`, () => {
        test.use({ viewport: size });

        test('shared links stay visible and the hamburger opens clinic navigation', async ({
          page,
        }) => {
          await page.goto('/maple-valley-health');

          await page.getByRole('button', { name: 'Menu', exact: true }).click();
          const platformNav = page.getByRole('navigation', { name: 'A11y Road navigation' });
          await expect(platformNav.getByRole('link')).toHaveText([
            'Accessibility Playbook',
            'Maple Valley Health Demo',
            'WCAG 2.2 Criteria Map',
          ]);
          const aboutToggle = platformNav.locator('summary').filter({ hasText: /^About$/ });
          await aboutToggle.click();
          await expect(
            platformNav.getByRole('link', { name: 'About', exact: true }),
          ).toHaveAttribute('href', '/about');
          await aboutToggle.click();

          const menuButton = page.getByLabel('Open navigation menu');
          await expect(menuButton).toBeVisible();
          await menuButton.click();

          await expect(
            page.getByText('Maple Valley Health', { exact: false }).first(),
          ).toBeVisible();
          await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
          await expect(page.getByRole('link', { name: 'Our Team', exact: true })).toBeVisible();
          await expect(
            page.getByRole('link', { name: 'Check in for a Visit', exact: true }),
          ).toBeVisible();
          await expect(page.getByRole('link', { name: 'Test Results' })).toBeVisible();
          await expect(page.getByRole('link', { name: 'Contact', exact: true })).toHaveCount(0);
        });

        test('A11y Road link points to hub', async ({ page }) => {
          await page.goto('/maple-valley-health');

          const a11yRoadLink = page.getByRole('link', { name: 'A11y Road' }).first();
          await expect(a11yRoadLink).toBeVisible();
          await expect(a11yRoadLink).toHaveAttribute('href', '/');
        });

        test('footer shows demo site text', async ({ page }) => {
          await page.goto('/maple-valley-health');
          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

          await expect(page.getByText('Demo Site for Accessibility Learning')).toBeVisible();
          const footer = page.getByRole('contentinfo');
          await expect(footer.getByRole('link', { name: 'About', exact: true })).toHaveAttribute(
            'href',
            '/about',
          );
          await expect(footer.getByText('Built by Laurie with', { exact: false })).toHaveCount(0);
        });
      });
    }

    test.describe('mobile menu interaction', () => {
      test.use({ viewport: mobileSizes['mobile-portrait'] });

      test('menu opens and closes correctly', async ({ page }) => {
        await page.goto('/maple-valley-health');

        const menuButton = page.getByLabel('Open navigation menu');
        await menuButton.click();

        const closeButton = page.getByRole('button', { name: 'Close' });
        await expect(closeButton).toBeVisible();

        await closeButton.click();
        await expect(closeButton).toBeHidden();
      });

      test('menu link navigates and closes sheet', async ({ page }) => {
        await page.goto('/maple-valley-health');

        const menuButton = page.getByLabel('Open navigation menu');
        await menuButton.click();

        await page.getByRole('link', { name: 'Our Team', exact: true }).click();
        await expect(page).toHaveURL(/\/maple-valley-health\/team$/);
      });
    });
  },
);

/* ------------------------------------------------------------------ */
/*  Tutorial – desktop viewports                                      */
/* ------------------------------------------------------------------ */
test.describe(
  'Tutorial desktop navigation',
  {
    annotation: [
      { type: 'flow', description: 'platform.navigation' },
      { type: 'category', description: 'a11y' },
    ],
  },
  () => {
    for (const [name, size] of Object.entries(desktopSizes)) {
      test.describe(`at ${name} (${size.width}x${size.height})`, () => {
        test.use({ viewport: size });

        test('header exposes search and the Demo link', async ({ page }) => {
          await page.goto('/tutorial');

          await expect(page.getByRole('link', { name: 'A11y Road' }).first()).toBeVisible();
          await expect(page.locator('#tutorial-search-input')).toBeVisible();
          if (size.width < 1024) {
            await page.getByRole('button', { name: 'Menu', exact: true }).click();
          }
          const platformNav = page.getByRole('navigation', { name: 'A11y Road navigation' });
          await expect(
            platformNav.getByRole('link', { name: 'Maple Valley Health Demo' }),
          ).toBeVisible();
        });
      });
    }
  },
);

/* ------------------------------------------------------------------ */
/*  Tutorial – mobile viewports                                       */
/* ------------------------------------------------------------------ */
test.describe(
  'Tutorial mobile navigation',
  {
    annotation: [
      { type: 'flow', description: 'platform.navigation' },
      { type: 'category', description: 'a11y' },
    ],
  },
  () => {
    for (const [name, size] of Object.entries(mobileSizes)) {
      test.describe(`at ${name} (${size.width}x${size.height})`, () => {
        test.use({ viewport: size });

        test('header shows shared navigation and tutorial search', async ({ page }) => {
          await page.goto('/tutorial');
          await page.getByRole('button', { name: 'Menu', exact: true }).click();

          const platformNav = page.getByRole('navigation', { name: 'A11y Road navigation' });
          await expect(
            platformNav.getByRole('link', { name: 'Maple Valley Health Demo' }),
          ).toBeVisible();
          await expect(platformNav.locator('summary').filter({ hasText: /^About$/ })).toBeVisible();
          await expect(page.locator('#tutorial-search-input')).toBeVisible();
        });
      });
    }

    test.describe('tutorial mobile search', () => {
      test.use({ viewport: mobileSizes['mobile-portrait'] });

      test('search navigates to results', async ({ page }) => {
        await page.goto('/tutorial');

        const searchInput = page.locator('#tutorial-search-input');
        await expect(searchInput).toBeVisible();

        await searchInput.fill('wcag');
        await searchInput.press('Enter');

        await expect(page).toHaveURL(/\/tutorial\/search\?q=wcag/);
        await expect(page.getByText(/\d+ results? for wcag/i)).toBeVisible();
      });
    });
  },
);

test(
  'booking variations are available from the keyboard without changing the booking entry point',
  {
    annotation: [
      { type: 'flow', description: 'platform.navigation' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/maple-valley-health');
    const navigation = page.getByRole('navigation', { name: 'Maple Valley Health' });
    const booking = navigation.getByRole('link', { name: 'Book an appointment', exact: true });
    await expect(booking).toHaveAttribute('href', '/maple-valley-health/book');
    await booking.press('Enter');
    await expect(page).toHaveURL('/maple-valley-health/book');
    await expect(page.getByRole('link', { name: 'Try the booking challenge' })).toHaveCount(0);

    const views = page.getByRole('navigation', { name: 'Booking pages' });
    const appointment = views.getByRole('link', { name: 'Book an appointment' });
    await expect(appointment).toHaveAttribute('aria-current', 'page');
    await appointment.focus();
    await page.keyboard.press('Tab');
    const time = views.getByRole('link', { name: 'Appointment time variations' });
    await expect(time).toBeFocused();
    await time.press('Enter');
    await expect(time).toHaveAttribute('aria-current', 'page');
    await expect(page.getByRole('region', { name: 'Select a practice time' })).toBeVisible();
    const details = views.getByRole('link', { name: 'Appointment details variations' });
    await details.press('Enter');
    await expect(page).toHaveURL('/maple-valley-health/book/variations/details');
    await expect(details).toHaveAttribute('aria-current', 'page');
    await expect(
      page.getByRole('heading', { name: 'Appointment details variations' }),
    ).toBeVisible();
    await expect(page.getByRole('region', { name: 'Select a practice time' })).toHaveCount(0);
    await page.goBack();
    await expect(time).toHaveAttribute('aria-current', 'page');
  },
);

for (const width of [390, 768]) {
  test(
    `booking and check-in variation tabs are reachable at ${width}px`,
    {
      annotation: [
        { type: 'flow', description: 'platform.navigation' },
        { type: 'category', description: 'a11y' },
      ],
    },
    async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/maple-valley-health/check-in');
      const views = page.getByRole('navigation', { name: 'Check-in pages' });
      await expect(views.getByRole('link', { name: 'Check in' })).toHaveAttribute(
        'aria-current',
        'page',
      );
      await expect(page.getByRole('region', { name: 'Clinic hours notice' })).toBeVisible();
      await page.getByRole('button', { name: 'Open WCAG examples' }).click();
      const panel = page.getByRole('complementary', { name: 'WCAG examples' });
      await expect(
        panel.getByRole('heading', { name: 'Check in for a visit WCAG Examples' }),
      ).toBeInViewport();
      await expect(
        panel.getByRole('heading', { name: /Spanish check-in instruction/ }),
      ).toBeVisible();
      await expect(panel.getByRole('heading', { name: /Flash count/ })).toHaveCount(0);
      await panel.getByRole('button', { name: 'Close panel' }).click();
      const variations = views.getByRole('link', { name: 'Motion and flash variations' });
      await variations.click();
      await expect(page).toHaveURL('/maple-valley-health/check-in/variations');
      await expect(variations).toHaveAttribute('aria-current', 'page');
      await expect(page.getByRole('region', { name: 'Clinic hours notice' })).toHaveCount(0);
      await page.getByRole('button', { name: 'Open WCAG examples' }).click();
      await expect(panel.getByRole('button', { name: 'Close panel' })).toBeFocused();
      await expect(
        panel.getByRole('heading', { name: 'Motion and flash variations WCAG Examples' }),
      ).toBeInViewport();
      await panel.getByRole('button', { name: 'Close panel' }).click();
      await expect(page.getByRole('button', { name: 'Open WCAG examples' })).toBeFocused();
      const media = views.getByRole('link', { name: 'Audio and video variations' });
      await expect(page.getByRole('region', { name: 'Prerecorded audio only' })).toHaveCount(0);
      await media.click();
      await expect(media).toHaveAttribute('aria-current', 'page');
      await expect(page.getByRole('region', { name: 'Prerecorded audio only' })).toBeVisible();
      await expect(page.getByRole('region', { name: 'Clinic hours notice' })).toHaveCount(0);
      await page.goBack();
      await expect(variations).toHaveAttribute('aria-current', 'page');
      await page.goBack();
      await expect(page).toHaveURL('/maple-valley-health/check-in');

      await page.goto('/maple-valley-health/book');
      const bookingViews = page.getByRole('navigation', { name: 'Booking pages' });
      const navigationVariation = bookingViews.getByRole('link', {
        name: 'Form navigation variations',
      });
      await expect(navigationVariation).toBeInViewport();
      await navigationVariation.click();
      await expect(navigationVariation).toHaveAttribute('aria-current', 'page');
      await expect(page.getByRole('heading', { name: 'Form navigation variations' })).toBeVisible();
    },
  );
}
