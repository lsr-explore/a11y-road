import { useRef, type ReactNode } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TutorialPageContents } from './tutorial-page-contents';

const Page = ({ children }: { children: ReactNode }) => {
  const articleRef = useRef<HTMLElement>(null);

  return (
    <>
      <TutorialPageContents articleRef={articleRef} />
      <article ref={articleRef}>{children}</article>
    </>
  );
};

const linksTo = (label: string, href: string) =>
  screen.getAllByText(label, { selector: 'a' }).some((link) => link.getAttribute('href') === href);

// @trace flow=learning.playbook category=functionality
describe('TutorialPageContents', () => {
  it('links to headings in order and preserves existing anchors', () => {
    render(
      <Page>
        <h1>Lesson</h1>
        <h2 id="existing">Start here</h2>
        <h3>The next step</h3>
        <h3>The next step</h3>
        <h3>?!</h3>
        <h3> </h3>
        <details>
          <summary>Checklist</summary>
          <h2>Checklist items</h2>
        </details>
      </Page>,
    );

    expect(linksTo('Start here', '#existing')).toBe(true);
    expect(linksTo('The next step', '#the-next-step')).toBe(true);
    expect(linksTo('The next step', '#the-next-step-2')).toBe(true);
    expect(linksTo('?!', '#section')).toBe(true);
    expect(screen.queryByText('Checklist items', { selector: 'a' })).toBeNull();
    expect(screen.getByRole('heading', { name: 'Start here' })).toHaveAttribute('tabindex', '-1');
  });

  it('refreshes the contents when a new lesson replaces the article', async () => {
    const { rerender } = render(
      <Page>
        <h2 key="first">First lesson</h2>
      </Page>,
    );
    expect(linksTo('First lesson', '#first-lesson')).toBe(true);

    rerender(
      <Page>
        <h2 key="second">Second lesson</h2>
      </Page>,
    );
    await waitFor(() => expect(linksTo('Second lesson', '#second-lesson')).toBe(true));
    expect(screen.queryByText('First lesson', { selector: 'a' })).toBeNull();

    rerender(
      <Page>
        <h1>Search</h1>
      </Page>,
    );
    await waitFor(() =>
      expect(screen.queryByRole('navigation', { name: 'On this page' })).toBeNull(),
    );
  });

  it('scrolls to a heading when opened using its fragment URL', () => {
    const scrollIntoView = vi.fn();
    const originalScroll = HTMLElement.prototype.scrollIntoView;
    HTMLElement.prototype.scrollIntoView = scrollIntoView;
    window.history.replaceState(null, '', '#jump-here');

    try {
      render(
        <Page>
          <h2>Jump here</h2>
        </Page>,
      );
      expect(scrollIntoView).toHaveBeenCalledOnce();
    } finally {
      window.history.replaceState(null, '', window.location.pathname);
      HTMLElement.prototype.scrollIntoView = originalScroll;
    }
  });
});
