import { fireEvent, render, screen } from '@testing-library/react';
import BookingLayout from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/layout';
import BookingPage from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/page';
import ContactDetailsPage from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/contact-details/page';
import EditPage, {
  generateMetadata,
  generateStaticParams,
} from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/edit/[section]/page';
import ReviewPage from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/review/page';
import ConfirmationPage from '@/app/(maple-valley-health)/maple-valley-health/book/confirmation/page';
import ChallengePage from '@/app/challenges/booking/page';
import { A11yModeProvider, useA11yMode } from '@/components/providers/a11y-mode-provider';

const navigation = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn() }));
vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/navigation')>()),
  useRouter: () => navigation,
}));

const modeKey = 'booking-integration-mode';
const dateLabel = 'Appointment date (required)';
const contactLabel = 'Sample contact (required)';
const editRoute = (section: string) => ({ params: Promise.resolve({ section }) });
const button = (name: string) => screen.getByRole('button', { name, exact: true });

const Mode = () => {
  const { toggle } = useA11yMode();
  return <button onClick={toggle}>Toggle accessibility</button>;
};

const Booking = ({ children }: { children: React.ReactNode }) => (
  <A11yModeProvider storageKey={modeKey}>
    <Mode />
    <BookingLayout>{children}</BookingLayout>
  </A11yModeProvider>
);

beforeEach(() => {
  sessionStorage.clear();
  vi.clearAllMocks();
});

afterEach(() => vi.unstubAllEnvs());

// @trace flow=clinic.booking category=a11y
it('validates visit and contact, preserves the booking, and restores focus after cancelling an edit', async () => {
  const visit = await BookingPage({ searchParams: Promise.resolve({}) });
  const view = render(<Booking>{visit}</Booking>);
  fireEvent.click(button('Toggle accessibility'));
  fireEvent.click(button('Continue'));
  const date = screen.getByLabelText(dateLabel);
  expect(date).toHaveFocus();
  expect(date).toHaveAccessibleDescription(/Choose an appointment date/);

  fireEvent.change(screen.getByLabelText('Provider'), { target: { value: 'Dr. Rivera' } });
  fireEvent.change(date, { target: { value: '2026-12-10' } });
  fireEvent.change(screen.getByLabelText('Appointment time'), { target: { value: '2:00 p.m.' } });
  fireEvent.click(button('Continue'));
  expect(navigation.push).toHaveBeenLastCalledWith('/maple-valley-health/book/contact-details', {
    scroll: false,
  });

  view.rerender(
    <Booking>
      <ContactDetailsPage />
    </Booking>,
  );
  const contact = screen.getByLabelText(contactLabel);
  fireEvent.change(contact, { target: { value: '' } });
  fireEvent.click(button('Continue'));
  expect(contact).toHaveAccessibleDescription('Choose a sample contact before continuing.');
  fireEvent.change(contact, { target: { value: 'Taylor Sample · taylor@example.test' } });
  fireEvent.click(button('Continue'));
  expect(navigation.push).toHaveBeenLastCalledWith('/maple-valley-health/book/review', {
    scroll: false,
  });

  view.rerender(
    <Booking>
      <ReviewPage />
    </Booking>,
  );
  expect(screen.getByRole('heading', { name: 'Review appointment' })).toHaveFocus();
  expect(screen.getByText('Dr. Rivera')).toBeVisible();
  expect(screen.getByText('2026-12-10 at 2:00 p.m.')).toBeVisible();
  expect(screen.getByText('Taylor Sample · taylor@example.test')).toBeVisible();
  expect(screen.getByRole('link', { name: 'Confirm sample appointment' })).toHaveAttribute(
    'href',
    '/maple-valley-health/book/confirmation',
  );

  const edit = await EditPage(editRoute('provider'));
  view.rerender(<Booking>{edit}</Booking>);
  fireEvent.change(screen.getByLabelText('Provider'), { target: { value: 'Dr. Morgan' } });
  fireEvent.click(button('Cancel'));
  expect(navigation.replace).toHaveBeenLastCalledWith('/maple-valley-health/book/review', {
    scroll: false,
  });
  view.rerender(
    <Booking>
      <ReviewPage />
    </Booking>,
  );
  expect(screen.getByRole('link', { name: 'Edit provider' })).toHaveFocus();
  expect(screen.getByText('Dr. Rivera')).toBeVisible();

  view.rerender(<Booking>{edit}</Booking>);
  fireEvent.change(screen.getByLabelText('Provider'), { target: { value: 'Dr. Morgan' } });
  fireEvent.click(button('Save changes'));
  view.rerender(
    <Booking>
      <ReviewPage />
    </Booking>,
  );
  expect(screen.getByText('Dr. Morgan')).toBeVisible();

  view.rerender(
    <Booking>
      <ConfirmationPage />
    </Booking>,
  );
  expect(await screen.findByText('Sample appointment confirmed.')).toHaveAttribute(
    'role',
    'status',
  );
});

// @trace flow=clinic.booking category=functionality
it('handles missing bookings, invalid edit routes, and the legacy challenge link', async () => {
  const edit = await EditPage(editRoute('date-and-time'));
  const view = render(<Booking>{edit}</Booking>);
  expect(screen.getByRole('link', { name: 'Start a sample booking' })).toHaveAttribute(
    'href',
    '/maple-valley-health/book',
  );
  view.rerender(
    <Booking>
      <ReviewPage />
    </Booking>,
  );
  expect(screen.getByRole('link', { name: 'Start a sample booking' })).toBeVisible();
  expect(generateStaticParams()).toContainEqual({ section: 'contact-details' });
  expect((await generateMetadata(editRoute('provider'))).title).toContain('Provider');
  await expect(EditPage(editRoute('invalid'))).rejects.toMatchObject({
    digest: 'NEXT_HTTP_ERROR_FALLBACK;404',
  });
  await expect(generateMetadata(editRoute('invalid'))).rejects.toMatchObject({
    digest: 'NEXT_HTTP_ERROR_FALLBACK;404',
  });
  await expect(
    BookingPage({ searchParams: Promise.resolve({ challenge: '1' }) }),
  ).rejects.toMatchObject({ digest: 'NEXT_REDIRECT;replace;/challenges/booking;307;' });
  vi.stubEnv('NEXT_PUBLIC_SHOW_A11Y_TOOLS', 'false');
  view.rerender(
    <Booking>{await BookingPage({ searchParams: Promise.resolve({ challenge: '1' }) })}</Booking>,
  );
  expect(screen.queryByRole('link', { name: 'Try the booking challenge' })).not.toBeInTheDocument();
});

// @trace flow=learning.booking-challenge category=a11y
it('compares broken and accessible validation in the challenge without navigating', () => {
  render(<ChallengePage />);
  fireEvent.click(button('Expand all'));
  fireEvent.click(button('Start in Broken mode'));
  const date = screen.getByLabelText(dateLabel);
  fireEvent.click(button('Continue'));
  expect(screen.getByText('Choose an appointment date before continuing.')).not.toHaveAttribute(
    'role',
  );
  expect(date).not.toHaveAttribute('aria-invalid');

  fireEvent.click(button('Switch to Accessible mode'));
  expect(
    screen.queryByText('Choose an appointment date before continuing.'),
  ).not.toBeInTheDocument();
  fireEvent.click(button('Continue'));
  expect(date).toHaveFocus();
  expect(screen.getByRole('alert')).toHaveTextContent('Choose an appointment date');
  fireEvent.change(date, { target: { value: '2026-12-10' } });
  fireEvent.click(button('Continue'));
  expect(screen.getByText(/A date was entered/)).toBeVisible();
  expect(navigation.push).not.toHaveBeenCalled();

  fireEvent.click(button('Switch to Broken mode'));
  fireEvent.click(button('Collapse all'));
  expect(screen.queryByLabelText(dateLabel)).not.toBeVisible();
});

// @trace flow=learning.booking-challenge category=a11y
it('opens the linked testing section and lets learners independently toggle it', () => {
  window.history.replaceState(null, '', '/challenges/booking#testing');
  try {
    render(<ChallengePage />);
    const testing = button('Manual Testing');
    expect(testing).toHaveAttribute('aria-expanded', 'true');
    fireEvent(window, new HashChangeEvent('hashchange'));
    expect(testing).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(testing);
    expect(testing).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.getByText(/Try booking with a keyboard, zoom, and a screen reader/),
    ).toBeVisible();
    expect(screen.getByText(/Leave the date blank, tab to Continue/)).not.toBeVisible();
    fireEvent.click(testing);
    expect(testing).toHaveAttribute('aria-expanded', 'true');
  } finally {
    window.history.replaceState(null, '', '/');
  }
});
