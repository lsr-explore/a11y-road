import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const scan = (page: Page) =>
  new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
    .analyze();

const enableAccessibleMode = (page: Page) =>
  page.addInitScript(() => sessionStorage.setItem('a11y-kit-mode', 'true'));

const checkRoute = async (page: Page, path: string, clinic = false) => {
  if (clinic) await enableAccessibleMode(page);
  const response = await page.goto(path);
  expect(response?.ok()).toBe(true);
  await expect(page.getByRole('main')).toBeVisible();
  if (clinic) {
    await expect(page.getByRole('switch', { name: 'Accessibility mode' })).toBeChecked();
  }
  expect((await scan(page)).violations).toEqual([]);
};

test(
  '/ has no axe violations',
  {
    annotation: [
      { type: 'flow', description: 'platform.navigation' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/'),
);

test(
  '/about has no axe violations',
  {
    annotation: [
      { type: 'flow', description: 'platform.navigation' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/about'),
);

test(
  '/tutorial has no axe violations',
  {
    annotation: [
      { type: 'flow', description: 'learning.playbook' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/tutorial'),
);

test(
  '/tutorial/what-is-accessibility has no axe violations',
  {
    annotation: [
      { type: 'flow', description: 'learning.playbook' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/tutorial/what-is-accessibility'),
);

test(
  '/criteria-map has no axe violations',
  {
    annotation: [
      { type: 'flow', description: 'learning.criteria' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/criteria-map'),
);

test(
  '/challenges has no axe violations',
  {
    annotation: [
      { type: 'flow', description: 'learning.booking-challenge' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/challenges'),
);

test(
  '/challenges/booking has no axe violations',
  {
    annotation: [
      { type: 'flow', description: 'learning.booking-challenge' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/challenges/booking'),
);

test(
  '/maple-valley-health/getting-started has no axe violations',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/maple-valley-health/getting-started'),
);

test(
  '/maple-valley-health has no axe violations in Accessible mode',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/maple-valley-health', true),
);

test(
  '/maple-valley-health/book has no axe violations in Accessible mode',
  {
    annotation: [
      { type: 'flow', description: 'clinic.booking' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/maple-valley-health/book', true),
);

test(
  '/maple-valley-health/test-results has no axe violations in Accessible mode',
  {
    annotation: [
      { type: 'flow', description: 'clinic.results' },
      { type: 'category', description: 'a11y' },
    ],
  },
  ({ page }) => checkRoute(page, '/maple-valley-health/test-results', true),
);

test(
  'booking contact step has no axe violations in Accessible mode',
  {
    annotation: [
      { type: 'flow', description: 'clinic.booking' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await enableAccessibleMode(page);
    await page.goto('/maple-valley-health/book');
    await expect(page.getByRole('switch', { name: 'Accessibility mode' })).toBeChecked();
    await page.locator('input[type=date]').fill('2026-12-15');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('heading', { name: 'Contact and instructions' })).toBeVisible();
    expect((await scan(page)).violations).toEqual([]);
  },
);

test(
  'clinic home retains intentional axe violations in Broken mode',
  {
    annotation: [
      { type: 'flow', description: 'clinic.examples' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.goto('/maple-valley-health');
    await expect(page.getByRole('switch', { name: 'Accessibility mode' })).not.toBeChecked();
    expect((await scan(page)).violations.length).toBeGreaterThan(0);
  },
);
