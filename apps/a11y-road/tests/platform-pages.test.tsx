import { fireEvent, render, screen } from '@testing-library/react';
import About from '@/app/about/page';
import ChallengeList from '@/app/challenges/page';
import ChallengeLayout from '@/app/challenges/layout';
import CriteriaLayout from '@/app/criteria-map/layout';
import ErrorPage from '@/app/error';
import Loading from '@/app/loading';
import NotFound from '@/app/not-found';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import GettingStarted from '@/app/(maple-valley-health)/maple-valley-health/getting-started/page';
import SearchPage from '@/app/(a11y-workflow-tutorial)/tutorial/search/page';
import { SearchResultsList } from '@/components/tutorial/search-results';
import { PlaybookPhaseDetails } from '@/components/tutorial/playbook-phase-details';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/navigation')>()),
  usePathname: () => window.location.pathname,
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

afterEach(() => window.history.replaceState(null, '', '/'));

// @trace flow=platform.navigation category=functionality
it('serves the about and challenge pages with platform navigation', () => {
  const view = render(<About />);
  expect(screen.getByRole('heading', { name: /Codex by OpenAI/ })).toBeVisible();
  view.rerender(
    <ChallengeLayout>
      <ChallengeList />
    </ChallengeLayout>,
  );
  expect(screen.getByRole('link', { name: 'Book an appointment' })).toHaveAttribute(
    'href',
    '/challenges/booking',
  );
  view.rerender(
    <CriteriaLayout>
      <p>Criteria content</p>
    </CriteriaLayout>,
  );
  expect(screen.getByRole('navigation', { name: 'A11y Road navigation' })).toBeInTheDocument();
  expect(screen.getByText('Criteria content')).toBeVisible();
});

// @trace flow=platform.navigation category=functionality
it('offers error recovery and keeps public catalog links discoverable', () => {
  const reset = vi.fn();
  const view = render(<ErrorPage error={new Error('Failed')} reset={reset} />);
  expect(screen.queryByText(/Error reference/)).not.toBeInTheDocument();
  view.rerender(
    <ErrorPage error={Object.assign(new Error('Failed'), { digest: 'sample-id' })} reset={reset} />,
  );
  expect(screen.getByText('Error reference: sample-id')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(reset).toHaveBeenCalledOnce();
  view.rerender(<Loading />);
  expect(screen.getByText(/Loading/)).toBeInTheDocument();
  view.rerender(<NotFound />);
  expect(screen.getByRole('heading')).toHaveTextContent(/not found/i);
  expect(robots().sitemap).toMatch(/\/sitemap\.xml$/);
  const paths = sitemap().map(({ url }) => new URL(url).pathname);
  expect(paths).toContain('/tutorial/user-research/meet-the-team');
  expect(paths).toContain('/criteria-map/p1-g11');
  expect(paths).not.toContain('/book');
  expect(GettingStarted).toThrow();
});

// @trace flow=learning.playbook category=functionality
it('prompts for a search term and reports when the generated index is unavailable', async () => {
  const view = render(<SearchPage />);
  expect(screen.getByText(/Enter a search term/)).toBeVisible();
  window.history.replaceState(null, '', '/tutorial/search?q=keyboard');
  view.rerender(<SearchPage />);
  expect(await screen.findByText(/Search is currently unavailable/)).toBeVisible();
});

// @trace flow=learning.playbook category=a11y
it('renders indexed results, preserves link behavior, and announces an empty search', async () => {
  const hit = (id: string, url: string, title?: string) => ({
    id,
    data: async () => ({ url, meta: { title }, excerpt: '<mark>Keyboard</mark> guidance' }),
  });
  const search = vi
    .fn()
    .mockResolvedValueOnce({
      results: [hit('lesson', '/tutorial/testing.html', 'Testing'), hit('demo', '/book.html')],
    })
    .mockResolvedValueOnce({ results: [] });
  const loadIndex = vi.fn(async () => ({ search }));
  const view = render(<SearchResultsList query="keyboard" loadIndex={loadIndex} />);
  expect(screen.getByText('Searching...')).toBeVisible();
  expect(await screen.findByRole('link', { name: 'Testing' })).toHaveAttribute(
    'href',
    '/tutorial/testing',
  );
  expect(screen.getByRole('link', { name: 'Testing' })).toHaveAttribute('target', '_blank');
  expect(screen.getByRole('link', { name: 'Untitled' })).not.toHaveAttribute('target');
  view.rerender(<SearchResultsList query="missing" loadIndex={loadIndex} />);
  expect(await screen.findByText(/No results found/)).toBeVisible();
  expect(loadIndex).toHaveBeenCalledOnce();
  view.rerender(<SearchResultsList query=" " loadIndex={loadIndex} />);
  expect(screen.queryByText(/No results found/)).not.toBeInTheDocument();
});

// @trace flow=learning.playbook category=functionality
it('shows phase acceptance criteria and references only for a known phase', () => {
  const view = render(<PlaybookPhaseDetails phaseId="missing" />);
  expect(view.container).toBeEmptyDOMElement();
  view.rerender(<PlaybookPhaseDetails phaseId="manual-testing" />);
  expect(screen.getByText('Phase checklist and references')).toBeVisible();
});
