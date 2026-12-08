import Link from 'next/link';
import { ArrivalInstructions } from './arrival-instructions';
import { CheckInGuide } from './check-in-guide';

export default function CheckInPage() {
  return (
    <>
      <CheckInGuide>
        <ArrivalInstructions />
      </CheckInGuide>
      <p>
        Need to schedule a visit?{' '}
        <Link href="/maple-valley-health/book" className="underline">
          Book an appointment
        </Link>
        .
      </p>
    </>
  );
}
