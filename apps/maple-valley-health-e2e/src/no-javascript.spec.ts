import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test(
  'without scripts, mobile navigation reaches the sitemap, lessons and access statement',
  {
    annotation: [
      { type: 'flow', description: 'platform.navigation' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: 'Learn web accessibility by doing' }),
    ).toBeVisible();
    await expect(page.getByText(/JavaScript is off/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Menu' })).toHaveCount(0);
    const nav = page.getByRole('navigation', { name: 'A11y Road navigation' });
    await nav.getByRole('link', { name: 'All pages' }).press('Enter');
    await expect(page.getByRole('heading', { name: 'Sitemap' })).toBeVisible();
    await page.getByRole('link', { name: 'What Is Web Accessibility?' }).click();
    await expect(page.getByRole('region', { name: 'Team scenario' })).toBeVisible();
    await expect(page.getByRole('search')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Check answer' })).toHaveCount(0);
    await page.getByText('Show the answer', { exact: true }).last().press('Enter');
    await expect(page.getByText(/Analytics may miss people/)).toBeVisible();
    await page.getByRole('link', { name: 'Accessibility Statement' }).click();
    await expect(page.getByRole('heading', { name: 'Accessibility Statement' })).toBeVisible();
    await page.goto('/playbook/search?q=contrast');
    await page.getByRole('link', { name: 'Browse all Playbook lessons' }).click();
    await expect(page).toHaveURL(/\/about\/sitemap$/);
  },
);

test(
  'without scripts, the criteria directory leads to individual guidance',
  {
    annotation: [
      { type: 'flow', description: 'learning.criteria' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.goto('/criteria-map');
    const main = page.getByRole('main');
    await expect(main.getByRole('link')).toHaveCount(86);
    await main.getByRole('link', { name: /3\.3\.1 Error Identification/ }).click();
    await expect(page).toHaveURL(/#sc-3\.3\.1$/);
    await expect(page.getByRole('heading', { name: /3\.3\.1 Error Identification/ })).toBeVisible();
  },
);

test(
  'without scripts, the clinic offers a comparison and the booking answer can be opened',
  {
    annotation: [
      { type: 'flow', description: 'learning.booking-challenge' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.goto('/maple-valley-health/book');
    await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
    await expect(page.getByText(/focus stays on Continue/)).toBeVisible();
    await page.getByRole('link', { name: /Read the booking exercise/ }).click();
    await expect(page.getByRole('heading', { name: 'Manual Testing' })).toBeVisible();
    await page.getByText('Reveal the broken elements and how to find them').press('Enter');
    await expect(page.getByText(/the message appears visually in Broken mode/i)).toBeVisible();
  },
);

test(
  'old tutorial links permanently redirect to the Playbook without scripts',
  {
    annotation: [
      { type: 'flow', description: 'learning.playbook' },
      { type: 'category', description: 'functionality' },
    ],
  },
  async ({ page, request }) => {
    const response = await request.get('/tutorial', { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toMatch(/\/playbook$/);
    await page.goto('/tutorial/what-is-accessibility?source=bookmark#team-scenario');
    await expect(page).toHaveURL(
      /\/playbook\/what-is-accessibility\?source=bookmark#team-scenario$/,
    );
    await expect(page.getByRole('region', { name: 'Team scenario' })).toBeVisible();
  },
);
