'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

export default function BookingConfirmationPage() {
  const [message, setMessage] = useState('');
  const { isAccessible } = useA11yMode();
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMessage('Sample appointment confirmed.'));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Booking confirmation</h2>
      <p role={isAccessible ? 'status' : undefined} data-a11y-name="Booking status">
        {message}
      </p>
      <p>This completes the Maple Valley Health booking exercise.</p>
      <Link href="/maple-valley-health/book" className="text-teal-800 dark:text-teal-200 underline">
        Try another booking
      </Link>
    </section>
  );
}
