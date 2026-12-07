import { render } from '@testing-library/react';
import { Analytics } from '@vercel/analytics/next';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppAnalytics } from './app-analytics';

vi.mock('@vercel/analytics/next', () => ({ Analytics: vi.fn(() => null) }));

describe('AppAnalytics', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  // @trace flow=platform.navigation category=functionality
  it('skips the analytics SDK in development', () => {
    vi.stubEnv('NODE_ENV', 'development');

    render(<AppAnalytics />);

    expect(Analytics).not.toHaveBeenCalled();
  });

  // @trace flow=learning.criteria category=functionality
  it('removes search terms while preserving other URL parameters', () => {
    render(<AppAnalytics />);

    const beforeSend = vi.mocked(Analytics).mock.calls[0]?.[0].beforeSend;
    expect(
      beforeSend?.({
        type: 'pageview',
        url: '/criteria-map?q=one&level=AA&q=two#results',
      }),
    ).toEqual({
      type: 'pageview',
      url: `${window.location.origin}/criteria-map?level=AA#results`,
    });

    const event = { type: 'pageview', url: '/criteria-map?level=AA' } as const;
    expect(beforeSend?.(event)).toBe(event);
  });
});
