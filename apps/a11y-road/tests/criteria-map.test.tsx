import { act, fireEvent, render, screen, within } from '@testing-library/react';
import CriteriaMapPage from '@/app/criteria-map/page';
import CriterionGroupPage, {
  generateMetadata,
  generateStaticParams,
} from '@/app/criteria-map/[map-id]/page';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/navigation')>()),
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

afterEach(() => window.history.replaceState(null, '', '/'));

const route = (id: string) => ({ params: Promise.resolve({ 'map-id': id }) });

// @trace flow=learning.criteria category=functionality
it('filters by everyday terms, provides expandable guidance, and clears empty results', () => {
  window.history.replaceState(null, '', '/criteria-map?level=A&guideline=1.1+Text+Alternatives');
  const view = render(<CriteriaMapPage />);
  const search = screen.getByRole('searchbox', { name: 'Search criteria' });

  fireEvent.change(search, { target: { value: 'ALT text' } });

  expect(screen.getByRole('status')).toHaveTextContent('1 of 86 criteria');
  const disclosure = screen.getByText('Guidance and examples').closest('details');
  expect(disclosure).not.toHaveAttribute('open');
  disclosure!.open = true;
  expect(screen.getByRole('link', { name: /Try provider portraits/i })).toBeVisible();
  expect(screen.getByRole('link', { name: /Try hemoglobin chart/i })).toHaveAttribute(
    'target',
    '_blank',
  );
  expect(screen.getByRole('heading', { name: 'W3C resources', level: 5 })).toBeVisible();
  const reference = screen.getByRole('link', {
    name: 'W3C Quick Reference for 1.1.1 (opens in a new tab)',
  });
  expect(reference).toHaveAttribute(
    'href',
    'https://www.w3.org/WAI/WCAG22/quickref/#non-text-content',
  );
  expect(reference).toHaveAttribute('target', '_blank');
  expect(reference).toHaveAttribute('rel', 'noopener');

  fireEvent.change(search, { target: { value: 'no matching results' } });
  expect(screen.getByRole('status')).toHaveTextContent('0 of 86 criteria');
  fireEvent.click(screen.getByRole('button', { name: 'Show all criteria' }));
  expect(screen.getByRole('status')).toHaveTextContent('86 of 86 criteria');
  expect(window.location.search).toBe('');

  fireEvent.change(screen.getByLabelText('Level'), { target: { value: 'AA' } });
  fireEvent.change(screen.getByLabelText('Principle or guideline'), {
    target: { value: '1.4 Distinguishable' },
  });
  view.rerender(<CriteriaMapPage />);
  expect(screen.getByRole('status')).toHaveTextContent('7 of 86 criteria');
  fireEvent.change(screen.getByLabelText('Principle or guideline'), {
    target: { value: 'Robust' },
  });
  view.rerender(<CriteriaMapPage />);
  expect(screen.getByRole('status')).toHaveTextContent('1 of 86 criteria');
  expect(screen.getByRole('region', { name: 'Robust' })).toBeVisible();
  expect(screen.queryByRole('region', { name: 'Perceivable' })).not.toBeInTheDocument();
  expect(new URLSearchParams(window.location.search).get('guideline')).toBe('Robust');
  act(() => {
    window.history.replaceState(null, '', '/criteria-map?q=focus+ring');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  expect(search).toHaveValue('focus ring');
});

// @trace flow=learning.criteria category=a11y
it('opens and focuses the criterion selected in a shared map link', () => {
  window.history.replaceState(null, '', '/criteria-map?criterion=3.3.1#sc-3.3.1');
  render(<CriteriaMapPage />);

  expect(screen.getByRole('heading', { name: 'Error Identification', exact: true })).toHaveFocus();
  expect(
    screen.getByLabelText('Guidance and examples for Error Identification').closest('details'),
  ).toHaveAttribute('open');
  expect(
    screen.getByLabelText('Guidance and examples for Non-text Content').closest('details'),
  ).not.toHaveAttribute('open');
});

// @trace flow=learning.criteria category=a11y
it('publishes individual criteria, linked examples, and a return link with search filters', async () => {
  window.history.replaceState(null, '', '/criteria-map/p1-g11?q=alt+text&level=A&unknown=ignore');
  render(await CriterionGroupPage(route('p1-g11')));
  expect(screen.getByRole('heading', { name: /Non-text Content/ })).toBeVisible();
  expect(
    within(screen.getByRole('navigation', { name: 'Breadcrumb' })).getByRole('link'),
  ).toHaveAttribute('href', '/criteria-map?q=alt+text&level=A');
  expect(screen.getByRole('heading', { name: 'Provider portraits' })).toBeVisible();
  expect(screen.getByRole('link', { name: /Try provider portraits/i })).toHaveAttribute(
    'target',
    '_blank',
  );
  expect(await generateMetadata(route('p1-g11'))).toEqual({ title: '1.1.1 Non-text Content' });
});

// @trace flow=learning.criteria category=data
it('publishes grouped criteria and rejects unknown map pages', async () => {
  render(await CriterionGroupPage(route('p1-g12-media')));
  const contents = screen.getByRole('navigation', { name: 'Criteria on this page' });
  expect(within(contents).getAllByRole('link').length).toBeGreaterThan(1);
  expect(generateStaticParams()).toContainEqual({ 'map-id': 'p1-g12-media' });
  expect((await generateMetadata(route('p1-g12-media'))).title).toBeTruthy();
  await expect(generateMetadata(route('missing'))).rejects.toMatchObject({
    digest: 'NEXT_HTTP_ERROR_FALLBACK;404',
  });
  await expect(CriterionGroupPage(route('missing'))).rejects.toMatchObject({
    digest: 'NEXT_HTTP_ERROR_FALLBACK;404',
  });
});
