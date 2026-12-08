import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { ErrorBoundary } from './error-boundary';

const error = new Error('Render failed');
const FailedChild = () => {
  throw error;
};

it('renders healthy children', () => {
  render(
    <ErrorBoundary>
      <p>Ready</p>
    </ErrorBoundary>,
  );
  expect(screen.getByText('Ready')).toBeTruthy();
});

it.each([
  { fallback: undefined, message: 'Something went wrong rendering this section.' },
  { fallback: <p role="alert">Try again</p>, message: 'Try again' },
])('reports rendering failures and shows "$message"', ({ fallback, message }) => {
  const logger = vi.spyOn(console, 'error').mockImplementation(() => {});
  try {
    render(
      <ErrorBoundary fallback={fallback}>
        <FailedChild />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert').textContent).toBe(message);
    expect(logger).toHaveBeenCalledWith(
      'ErrorBoundary caught:',
      error,
      expect.objectContaining({
        componentStack: expect.stringContaining('FailedChild'),
      }),
    );
  } finally {
    logger.mockRestore();
  }
});
