'use client';

import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next';

const redactSearchQuery = (event: BeforeSendEvent): BeforeSendEvent => {
  const url = new URL(event.url, window.location.origin);
  if (!url.searchParams.has('q')) return event;

  url.searchParams.delete('q');
  return { ...event, url: url.href };
};

export const AppAnalytics = () => {
  if (process.env.NODE_ENV === 'development') return null;

  return <Analytics beforeSend={redactSearchQuery} />;
};
