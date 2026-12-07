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
it('filters by everyday terms, carries context into the detail link, and clears empty results', () => {
  window.history.replaceState(null, '', '/criteria-map?level=A&guideline=1.1+Text+Alternatives');
  const view = render(<CriteriaMapPage />);
  const search = screen.getByRole('searchbox', { name: 'Search criteria' });

  fireEvent.change(search, { target: { value: 'ALT text' } });

  expect(screen.getByRole('status')).toHaveTextContent('1 of 86 criteria');
  expect(screen.getByRole('link', { name: 'Non-text Content' })).toHaveAttribute(
    'href',
    '/criteria-map/p1-g11?level=A&guideline=1.1+Text+Alternatives&q=ALT+text#sc-1.1.1',
  );
  expect(screen.getByRole('link', { name: 'Provider portraits' })).toBeVisible();

  fireEvent.change(search, { target: { value: 'no matching results' } });
  expect(screen.getByRole('status')).toHaveTextContent('0 of 86 criteria');
  fireEvent.click(screen.getByRole('button', { name: 'Show all criteria' }));
  expect(screen.getByRole('status')).toHaveTextContent('86 of 86 criteria');
  expect(window.location.search).toBe('');

  fireEvent.change(screen.getByLabelText('Level'), { target: { value: 'AA' } });
  fireEvent.change(screen.getByLabelText('Guideline'), {
    target: { value: '1.4 Distinguishable' },
  });
  view.rerender(<CriteriaMapPage />);
  expect(screen.getByRole('status')).toHaveTextContent('7 of 86 criteria');
  act(() => {
    window.history.replaceState(null, '', '/criteria-map?q=focus+ring');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  expect(search).toHaveValue('focus ring');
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
