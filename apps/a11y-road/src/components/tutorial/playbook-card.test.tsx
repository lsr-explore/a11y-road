import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { PlaybookCard } from './playbook-card';
import { mockPlaybookPhase } from './playbook-card.mock';

const renderCard = () =>
  render(<PlaybookCard number={6} title="Manual Testing" phase={mockPlaybookPhase} />);

describe('PlaybookCard', () => {
  it('labels the card with its numbered phase heading', () => {
    renderCard();
    expect(screen.getByRole('article', { name: '6. Manual Testing' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: '6. Manual Testing' }),
    ).toBeInTheDocument();
  });

  it('shows the goal and acceptance criteria', () => {
    renderCard();
    expect(screen.getByText('Verify that people can complete key tasks.')).toBeVisible();
    const criteria = screen.getByRole('heading', { level: 3, name: 'Acceptance criteria' })
      .nextElementSibling as HTMLElement;
    expect(within(criteria).getAllByRole('listitem')).toHaveLength(2);
  });

  it('collapses workflow and references by default', () => {
    const { container } = renderCard();
    const disclosures = container.querySelectorAll('details');
    expect(disclosures).toHaveLength(2);
    for (const disclosure of disclosures) {
      expect(disclosure).not.toHaveAttribute('open');
    }
    expect(screen.getByText('Workflow', { selector: 'summary' })).toBeInTheDocument();
    expect(screen.getByText('References', { selector: 'summary' })).toBeInTheDocument();
  });

  it('names the phase in the explore link', () => {
    renderCard();
    expect(screen.getByRole('link', { name: /Explore Manual Testing/ })).toHaveAttribute(
      'href',
      '/tutorial/testing',
    );
  });

  it('has no accessibility violations', async () => {
    const { container } = renderCard();
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
