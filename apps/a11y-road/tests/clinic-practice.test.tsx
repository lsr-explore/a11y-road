import CheckInVariationsPage from '@/app/(maple-valley-health)/maple-valley-health/check-in/variations/page';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import CheckInMediaVariationsPage from '@/app/(maple-valley-health)/maple-valley-health/check-in/variations/media/page';
import {
  FormPractice,
  VisitNotesPractice,
} from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/form-practice';
import { KeyboardExamples } from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/keyboard-examples';
import { PointerExamples } from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/pointer-examples';
import { SchedulePractice } from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/schedule-practice';
import { A11yModeProvider, useA11yMode } from '@/components/providers/a11y-mode-provider';

const Mode = () => {
  const { toggle } = useA11yMode();
  return <button onClick={toggle}>Toggle accessibility</button>;
};

const practice = (children: React.ReactNode) =>
  render(
    <A11yModeProvider storageKey="clinic-practice">
      <Mode />
      {children}
    </A11yModeProvider>,
  );
const button = (name: string) => screen.getByRole('button', { name, exact: true });
const toggle = () => fireEvent.click(button('Toggle accessibility'));

beforeEach(() => sessionStorage.clear());

// @trace flow=clinic.examples category=a11y
it('reuses the contact email, gives the learner control of review, and dismisses keyboard help', async () => {
  practice(
    <>
      <FormPractice />
      <VisitNotesPractice />
    </>,
  );
  fireEvent.change(screen.getByLabelText('Practice visit type'), {
    target: { value: 'Video visit' },
  });
  expect(screen.getByRole('heading', { name: 'Review practice visit' })).toHaveFocus();
  fireEvent.click(button('Change practice visit type'));
  await waitFor(() => expect(screen.getByLabelText('Practice visit type')).toHaveFocus());

  const notes = screen.getByLabelText('Practice notes');
  act(() => notes.focus());
  expect(screen.getByRole('tooltip')).toBeVisible();
  fireEvent.keyDown(notes, { key: 'Escape' });
  expect(screen.getByRole('tooltip')).toBeVisible();
  toggle();
  fireEvent.keyDown(notes, { key: 'Escape' });
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  act(() => notes.blur());

  fireEvent.change(screen.getByLabelText('Practice visit type'), {
    target: { value: 'In person' },
  });
  expect(screen.queryByRole('heading', { name: 'Review practice visit' })).not.toBeInTheDocument();
  fireEvent.click(button('Review selected visit type'));
  expect(screen.getByText('Visit type: In person')).toBeVisible();

  const name = screen.getByLabelText('Full name');
  expect(name).toHaveAttribute('autocomplete', 'name');
  fireEvent.change(name, { target: { value: 'Jamie Sample' } });
  fireEvent.change(screen.getByLabelText('Email address', { exact: true }), {
    target: { value: 'jamie@example.test' },
  });
  fireEvent.click(button('Review practice email'));
  const confirmation = screen.getByLabelText('Confirmation email address');
  expect(confirmation).toHaveValue('jamie@example.test');
  fireEvent.change(confirmation, { target: { value: 'other@example.test' } });
  fireEvent.click(button('Confirm practice contact'));
  expect(screen.getByRole('heading', { name: 'Practice contact confirmed' })).toHaveFocus();
  fireEvent.click(button('Review practice contact again'));
  await waitFor(() => expect(name).toHaveFocus());
});

// @trace flow=clinic.examples category=a11y
it('confines the accessible character shortcut and focuses the intended appointment slot', () => {
  practice(
    <>
      <input aria-label="Outside input" />
      <KeyboardExamples />
    </>,
  );
  const time = button('Practice time: 10:00 a.m.');
  const outside = screen.getByLabelText('Outside input');
  for (const event of [
    { key: 'x' },
    { key: 'g', repeat: true },
    { key: 'g', altKey: true },
    { key: 'g', ctrlKey: true },
    { key: 'g', metaKey: true },
    { key: 'g', isComposing: true },
  ]) {
    fireEvent.keyDown(document, event);
    expect(time).toHaveAttribute('aria-pressed', 'false');
  }
  fireEvent.keyDown(outside, { key: 'g' });
  expect(time).toHaveAttribute('aria-pressed', 'false');
  fireEvent.keyDown(document, { key: 'G' });
  expect(time).toHaveAttribute('aria-pressed', 'true');
  toggle();
  fireEvent.keyDown(document, { key: 'g' });
  expect(time).toHaveAttribute('aria-pressed', 'true');
  fireEvent.keyDown(time, { key: 'g' });
  expect(time).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(time);
  expect(time).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(button('Focus the 11:00 a.m. slot'));
  const slot = button('Bookmark 11:00 a.m.');
  expect(slot).toHaveFocus();
  fireEvent.click(slot);
  expect(slot).toHaveAttribute('aria-pressed', 'true');
});

// @trace flow=clinic.examples category=a11y
it('supports accessible schedule buttons and mixed input while retaining the drag alternative', () => {
  practice(<SchedulePractice />);
  fireEvent.click(button('Morning'), { detail: 1 });
  fireEvent.click(button('Afternoon'));
  expect(screen.getByText('Practice choice: Morning')).toBeVisible();

  const appointment = screen.getByText('Sample appointment', { exact: true });
  const dataTransfer = {
    types: ['application/x-practice-appointment'],
    setData: vi.fn(),
    getData: vi.fn(() => 'sample'),
  };
  fireEvent.dragStart(appointment, { dataTransfer });
  expect(dataTransfer.setData).toHaveBeenCalledWith('application/x-practice-appointment', 'sample');
  const later = screen.getByRole('group', { name: '11:00 a.m. slot' });
  fireEvent.dragOver(later, { dataTransfer });
  fireEvent.drop(later, { dataTransfer });
  expect(within(later).getByText('Sample appointment', { exact: true })).toBeVisible();

  toggle();
  fireEvent.click(button('Afternoon'));
  expect(screen.getByText('Practice choice: Afternoon')).toBeVisible();
  fireEvent.click(button('Reset input practice'));
  expect(screen.getByText('Practice choice: No time selected')).toBeVisible();
  fireEvent.click(button('Move to 9:00 a.m.'));
  expect(screen.getByText('Sample appointment: 9:00 a.m.')).toBeVisible();
  fireEvent.click(button('Next practice day'));
  expect(screen.getByText('Practice day: Tuesday')).toBeVisible();
});

// @trace flow=clinic.examples category=a11y
it('exposes the captions and an option to move the sample without animation', () => {
  const { container } = practice(
    <>
      <CheckInMediaVariationsPage />
      <CheckInVariationsPage />
    </>,
  );
  expect(container.querySelector('#prerecorded-captions track')).toBeNull();
  toggle();
  expect(
    container.querySelector('#prerecorded-captions track[kind="captions"]'),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByLabelText('Move card without animation'));
  fireEvent.click(button('Move card'));
  expect(screen.getByText('Card position: right')).toHaveClass('transition-none');
  const live = screen.getByRole('region', { name: /Simulated live captions/ });
  fireEvent.click(within(live).getByRole('button', { name: 'Update 2' }));
  expect(within(live).getByText('Waiting area →')).toBeVisible();
});

// @trace flow=clinic.examples category=functionality
it('reserves and clears the practice slot independently of the booking', () => {
  practice(<PointerExamples />);
  const selection = within(screen.getByRole('region', { name: 'Select a practice time' }));
  fireEvent.click(selection.getByRole('button', { name: 'Select 9:00 a.m.' }));
  expect(selection.getByRole('status')).toHaveTextContent('Practice time selected: 9:00 a.m.');
  fireEvent.click(selection.getByRole('button', { name: 'Reset practice selection' }));
  expect(selection.getByRole('status')).toHaveTextContent('No practice time selected.');
  for (const next of screen.getAllByRole('button', { name: 'Later time' })) fireEvent.click(next);
  for (const previous of screen.getAllByRole('button', { name: 'Earlier time' }))
    fireEvent.click(previous);
});

const dispatchPointer = (
  target: Element,
  type: string,
  {
    pointerId = 1,
    isPrimary = true,
    ...init
  }: MouseEventInit & {
    pointerId?: number;
    isPrimary?: boolean;
    pointerType?: string;
  } = {},
) =>
  fireEvent(
    target,
    Object.assign(new MouseEvent(type, { bubbles: true, ...init }), {
      pointerId,
      isPrimary,
      pointerType: init.pointerType ?? 'mouse',
    }),
  );

// @trace flow=clinic.examples category=a11y
it('advances only for a primary left swipe with sufficient distance and no vertical drift', () => {
  practice(<SchedulePractice />);
  const day = within(screen.getByRole('region', { name: 'Browse calendar days' })).getByRole(
    'status',
  );
  const surface = day.parentElement!;
  Object.defineProperty(surface, 'setPointerCapture', { value: vi.fn() });

  dispatchPointer(surface, 'pointerdown', { isPrimary: false, clientX: 100 });
  dispatchPointer(surface, 'pointerdown', { button: 2, clientX: 100 });
  dispatchPointer(surface, 'pointerup', { clientX: 10 });
  expect(day).toHaveTextContent('Monday');

  dispatchPointer(surface, 'pointerdown', { clientX: 100 });
  dispatchPointer(surface, 'pointermove', { pointerId: 2, clientY: 30 });
  dispatchPointer(surface, 'pointermove', { clientY: 5 });
  dispatchPointer(surface, 'pointerup', { clientX: 30 });
  expect(day).toHaveTextContent('Tuesday');

  dispatchPointer(surface, 'pointerdown', { clientX: 100 });
  dispatchPointer(surface, 'pointermove', { clientY: 30 });
  dispatchPointer(surface, 'pointerup', { clientX: 30 });
  dispatchPointer(surface, 'pointerdown', { clientX: 100 });
  dispatchPointer(surface, 'pointerup', { clientX: 75 });
  dispatchPointer(surface, 'pointerdown', { clientX: 100 });
  dispatchPointer(surface, 'pointerup', { clientX: 30, clientY: 30 });
  dispatchPointer(surface, 'pointerdown', { clientX: 100 });
  dispatchPointer(surface, 'lostpointercapture');
  dispatchPointer(surface, 'pointerup', { clientX: 30 });
  expect(day).toHaveTextContent('Tuesday');

  const later = screen.getByRole('group', { name: '11:00 a.m. slot' });
  const unrelated = { types: ['text/plain'], getData: () => '' };
  fireEvent.dragOver(later, { dataTransfer: unrelated });
  fireEvent.drop(later, { dataTransfer: unrelated });
  expect(within(later).queryByText('Sample appointment', { exact: true })).not.toBeInTheDocument();
});

// @trace flow=clinic.examples category=a11y
it('compares pointer-down selection with the accessible click behavior', () => {
  practice(<PointerExamples />);
  const selection = within(screen.getByRole('region', { name: 'Select a practice time' }));
  const select = selection.getByRole('button', { name: 'Select 9:00 a.m.' });
  const status = selection.getByRole('status');

  dispatchPointer(select, 'pointerdown', { isPrimary: false });
  dispatchPointer(select, 'pointerdown', { button: 2 });
  fireEvent.click(select, { detail: 1 });
  expect(status).toHaveTextContent('No practice time selected.');
  dispatchPointer(select, 'pointerdown');
  expect(status).toHaveTextContent('Practice time selected: 9:00 a.m.');

  fireEvent.click(button('Reset practice selection'));
  toggle();
  dispatchPointer(select, 'pointerdown');
  expect(status).toHaveTextContent('No practice time selected.');
  fireEvent.click(select, { detail: 1 });
  expect(status).toHaveTextContent('Practice time selected: 9:00 a.m.');
});

// @trace flow=clinic.examples category=a11y
it('opens hover help for a mouse and ignores touch hover', () => {
  practice(<VisitNotesPractice />);
  toggle();
  const notes = screen.getByLabelText('Practice notes');
  const target = notes.closest('label')!.parentElement!;
  dispatchPointer(target, 'pointerover', { pointerType: 'touch' });
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  dispatchPointer(target, 'pointerout', { pointerType: 'touch' });
  dispatchPointer(target, 'pointerover');
  expect(screen.getByRole('tooltip')).toBeVisible();
  fireEvent.keyDown(notes, { key: 'Tab' });
  expect(screen.getByRole('tooltip')).toBeVisible();
  dispatchPointer(target, 'pointerout');
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
});
