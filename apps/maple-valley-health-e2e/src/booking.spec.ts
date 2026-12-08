import { expect, test } from '@playwright/test';

const sections = [
  ['provider', 'Edit provider'],
  ['date-and-time', 'Edit date and time'],
  ['contact-details', 'Edit contact details'],
] as const;

for (const accessible of [true, false]) {
  test(`booking review teaches Edit names and Cancel focus in ${accessible ? 'Accessible' : 'Broken'} mode`, async ({
    page,
  }) => {
    await page.addInitScript(
      (mode) => sessionStorage.setItem('a11y-kit-mode', String(mode)),
      accessible,
    );
    await page.goto('/maple-valley-health/book');
    const date = page.locator('input[type=date]');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Choose an appointment date before continuing.')).toBeVisible();
    if (accessible) await expect(date).toHaveAttribute('aria-invalid', 'true');
    else await expect(date).not.toHaveAttribute('aria-invalid');
    await date.fill('2026-12-15');
    await page.getByRole('button', { name: 'Continue' }).click();

    const contact = page.locator('#sample-contact');
    if (accessible) await expect(contact).toHaveAccessibleName('Sample contact (required)');
    else await expect(contact).toHaveAccessibleName('');
    await page.keyboard.press('Tab');
    await expect(contact).toBeFocused();
    await expect(contact).toHaveCSS('outline-style', accessible ? 'solid' : 'none');
    await contact.selectOption('');
    await page.getByRole('button', { name: 'Continue' }).click();
    const message = page.getByText('Choose a sample contact before continuing.');
    await expect(message).toBeVisible();
    if (accessible) {
      await expect(message).toHaveRole('alert');
      await expect(contact).toHaveAccessibleDescription(
        'Choose a sample contact before continuing.',
      );
    } else {
      await expect(message).not.toHaveRole('alert');
      await expect(contact).toHaveAccessibleDescription('');
    }
    await contact.selectOption({ label: 'Taylor Sample · taylor@example.test' });
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/\/maple-valley-health\/book\/review$/);
    const review = page.getByRole('heading', { name: 'Review appointment' });
    const edits = page.locator('main dl');
    const original = (await edits.textContent()) ?? '';
    await page.getByRole('button', { name: 'Open WCAG examples' }).click();

    await expect(
      page.getByRole('checkbox', { name: 'Highlight Confirm sample appointment' }),
    ).not.toBeChecked();

    for (const [section, name] of sections) {
      const link = page.locator(`a[href="/maple-valley-health/book/edit/${section}"]`);
      await expect(link).toHaveAccessibleName(accessible ? name : 'Edit');
      await expect(link).toHaveText('Edit');
      await link.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(new RegExp(`/maple-valley-health/book/edit/${section}$`));
      if (section === 'provider')
        await page
          .getByRole('combobox', { name: 'Provider', exact: true })
          .selectOption('Dr. Rivera');
      else if (section === 'date-and-time')
        await page.locator('input[type=date]').fill('2026-12-20');
      else await contact.selectOption({ label: 'Jamie Sample · jamie@example.test' });
      const cancel = page.getByRole('button', { name: 'Cancel' });
      await cancel.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/\/maple-valley-health\/book\/review$/);
      await expect(accessible ? link : review).toBeFocused();
      await expect(edits).toHaveText(original);
    }

    await page.locator('a[href="/maple-valley-health/book/edit/provider"]').click();
    await page.getByRole('combobox', { name: 'Provider', exact: true }).selectOption('Dr. Rivera');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(edits.getByText('Dr. Rivera')).toBeVisible();
    await expect(edits.getByText('2026-12-15 at 9:00 a.m.')).toBeVisible();
    await expect(edits.getByText('Taylor Sample · taylor@example.test')).toBeVisible();

    await page.getByRole('link', { name: 'Confirm sample appointment' }).click();
    const status = page.getByText('Sample appointment confirmed.');
    await expect(status).toBeVisible();
    if (accessible) await expect(status).toHaveRole('status');
    else await expect(status).not.toHaveRole('status');
  });
}

test(
  'legacy links resolve to the current clinic pages',
  {
    annotation: [
      { type: 'flow', description: 'clinic.booking' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    for (const route of [
      '/team',
      '/maple-valley-health/team',
      '/maple-valley-health/team/add',
      '/maple-valley-health/team/dr-chen/edit',
    ]) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/maple-valley-health\/team$/);
      await expect(page.locator('#team')).toBeVisible();
    }
    for (const route of ['/contact', '/maple-valley-health/contact']) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/maple-valley-health#contact$/);
      await expect(page.locator('#contact')).toBeVisible();
    }
    await page.getByRole('link', { name: 'Our Team', exact: true }).click();
    await expect(page).toHaveURL(/\/maple-valley-health\/team$/);
    await expect(page.locator('#team').getByRole('link', { name: /edit|add/i })).toHaveCount(0);
    await expect(page.locator('main form')).toHaveCount(0);
    await page.getByRole('button', { name: 'Open WCAG examples' }).click();
    const highlight = page.getByRole('checkbox', { name: 'Highlight Provider directory' });
    await expect(highlight).not.toBeChecked();
    await highlight.check();
    await expect(page.locator('#team')).toHaveAttribute('data-a11y-selected', '');

    for (const [source, destination] of [
      ['/book', '/maple-valley-health/book'],
      ['/book/variations/visit-time', '/maple-valley-health/book/variations/visit-time'],
      ['/check-in', '/maple-valley-health/check-in'],
      [
        '/accessibility#prerecorded-audio',
        '/maple-valley-health/check-in/variations/media#prerecorded-audio',
      ],
    ]) {
      await page.goto(source);
      await expect(page).toHaveURL(destination);
    }
  },
);

test(
  'example highlights stay independent and scroll to an individually enabled target',
  {
    annotation: [
      { type: 'flow', description: 'clinic.booking' },
      { type: 'category', description: 'a11y' },
    ],
  },
  async ({ page }) => {
    await page.goto('/maple-valley-health');
    await page.getByRole('button', { name: 'Open WCAG examples' }).click();
    const panel = page.getByRole('complementary', { name: 'WCAG examples' });
    const all = panel.getByRole('checkbox', { name: 'Highlight all examples' });
    const hero = panel.getByRole('checkbox', { name: 'Highlight Hero image' });
    const appointment = panel.getByRole('checkbox', { name: 'Highlight Book appointment button' });
    const target = page.locator('[data-a11y-name="Book appointment button"]');
    await all.check();
    await appointment.uncheck();
    await expect(all).toHaveJSProperty('indeterminate', true);
    await expect(hero).toBeChecked();
    await expect(target).not.toHaveAttribute('data-a11y-selected');
    const card = panel.locator('#landing-cta-contrast');
    const jump = card.getByRole('button', { name: /Jump to example/ });
    await jump.focus();
    await page.keyboard.press('Enter');
    await expect(target).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(jump).toBeFocused();
    await expect(all).toBeChecked();
    await expect(all).toHaveJSProperty('indeterminate', false);
    await expect(target.locator('+ [data-a11y-name-label]')).toHaveText(
      await card.getByRole('heading').innerText(),
    );
    await card
      .locator('summary')
      .filter({ hasText: /1\.4\.3 .*Contrast/ })
      .click();
    await expect(card.getByRole('link', { name: /WCAG 2.2 criterion/ })).toHaveAttribute(
      'target',
      '_blank',
    );
    await expect(card.getByRole('link', { name: /Understanding/ })).toHaveAttribute(
      'target',
      '_blank',
    );
  },
);
