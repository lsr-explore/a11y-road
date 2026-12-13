import { expect, test } from '@playwright/test';

test('Home introduces learning resources before the booking challenge', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Learn web accessibility by doing', level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Try the booking challenge' })).toHaveAttribute(
    'href',
    '/challenges/booking',
  );

  const navigation = page.getByRole('navigation', { name: 'A11y Road navigation' });
  const resources = page.getByRole('navigation', { name: 'Explore the learning tools' });
  await expect(resources.getByRole('heading', { level: 3 })).toHaveText([
    'Accessibility Playbook',
    'Maple Valley Health Demo',
    'WCAG 2.2 Criteria Map',
  ]);
  await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveText([
    'Explore the learning tools',
    'Find accessibility barriers in a clinic booking flow',
    'Accessibility foundations',
    'Accessibility is a team goal',
  ]);
  const learningLinks = [
    { name: 'Accessibility Playbook', href: '/tutorial' },
    { name: 'WCAG 2.2 Criteria Map', href: '/criteria-map' },
  ];
  for (const { name, href } of learningLinks) {
    for (const region of [navigation, resources]) {
      const link = region.getByRole('link', { name });
      await expect(link).toHaveAttribute('href', href);
      await expect(link).not.toHaveAttribute('target', '_blank');
    }
  }

  await page.getByRole('link', { name: 'Try the booking challenge' }).click();
  await expect(page).toHaveURL(/\/challenges\/booking$/);
  for (const { name, href } of learningLinks) {
    const link = navigation.getByRole('link', { name });
    const [tab] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(tab).toHaveURL(new RegExp(href + '$'));
    await tab.close();
  }
  await expect(page).toHaveURL(/\/challenges\/booking$/);
});

test('the booking challenge compares missing-date feedback and reveals the findings on demand', async ({
  page,
}) => {
  await page.goto('/challenges');
  await page.getByRole('link', { name: 'Book an appointment' }).click();
  await expect(page).toHaveURL(/\/challenges\/booking$/);
  await expect(page.getByRole('heading', { name: 'Product Brief' })).toBeVisible();
  await expect(page.getByText(/Treat the images.*as design mockups/)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Start the exercise' })).toHaveCount(0);
  const testing = page.getByRole('button', { name: 'Manual Testing', exact: true });
  await expect(async () => {
    if ((await testing.getAttribute('aria-expanded')) === 'false') await testing.click();
    await expect(testing).toHaveAttribute('aria-expanded', 'true', { timeout: 500 });
  }).toPass({ timeout: 10_000 });
  const start = page.getByRole('button', { name: 'Start in Broken mode' });
  await start.focus();
  await page.keyboard.press('Enter');
  const submit = page.getByRole('button', { name: 'Continue', exact: true });
  const date = page.getByLabel('Appointment date (required)');
  const feedback = page.getByText('Choose an appointment date before continuing.', { exact: true });
  await submit.focus();
  await page.keyboard.press('Enter');
  await expect(submit).toBeFocused();
  await expect(feedback).toBeVisible();
  await expect(date).not.toHaveAttribute('aria-invalid');
  const reveal = page.getByText('Reveal the broken elements and how to find them');
  const observation = page.getByText(/the message appears visually in Broken mode/i);
  await expect(observation).toBeHidden();

  await page.getByRole('button', { name: 'Switch to Accessible mode' }).press('Enter');
  await expect(feedback).toBeHidden();
  await submit.focus();
  await page.keyboard.press('Enter');
  await expect(date).toBeFocused();
  await expect(date).toHaveAttribute('aria-invalid', 'true');
  await expect(date).toHaveAccessibleDescription(/Choose an appointment date/);
  await expect(feedback).toHaveAttribute('role', 'alert');

  await reveal.press('Enter');
  await expect(observation).toBeVisible();
});

test(
  'Playbook cards and lesson links navigate in the current tab',
  {
    annotation: [
      { type: 'flow', description: 'learning.playbook' },
      { type: 'category', description: 'functionality' },
    ],
  },
  async ({ page }) => {
    await page.goto('/tutorial/user-research/meet-the-team');
    await expect(page).toHaveURL(/\/tutorial\/user-research\/book-an-appointment$/);
    await expect(
      page.getByRole('heading', { name: 'Book an appointment: User Research' }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Book an appointment on the Maple Valley Health demo site' }),
    ).toHaveAttribute('href', '/maple-valley-health/book');
    await page.goto('/tutorial');
    await expect(
      page.getByRole('link', { name: 'Try Book an appointment on the demo site' }),
    ).toHaveAttribute('href', '/maple-valley-health/book');
    await page.getByRole('link', { name: /Explore Manual Testing/ }).click();
    await expect(page).toHaveURL(/\/tutorial\/testing$/);
    const scene = page.getByRole('region', { name: 'Team scenario' });
    await expect(scene.getByRole('heading', { level: 2, name: 'Team scenario' })).toBeVisible();
    await expect(scene).toContainText('Jordan');
    await page.getByRole('link', { name: /Learn more about screen reader testing/ }).click();
    await expect(page).toHaveURL(/\/tutorial\/testing\/screen-reader-testing$/);
  },
);
