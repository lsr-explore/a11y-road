import { BookingForm } from '@/app/(maple-valley-health)/book/(flow)/booking-form';
import { BookingStateProvider } from '@/app/(maple-valley-health)/book/(flow)/booking-state';
import { A11yModeProvider } from '@/components/providers/a11y-mode-provider';
import { BookingChallenge } from './booking-challenge';

export const metadata = { title: 'Booking Challenge' };

export default function BookingChallengePage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-2xl flex-1 space-y-4 px-5 py-12"
    >
      <h1 className="text-3xl font-bold">Booking challenge</h1>
      <A11yModeProvider storageKey="a11y-road-booking-challenge-mode">
        <BookingStateProvider>
          <BookingChallenge>
            <BookingForm step="visit" challenge />
          </BookingChallenge>
        </BookingStateProvider>
      </A11yModeProvider>
    </main>
  );
}
