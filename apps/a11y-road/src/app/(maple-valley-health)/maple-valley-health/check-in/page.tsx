import Link from 'next/link';

export default function CheckInPage() {
  return (
    <section aria-labelledby="arrival-heading" className="space-y-3">
      <h2 id="arrival-heading" className="text-2xl font-semibold">
        When you arrive
      </h2>
      <p>
        Arrive 15 minutes before your appointment and check in at the front desk. After you check
        in, take a seat in the waiting area.
      </p>
      <h2 className="text-xl font-semibold">What to bring</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>A photo ID and your insurance card, if you have one.</li>
        <li>A list of the medicines and supplements you take.</li>
        <li>Any forms the clinic asked you to fill out.</li>
      </ul>
      <p>
        Need to schedule a visit?{' '}
        <Link href="/maple-valley-health/book" className="underline">
          Book an appointment
        </Link>
        .
      </p>
    </section>
  );
}
