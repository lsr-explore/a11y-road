import { expect, test } from '@playwright/test';
import { openExample, openExamplesPanel } from './open-example';

test('contact fields expose their purposes and reuse the email on review', async ({
  page: map,
}) => {
  await map.goto('/criteria-map/p3-g33-auth');
  const reuse = await openExample(map.getByRole('link', { name: 'Contact email reuse' }));
  await expect(reuse).toHaveURL(
    /\/maple-valley-health\/book\/variations\/details#practice-contact-reuse$/,
  );
  await openExamplesPanel(reuse);

  const name = reuse.getByRole('textbox', { name: 'Full name', exact: true });
  const email = reuse.getByRole('textbox', { name: 'Email address', exact: true });
  const card = reuse.locator('#booking-practice-contact-reuse');
  expect(await name.getAttribute('autocomplete')).toBeNull();
  expect(await email.getAttribute('autocomplete')).toBeNull();
  await name.fill('Jamie Sample');
  await email.fill('jamie@example.test');
  await reuse.getByRole('button', { name: 'Review practice email' }).click();

  const confirmation = reuse.getByRole('textbox', { name: 'Confirmation email address' });
  await expect(confirmation).toHaveValue('');
  await expect(card).toContainText('type the same email address again');

  await reuse.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(confirmation).toHaveValue('jamie@example.test');
  await expect(card).toContainText('reuses the email');
  await confirmation.fill('jamie-review@example.test');
  await reuse.getByRole('button', { name: 'Confirm practice contact' }).click();
  await reuse.getByRole('button', { name: 'Review practice contact again' }).click();
  await expect(name).toHaveAttribute('autocomplete', 'name');
  await expect(email).toHaveAttribute('autocomplete', 'email');

  await map.goto('/criteria-map/p1-g13');
  const page = await openExample(map.getByRole('link', { name: 'Contact input purpose' }));
  await expect(page).toHaveURL(
    /\/maple-valley-health\/book\/variations\/details#practice-contact-purpose$/,
  );
  await openExamplesPanel(page);
  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await expect(page.locator('#booking-practice-contact-purpose')).toContainText(
    'autocomplete=name',
  );
});

test('Accessible mode keeps the visit selection separate from review', async ({ page: map }) => {
  await map.goto('/criteria-map/p3-g32');
  for (const criterion of ['3.2.2', '3.2.5']) {
    await expect(
      map
        .locator(`[id="sc-${criterion}"]`)
        .getByRole('link', { name: 'Practice visit context change' }),
    ).toHaveAttribute('href', '/maple-valley-health/book/variations/details#practice-visit-change');
  }
  const page = await openExample(
    map.locator('[id="sc-3.2.5"]').getByRole('link', { name: 'Practice visit context change' }),
  );
  await openExamplesPanel(page);
  const type = page.getByRole('combobox', { name: 'Practice visit type' });
  const review = page.getByRole('heading', { name: 'Review practice visit' });
  const card = page.locator('#booking-practice-visit-change');

  await type.selectOption({ label: 'Video visit' });
  await expect(review).toBeFocused();
  await expect(card).toContainText('focus moves there immediately');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await page.getByRole('button', { name: 'Change practice visit type' }).click();
  await type.selectOption({ label: 'In person' });
  await expect(type).toBeVisible();
  await expect(review).toHaveCount(0);
  await expect(card).toContainText('when ready to move to review');
  await page.getByRole('button', { name: 'Review selected visit type' }).click();
  await expect(review).toBeFocused();
});

test('notes help stays visible under the pointer and dismisses on Escape in Accessible mode', async ({
  page: map,
}) => {
  await map.goto('/criteria-map/p1-g14-responsive');
  const page = await openExample(map.getByRole('link', { name: 'Hover and focus help' }));
  await expect(page).toHaveURL(
    /\/maple-valley-health\/book\/variations\/navigation#practice-hover-help$/,
  );
  await openExamplesPanel(page);
  const notes = page.getByRole('textbox', { name: 'Practice notes' });
  const tooltip = page.getByRole('tooltip');
  const card = page.locator('#booking-practice-hover-help');

  await notes.hover();
  await expect(tooltip).toBeVisible();
  const brokenBounds = (await tooltip.boundingBox())!;
  await page.mouse.move(brokenBounds.x + 6, brokenBounds.y + 8);
  await expect(tooltip).toHaveCount(0);
  await notes.press('Escape');
  await expect(tooltip).toBeVisible();
  await expect(card).toContainText('The help stays visible');

  await page.getByRole('switch', { name: 'Accessibility mode', checked: false }).click();
  await notes.hover();
  await tooltip.hover();
  await expect(tooltip).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(tooltip).toHaveCount(0);
  await expect(card).toContainText('closes on Escape');
  await notes.focus();
  await expect(tooltip).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(tooltip).toHaveCount(0);
  await expect(notes).toBeFocused();
});
