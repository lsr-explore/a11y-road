import { BookingStateProvider } from './booking-state';

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-2xl space-y-4">
      <p>Try a fictional booking using the sample contact details below.</p>
      <BookingStateProvider>{children}</BookingStateProvider>
    </div>
  );
}
