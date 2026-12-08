import { act, fireEvent, render, screen, within } from '@testing-library/react';
import ClinicHome from '@/app/(maple-valley-health)/maple-valley-health/page';
import CheckInLayout from '@/app/(maple-valley-health)/maple-valley-health/check-in/layout';
import CheckInPage from '@/app/(maple-valley-health)/maple-valley-health/check-in/page';
import VisitTime from '@/app/(maple-valley-health)/maple-valley-health/book/variations/visit-time/page';
import BookingDetails from '@/app/(maple-valley-health)/maple-valley-health/book/variations/details/page';
import BookingNavigation from '@/app/(maple-valley-health)/maple-valley-health/book/variations/navigation/page';
import TimeBasedMedia from '@/app/(a11y-workflow-tutorial)/tutorial/time-based-media/page';
import ClinicLayout from '@/app/(maple-valley-health)/layout';
import TeamPage from '@/app/(maple-valley-health)/maple-valley-health/team/page';
import CheckInVariationsPage from '@/app/(maple-valley-health)/maple-valley-health/check-in/variations/page';
import Summary from '@/app/(maple-valley-health)/maple-valley-health/a11y-summary/page';
import Results from '@/app/(maple-valley-health)/maple-valley-health/test-results/page';
import PlaybookLayout from '@/app/(a11y-workflow-tutorial)/layout';
import Playbook from '@/app/(a11y-workflow-tutorial)/tutorial/page';
import { PlatformHeader } from '@/components/layout/platform-header';
import { A11yExportBridge } from '@/components/providers/a11y-export-bridge';
import { ElementRegistryProvider } from '@/components/providers/element-registry-provider';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/navigation')>()),
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => window.location.pathname,
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

beforeEach(() => {
  vi.stubGlobal('innerWidth', 1280);
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      matches: window.innerWidth < 768,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: ResizeObserverCallback) {
        callback([], this as unknown as ResizeObserver);
      }
      observe = vi.fn();
      disconnect = vi.fn();
    },
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
  sessionStorage.clear();
  delete document.documentElement.dataset.theme;
  window.history.replaceState(null, '', '/');
});

const visit = (path: string) => window.history.replaceState(null, '', path);

// @trace flow=clinic.examples category=a11y
it('opens a linked example, manages highlights, jumps to the target, and returns focus', () => {
  visit('/maple-valley-health/team?example=landing-provider-directory');
  const scroll = vi.fn();
  const original = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = scroll;
  try {
    const view = render(
      <ClinicLayout>
        <TeamPage />
      </ClinicLayout>,
    );
    const panel = screen.getByRole('complementary', { name: 'WCAG examples' });
    const selected = within(panel).getByRole('article', { name: /Provider directory/ });
    expect(selected).toHaveFocus();
    const all = within(panel).getByRole('checkbox', { name: 'Highlight all examples' });
    expect(all).toBeChecked();
    fireEvent.click(all);
    expect(all).not.toBeChecked();

    const mark = within(selected).getByRole('checkbox');
    fireEvent.click(mark);
    expect(mark).toBeChecked();
    fireEvent.click(mark);
    expect(mark).not.toBeChecked();
    const jump = within(selected).getByRole('button', { name: /Jump to example/ });
    fireEvent.click(jump);
    expect(scroll).toHaveBeenCalled();
    const target = document.querySelector('[data-a11y-name="Provider directory"]');
    expect(target).toHaveFocus();
    expect(target).toHaveAttribute('tabindex', '-1');
    fireEvent.keyDown(target!, { key: 'ArrowDown' });
    expect(target).toHaveFocus();
    fireEvent.keyDown(target!, { key: 'Escape' });
    expect(jump).toHaveFocus();
    expect(target).toHaveAttribute('tabindex', '-1');
    fireEvent.click(screen.getByRole('switch', { name: 'Accessibility mode' }));
    fireEvent.click(within(panel).getByRole('button', { name: 'Close panel' }));
    expect(screen.getByRole('button', { name: /Open WCAG\s*examples/i })).toHaveFocus();
    expect(screen.queryByRole('complementary', { name: 'WCAG examples' })).not.toBeInTheDocument();
    visit('/maple-valley-health');
    view.rerender(
      <ClinicLayout>
        <ClinicHome />
      </ClinicLayout>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Open WCAG\s*examples/i }));
    expect(screen.getByRole('button', { name: 'Close panel' })).toHaveFocus();
    expect(screen.getByRole('checkbox', { name: 'Highlight all examples' })).not.toBeChecked();
  } finally {
    Element.prototype.scrollIntoView = original;
  }
});

// @trace flow=platform.navigation category=a11y
it('marks the active clinic page and keeps platform resources available in mobile navigation', async () => {
  window.innerWidth = 390;
  visit('/maple-valley-health/test-results');
  render(
    <ClinicLayout>
      <Results />
    </ClinicLayout>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Menu', exact: true }));
  const nav = screen.getByRole('navigation', { name: 'A11y Road navigation' });
  expect(within(nav).getByRole('link', { name: 'Accessibility Playbook' })).toHaveAttribute(
    'target',
    '_blank',
  );
  fireEvent.click(await screen.findByRole('button', { name: 'Open navigation menu' }));
  const clinicNav = within(screen.getByRole('dialog', { name: 'Navigation' })).getByRole(
    'navigation',
  );
  expect(within(clinicNav).getByRole('link', { name: 'Test Results' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  const disclosure = clinicNav.querySelector('details')!;
  disclosure.open = true;
  fireEvent.click(within(disclosure).getByRole('link', { name: 'Choose a visit time' }));
  expect(disclosure).not.toHaveAttribute('open');
  expect(screen.queryByRole('dialog', { name: 'Navigation' })).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Try the booking challenge' })).not.toBeInTheDocument();
});

// @trace flow=clinic.results category=a11y
it('adds equivalent results data in accessible mode', () => {
  visit('/maple-valley-health/test-results');
  render(
    <ClinicLayout>
      <Results />
    </ClinicLayout>,
  );
  expect(screen.queryByRole('table', { name: /Hemoglobin/ })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('switch', { name: 'Accessibility mode' }));
  expect(screen.getByRole('table', { name: /Hemoglobin/ })).toBeVisible();
  expect(within(screen.getByRole('table', { name: /Hemoglobin/ })).getByText('13.8')).toBeVisible();
});

// @trace flow=clinic.examples category=data
it('filters and sorts the example summary with accessible sort state', () => {
  render(<Summary />);
  const table = screen.getByRole('table');
  expect(within(table).getAllByRole('row').length).toBeGreaterThan(10);
  for (const name of ['Issue Type', 'Level', 'Testing', 'Page']) {
    fireEvent.click(within(table).getByRole('button', { name, exact: true }));
    expect(within(table).getByRole('columnheader', { name, exact: true })).toHaveAttribute(
      'aria-sort',
      'ascending',
    );
    fireEvent.click(within(table).getByRole('button', { name, exact: true }));
    expect(within(table).getByRole('columnheader', { name, exact: true })).toHaveAttribute(
      'aria-sort',
      'descending',
    );
  }
  fireEvent.change(screen.getByLabelText('Filter by WCAG Criterion'), {
    target: { value: '1.1.1' },
  });
  expect(within(table).getByText(/Provider portraits/)).toBeVisible();
  fireEvent.change(screen.getByLabelText('Filter by Page'), {
    target: { value: 'booking-confirmation' },
  });
  expect(within(table).queryByText(/Provider portraits/)).not.toBeInTheDocument();
});

// @trace flow=learning.playbook category=a11y
it('expands the active lesson group and keeps lesson navigation in the current tab', () => {
  visit('/tutorial/testing/screen-reader-testing');
  const { container } = render(
    <PlaybookLayout>
      <Playbook />
    </PlaybookLayout>,
  );
  expect(
    container.querySelector('a[href="/tutorial/testing/screen-reader-testing"]'),
  ).toHaveAttribute('aria-current', 'page');
  fireEvent.click(screen.getByRole('button', { name: /Collapse Testing sub-pages/i }));
  expect(
    container.querySelector('a[href="/tutorial/testing/screen-reader-testing"]'),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Expand Testing sub-pages/i }));
  expect(container.querySelector('a[href="/tutorial/testing"]')).not.toHaveAttribute('target');
  expect(
    container.querySelector('a[href="/tutorial/testing/screen-reader-testing"]'),
  ).not.toHaveAttribute('target');
  const platformNav = screen.getByRole('navigation', { name: 'A11y Road navigation' });
  expect(
    within(platformNav).getByRole('link', { name: 'Accessibility Playbook' }),
  ).not.toHaveAttribute('target');
});

// @trace flow=platform.navigation category=functionality
it('uses same-tab navigation on the landing page and handles escape from the menu', () => {
  const view = render(<PlatformHeader home />);
  const menu = screen.getByRole('button', { name: 'Menu' });
  vi.spyOn(menu, 'getClientRects').mockReturnValue({ length: 1 } as DOMRectList);
  fireEvent.click(menu);
  const playbook = screen.getByRole('link', { name: 'Accessibility Playbook' });
  expect(playbook).not.toHaveAttribute('target');
  fireEvent.keyDown(playbook, { key: 'Escape' });
  expect(menu).toHaveFocus();
  expect(menu).toHaveAttribute('aria-expanded', 'false');
  visit('/maple-valley-health/book/contact-details');
  view.rerender(<PlatformHeader />);
  expect(playbook).toHaveAttribute('target', '_blank');
});

// @trace flow=clinic.examples category=data
it('publishes the export bridge while its providers are mounted', () => {
  const view = render(
    <ElementRegistryProvider>
      <A11yExportBridge />
    </ElementRegistryProvider>,
  );
  expect(window.__a11yManifest?.().resolvedInstances).toEqual(
    expect.arrayContaining([expect.objectContaining({ instanceId: 'landing-provider-directory' })]),
  );
  view.unmount();
  expect(window.__a11yManifest).toBeUndefined();
});

// @trace flow=clinic.examples category=a11y
it('lets learners adjust text presentation while keeping clinic hours readable', () => {
  visit('/maple-valley-health/check-in/variations');
  render(
    <ClinicLayout>
      <CheckInVariationsPage />
    </ClinicLayout>,
  );
  expect(screen.getByRole('img', { name: /Sample clinic hours/ })).toBeVisible();
  fireEvent.click(screen.getByRole('switch', { name: 'Accessibility mode' }));
  expect(screen.queryByRole('img', { name: /Sample clinic hours/ })).not.toBeInTheDocument();
  expect(screen.getByText('Monday to Friday')).toBeVisible();
  fireEvent.change(screen.getByLabelText('Text color'), { target: { value: 'Navy' } });
  fireEvent.change(screen.getByLabelText('Background color'), { target: { value: 'Cream' } });
  fireEvent.click(screen.getByLabelText('Double the text size'));
  expect(document.getElementById('practice-reading-text')).toHaveStyle({
    color: 'rgb(23, 37, 84)',
    'background-color': 'rgb(255, 248, 228)',
  });
  expect(document.getElementById('practice-reading-text')?.style.fontSize).toBe('2em');
  fireEvent.click(screen.getByRole('button', { name: /Open WCAG\s*examples/i }));
  const panel = screen.getByRole('complementary', { name: 'WCAG examples' });
  expect(within(panel).getByText('Line width')).toBeInTheDocument();
});

// @trace flow=clinic.examples category=functionality
it('gives clinic visitors separate links for the team, check-in instructions, and check-in variations', () => {
  const view = render(
    <ClinicLayout>
      <ClinicHome />
    </ClinicLayout>,
  );
  expect(screen.getByRole('link', { name: 'Meet our team' })).toHaveAttribute(
    'href',
    '/maple-valley-health/team',
  );
  expect(
    within(screen.getByRole('main')).getByRole('link', { name: 'Check in for a visit' }),
  ).toHaveAttribute('href', '/maple-valley-health/check-in');
  expect(screen.queryByRole('heading', { name: 'Meet the Team' })).not.toBeInTheDocument();

  visit('/maple-valley-health/check-in');
  view.rerender(
    <ClinicLayout>
      <CheckInLayout>
        <CheckInPage />
      </CheckInLayout>
    </ClinicLayout>,
  );
  expect(screen.getByRole('link', { name: 'Check in', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  expect(screen.getByRole('link', { name: 'Variations' })).toHaveAttribute(
    'href',
    '/maple-valley-health/check-in/variations',
  );
  expect(screen.getByRole('heading', { name: 'What to bring' })).toBeVisible();
  expect(
    screen.queryByRole('heading', { name: 'Audio and video check-in directions' }),
  ).not.toBeInTheDocument();
});

// @trace flow=clinic.examples category=functionality
it('places each booking exercise in its task group', () => {
  const view = render(
    <ClinicLayout>
      <VisitTime />
    </ClinicLayout>,
  );
  expect(screen.getByRole('region', { name: 'Select a practice time' })).toBeVisible();
  expect(screen.queryByLabelText('Practice notes')).not.toBeInTheDocument();

  view.rerender(
    <ClinicLayout>
      <BookingDetails />
    </ClinicLayout>,
  );
  expect(screen.getByLabelText('Practice visit type')).toBeVisible();
  expect(screen.queryByRole('region', { name: 'Select a practice time' })).not.toBeInTheDocument();

  view.rerender(
    <ClinicLayout>
      <BookingNavigation />
    </ClinicLayout>,
  );
  expect(screen.getByLabelText('Practice notes')).toBeVisible();
  expect(screen.queryByLabelText('Practice visit type')).not.toBeInTheDocument();
});

// @trace flow=learning.playbook category=functionality
it('links to both media examples under Implementation', () => {
  visit('/tutorial/time-based-media');
  render(
    <PlaybookLayout>
      <TimeBasedMedia />
    </PlaybookLayout>,
  );
  expect(screen.getByRole('link', { name: 'Time-based media', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  for (const [id, title] of [
    ['FWvRs9nqGt0', 'Video example for exploring captions and transcripts'],
    ['MRy2-eheMGw', 'Video example for exploring sign-language interpretation'],
  ]) {
    expect(screen.getByTitle(title)).toHaveAttribute(
      'src',
      `https://www.youtube-nocookie.com/embed/${id}`,
    );
    expect(screen.getByRole('link', { name: `Watch on YouTube: ${title}` })).toHaveAttribute(
      'href',
      `https://www.youtube.com/watch?v=${id}`,
    );
  }
});

// @trace flow=platform.navigation category=a11y
it('closes the booking disclosure when focus leaves, on Escape, and after following a variation', () => {
  visit('/maple-valley-health/book/variations/visit-time');
  render(
    <ClinicLayout>
      <VisitTime />
    </ClinicLayout>,
  );
  const nav = screen.getByRole('navigation', { name: 'Maple Valley Health' });
  const disclosure = nav.querySelector('details')!;
  const summary = disclosure.querySelector('summary')!;
  const home = within(nav).getByRole('link', { name: 'Home', exact: true });
  disclosure.open = true;
  const current = within(disclosure).getByRole('link', { name: 'Choose a visit time' });
  expect(current).toHaveAttribute('aria-current', 'page');
  expect(within(nav).getByRole('link', { name: 'Book an Appointment' })).not.toHaveAttribute(
    'aria-current',
  );
  act(() => summary.focus());
  act(() => current.focus());
  expect(disclosure).toHaveAttribute('open');
  fireEvent.keyDown(current, { key: 'Tab' });
  expect(disclosure).toHaveAttribute('open');
  fireEvent.keyDown(current, { key: 'Escape' });
  expect(disclosure).not.toHaveAttribute('open');
  expect(summary).toHaveFocus();

  disclosure.open = true;
  act(() => home.focus());
  expect(disclosure).not.toHaveAttribute('open');

  disclosure.open = true;
  fireEvent.click(current);
  expect(disclosure).not.toHaveAttribute('open');
});
