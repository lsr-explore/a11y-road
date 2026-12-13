import { fireEvent, render, screen, within } from '@testing-library/react';
import About from '@/app/about/page';
import AboutLayout from '@/app/about/layout';
import AccessibilityStatement from '@/app/about/accessibility/page';
import Privacy from '@/app/about/privacy/page';
import SitemapPage from '@/app/about/sitemap/page';
import TermsOfUse from '@/app/about/terms-of-use/page';
import { AppFooter, DemoFooter } from '@/components/layout/app-footer';
import ChallengeList from '@/app/challenges/page';
import ChallengeLayout from '@/app/challenges/layout';
import BookingChallenge from '@/app/challenges/booking/page';
import ListChallenge from '@/app/challenges/list/page';
import ChartChallenge from '@/app/challenges/chart/page';
import ResourcesPage from '@/app/(a11y-workflow-tutorial)/tutorial/resources/page';
import { playbookPhases } from '@/data/accessibility-playbook';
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
  useSelectedLayoutSegment: () =>
    window.location.pathname.startsWith('/maple-valley-health') ? '(maple-valley-health)' : null,
}));

afterEach(() => window.history.replaceState(null, '', '/'));

// @trace flow=learning.booking-challenge category=functionality
it('opens a booking challenge phase and announces its separate description', () => {
  render(<BookingChallenge />);
  const design = screen.getByRole('button', { name: 'Design', exact: true });
  const description = screen.getByText(/Review the mockup/);
  const panel = document.getElementById('design-panel');

  expect(design).not.toContainElement(description);
  expect(design).toHaveAccessibleDescription(description.textContent);
  expect(design).toHaveAttribute('aria-expanded', 'false');
  expect(panel).not.toBeVisible();

  fireEvent.click(design);
  expect(design).toHaveAttribute('aria-expanded', 'true');
  expect(panel).toBeVisible();
});

// @trace flow=learning.playbook category=a11y
it('offers contrast practice and deployed axe guidance in every challenge', () => {
  const lightBackgrounds = new Set();
  const darkBackgrounds = new Set();
  for (const Challenge of [BookingChallenge, ListChallenge, ChartChallenge]) {
    const view = render(<Challenge />);
    fireEvent.click(screen.getByRole('button', { name: 'Design', exact: true }));
    const preview = screen.getByLabelText('Preview mode');
    const background = screen.getByLabelText<HTMLInputElement>('Edit background color');
    expect(preview).toBeVisible();
    expect(background).toBeVisible();
    lightBackgrounds.add(background.value);
    fireEvent.change(preview, { target: { value: 'dark' } });
    darkBackgrounds.add(background.value);

    const feedback = screen.getByRole('button', { name: 'Feedback & Monitoring' });
    fireEvent.click(feedback);
    const panel = document.getElementById('feedback-panel');
    const guidance = within(panel!).getByText(
      /After a package upgrade, run Playwright tests with axe/,
    );
    expect(guidance.closest('details')).not.toHaveAttribute('open');
    expect(guidance).toHaveTextContent('staging or production');
    view.unmount();
  }
  expect(lightBackgrounds.size).toBe(3);
  expect(darkBackgrounds.size).toBe(3);
});

// @trace flow=learning.playbook category=functionality
it('collects phase references and lesson resources on a Foundation page with credits', () => {
  const { container } = render(<ResourcesPage />);
  const content = within(container);
  const resources = new Map(
    content.getAllByRole('link').map((link) => [link.getAttribute('href'), link]),
  );
  expect(resources.size).toBe(content.getAllByRole('link').length);
  for (const { references } of playbookPhases) {
    for (const { href } of references) {
      expect(resources.get(href)).toBeVisible();
    }
  }
  const credit = content.getByRole('link', { name: 'Inclusive Design Principles' }).closest('li');
  expect(credit).toHaveTextContent('Henny Swan');
  expect(credit).toHaveTextContent('Design principles for accommodating');
});

// @trace flow=learning.playbook category=a11y
it('places the Playbook link and native lists inside the worked answer', () => {
  render(<ListChallenge />);
  fireEvent.click(screen.getByRole('button', { name: 'Implementation', exact: true }));
  const reveal = screen.getByText('Reveal the semantic lists', { selector: 'summary' });
  const details = reveal.closest('details');
  expect(details).not.toHaveAttribute('open');
  const link = within(details!).getByText('Implementation in the Accessibility Playbook');
  expect(link).toHaveAttribute('href', '/tutorial/development');
  details!.open = true;
  const [checklist, steps] = within(details!).getAllByRole('list');
  expect(checklist.tagName).toBe('UL');
  expect(steps.tagName).toBe('OL');
  expect(
    within(steps)
      .getAllByRole('listitem')
      .map((item) => item.textContent),
  ).toEqual(['Check in at reception.', 'Confirm your details.', 'Take a seat.']);
});

// @trace flow=learning.playbook category=a11y
it('provides the chart trend and uses table headers to identify each exact value', () => {
  render(<ChartChallenge />);
  fireEvent.click(screen.getByRole('button', { name: 'Implementation', exact: true }));
  const reveal = screen.getByText('Reveal the chart and data table', { selector: 'summary' });
  reveal.closest('details')!.open = true;
  expect(screen.getByText(/fell each month/)).toBeVisible();
  const table = within(screen.getByRole('table', { name: 'Monthly wait time data' }));
  expect(table.getByRole('columnheader', { name: 'Average wait (minutes)' })).toHaveAttribute(
    'scope',
    'col',
  );
  const may = within(table.getByRole('row', { name: 'May 18' }));
  expect(may.getByRole('rowheader', { name: 'May' })).toHaveAttribute('scope', 'row');
  expect(may.getByRole('cell', { name: '18' })).toBeVisible();
});

// @trace flow=platform.navigation category=functionality
it('serves the about and challenge pages with platform navigation', () => {
  const view = render(<About />);
  expect(screen.getByRole('link', { name: 'Codex by OpenAI' })).toBeVisible();
  view.rerender(
    <ChallengeLayout>
      <ChallengeList />
    </ChallengeLayout>,
  );
  expect(screen.getByRole('link', { name: 'Book an appointment' })).toHaveAttribute(
    'href',
    '/challenges/booking',
  );
  expect(screen.getByRole('link', { name: 'Prepare for a clinic visit' })).toHaveAttribute(
    'href',
    '/challenges/list',
  );
  expect(screen.getByRole('link', { name: 'Compare clinic wait times' })).toHaveAttribute(
    'href',
    '/challenges/chart',
  );
  view.rerender(
    <CriteriaLayout>
      <p>Criteria content</p>
    </CriteriaLayout>,
  );
  expect(screen.getByRole('navigation', { name: 'A11y Road navigation' })).toBeInTheDocument();
  expect(screen.getByText('Criteria content')).toBeVisible();
});

// @trace flow=platform.navigation category=a11y
it('identifies the current About page and exposes the topic and issue links', () => {
  window.history.replaceState(null, '', '/about/accessibility');
  const view = render(
    <AboutLayout>
      <AccessibilityStatement />
      <AppFooter />
    </AboutLayout>,
  );
  const sections = screen.getByRole('navigation', { name: 'About section' });
  expect(within(sections).getByRole('link', { name: 'Accessibility Statement' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  expect(within(sections).getByRole('link', { name: 'Privacy' })).not.toHaveAttribute(
    'aria-current',
  );
  const footer = screen.getByRole('contentinfo');
  expect(within(footer).getByRole('link', { name: 'File an issue on GitHub' })).toHaveAttribute(
    'href',
    expect.stringContaining('/issues/new?template=site-issue.md'),
  );
  window.history.replaceState(null, '', '/maple-valley-health');
  view.rerender(
    <>
      <AppFooter />
      <DemoFooter />
    </>,
  );
  expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
  expect(screen.getByText(/All content is fictional/)).toBeVisible();
});

// @trace flow=platform.navigation category=a11y
it('keeps focus within a dropdown until Escape or desktop blur dismisses it', () => {
  window.history.replaceState(null, '', '/about');
  const matchMedia = vi.fn().mockReturnValue({ matches: true });
  vi.stubGlobal('matchMedia', matchMedia);
  try {
    render(
      <AboutLayout>
        <About />
      </AboutLayout>,
    );
    const navigation = screen.getByRole('navigation', { name: 'A11y Road navigation' });
    const summary = within(navigation).getByText('About', { selector: 'summary' });
    const disclosure = summary.closest('details')!;
    fireEvent.click(summary);
    const privacy = within(navigation).getByRole('link', { name: 'Privacy' });
    fireEvent.blur(summary, { relatedTarget: privacy });
    expect(disclosure.open).toBe(true);
    fireEvent.keyDown(privacy, { key: 'Escape' });
    expect(disclosure.open).toBe(false);
    expect(summary).toHaveFocus();

    fireEvent.click(summary);
    const print = screen.getByRole('button', { name: 'Print this page' });
    matchMedia.mockReturnValueOnce({ matches: false });
    fireEvent.blur(privacy, { relatedTarget: print });
    expect(disclosure.open).toBe(true);
    fireEvent.blur(privacy, { relatedTarget: print });
    expect(disclosure.open).toBe(false);
  } finally {
    vi.unstubAllGlobals();
  }
});

// @trace flow=platform.navigation category=functionality
it('prints one reference per content URL and omits the section on a page without links', () => {
  const print = vi.spyOn(window, 'print').mockImplementation(() => {});
  try {
    const view = render(
      <AboutLayout>
        <Privacy />
        <a href="https://vercel.com/docs/analytics/privacy-policy">Repeated link</a>
        <a href="mailto:sample@example.test">Sample email</a>
      </AboutLayout>,
    );
    expect(screen.getByRole('heading', { name: 'Privacy' })).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Print this page' }));
    expect(print).toHaveBeenCalledOnce();
    fireEvent(window, new Event('beforeprint'));
    const references = screen.getByRole('region', { name: 'References' });
    expect(within(references).getAllByRole('listitem')).toHaveLength(1);
    expect(references).toHaveTextContent('https://vercel.com/docs/analytics/privacy-policy');
    view.rerender(
      <AboutLayout>
        <TermsOfUse />
      </AboutLayout>,
    );
    expect(screen.getByRole('heading', { name: 'Terms of use' })).toBeVisible();
    fireEvent(window, new Event('beforeprint'));
    expect(screen.queryByRole('region', { name: 'References' })).not.toBeInTheDocument();
  } finally {
    print.mockRestore();
  }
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
  expect(paths).toEqual(
    expect.arrayContaining([
      '/tutorial/user-research/book-an-appointment',
      '/tutorial/product-and-design/book-an-appointment',
      '/tutorial/development/book-an-appointment',
      '/tutorial/dev-tools/book-an-appointment',
      '/tutorial/testing/book-an-appointment',
      '/tutorial/monitoring-and-feedback/book-an-appointment',
    ]),
  );
  expect(paths).not.toContain('/tutorial/user-research/meet-the-team');
  expect(paths).toContain('/criteria-map/p1-g11');
  expect(paths).toContain('/about/sitemap');
  expect(paths).not.toContain('/maple-valley-health/book');
  window.history.replaceState(null, '', '/about/sitemap');
  view.rerender(
    <AboutLayout>
      <SitemapPage />
      <AppFooter />
    </AboutLayout>,
  );
  const directory = screen.getByRole('navigation', { name: 'Sitemap' });
  const sitemapLinks = within(directory)
    .getAllByRole('link')
    .map((link) => link.getAttribute('href'));
  expect(sitemapLinks).toEqual(expect.arrayContaining(paths));
  expect(sitemapLinks).toContain('/maple-valley-health/book');
  const aboutSection = screen.getByRole('navigation', { name: 'About section' });
  expect(within(aboutSection).getByRole('link', { name: 'Sitemap' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  expect(
    within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Sitemap' }),
  ).toHaveAttribute('href', '/about/sitemap');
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
      results: [
        hit('lesson', '/tutorial/testing.html', 'Testing'),
        hit('demo', '/maple-valley-health/book.html'),
      ],
    })
    .mockResolvedValueOnce({ results: [] });
  const loadIndex = vi.fn(async () => ({ search }));
  const view = render(<SearchResultsList query="keyboard" loadIndex={loadIndex} />);
  expect(screen.getByText('Searching...')).toBeVisible();
  expect(await screen.findByRole('link', { name: 'Testing' })).toHaveAttribute(
    'href',
    '/tutorial/testing',
  );
  expect(screen.getByRole('link', { name: 'Testing' })).not.toHaveAttribute('target');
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
  expect(screen.getByRole('region', { name: 'Phase checklist and references' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Acceptance criteria', level: 3 })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Workflow', level: 3 })).toBeVisible();
  expect(screen.getByRole('link', { name: 'WAVE Help' })).toHaveAttribute(
    'href',
    'https://wave.webaim.org/help',
  );
  expect(screen.getByText(/Learn how to interpret WAVE findings/)).toBeVisible();
});
