import { expect, test } from '@playwright/test';

test('Home leads with the booking challenge and links to learning resources', async ({ page }) => {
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
  const testing = page.getByRole('button', { name: 'Testing', exact: true });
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
