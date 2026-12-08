import { fireEvent, render, screen, within } from '@testing-library/react';
import ClinicLayout from '@/app/(maple-valley-health)/layout';
import ClinicHome from '@/app/(maple-valley-health)/maple-valley-health/page';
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
  visit('/maple-valley-health?example=landing-provider-directory');
  const scroll = vi.fn();
  const original = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = scroll;
  try {
    render(
      <ClinicLayout>
        <ClinicHome />
      </ClinicLayout>,
    );
    const panel = screen.getByRole('complementary', { name: 'WCAG examples' });
    const selected = within(panel).getByRole('article', { name: /Provider directory/ });
    expect(selected).toHaveFocus();
    const all = within(panel).getByRole('checkbox', { name: 'Highlight all examples' });
    expect(all).toBePartiallyChecked();
    fireEvent.click(all);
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
  fireEvent.click(within(clinicNav).getByRole('link', { name: 'Test Results' }));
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
  visit('/book/contact-details');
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
  visit('/maple-valley-health');
  render(
    <ClinicLayout>
      <ClinicHome />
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
});
