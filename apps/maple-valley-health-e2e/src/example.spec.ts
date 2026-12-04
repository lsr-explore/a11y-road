import { expect, test } from '@playwright/test';

test('Home leads with the booking challenge and links to learning resources', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'A11y Road', level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Try the booking challenge' })).toHaveAttribute(
    'href',
    '/challenges/booking',
  );
  const resources = page.getByRole('navigation', { name: 'A11y Road resources' });
  await expect(resources.getByRole('link', { name: 'WCAG 2.2 Criteria Map' })).toHaveAttribute(
    'href',
    '/criteria-map',
  );
  await expect(
    resources.getByRole('link', { name: 'Accessibility Workflow Tutorial' }),
  ).toHaveAttribute('href', '/tutorial');

  await page.goto('/maple-valley-health/getting-started');
  await expect(page).toHaveURL(/\/#guide$/);
  const guide = page.getByRole('region', { name: 'Draft booking requirements' });
  const draft = guide.getByRole('textbox', { name: 'Missing-date feedback' });
  await draft.fill('Identify the date field.');
  await guide.getByText('Reveal the team’s example for missing-date feedback').click();
  await expect(draft).toHaveValue('Identify the date field.');
  await expect(
    guide.getByText(/submitting without a date identifies the date field/i),
  ).toBeVisible();
});

test('the booking challenge compares missing-date feedback and reveals the observation on demand', async ({
  page,
}) => {
  await page.goto('/challenges');
  await page.getByRole('link', { name: 'Booking challenge' }).click();
  await expect(page).toHaveURL(/\/challenges\/booking$/);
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
  await expect(page.getByText('Reveal the observation')).toHaveCount(0);

  await page.getByRole('button', { name: 'Switch to Accessible mode' }).press('Enter');
  await expect(feedback).toBeHidden();
  await submit.focus();
  await page.keyboard.press('Enter');
  await expect(date).toBeFocused();
  await expect(date).toHaveAttribute('aria-invalid', 'true');
  await expect(date).toHaveAccessibleDescription(/Choose an appointment date/);
  await expect(feedback).toHaveAttribute('role', 'alert');

  const observation = page.getByText('Both modes show a written error.', { exact: false });
  await expect(observation).toBeHidden();
  await page.getByText('Reveal the observation').press('Enter');
  await expect(observation).toBeVisible();
});
