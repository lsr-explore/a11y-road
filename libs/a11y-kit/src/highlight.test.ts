import { afterEach, expect, it, vi } from 'vitest';
import { highlightElement, highlightElementByRef } from './index';

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

const targets = [
  ['selector', (element: HTMLElement) => highlightElement('#' + element.id), 3000],
  ['ref', (element: HTMLElement) => highlightElementByRef({ current: element }, 100), 100],
] as const;

// @trace flow=clinic.examples category=functionality
it.each(targets)(
  'scrolls to and temporarily highlights a target by %s',
  (_, highlight, duration) => {
    vi.useFakeTimers();
    const element = document.createElement('div');
    const scrollIntoView = vi.fn();
    element.id = 'highlight-target';
    element.scrollIntoView = scrollIntoView;
    document.body.append(element);

    highlight(element);

    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'center' });
    expect(element).toHaveClass('a11y-highlight-pulse');
    expect(element.style.outline).toContain('3px solid');
    vi.advanceTimersByTime(duration - 1);
    expect(element).toHaveClass('a11y-highlight-pulse');
    vi.advanceTimersByTime(1);
    expect(element).not.toHaveClass('a11y-highlight-pulse');
    expect(element.style.outline).toBe('');
    expect(element.style.outlineOffset).toBe('');
  },
);

// @trace flow=clinic.examples category=functionality
it('does nothing when the selector or ref has no target', () => {
  vi.useFakeTimers();
  highlightElement('#missing');
  highlightElementByRef({ current: null });
  expect(vi.getTimerCount()).toBe(0);
});
