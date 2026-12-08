import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { PlaybookCard } from './playbook-card';
import { mockPlaybookPhase } from './playbook-card.mock';

const renderCard = () =>
  render(<PlaybookCard number={6} title="Manual Testing" phase={mockPlaybookPhase} />);

// @trace flow=learning.playbook category=functionality
describe('PlaybookCard', () => {
  it('labels the card with its numbered phase heading', () => {
    renderCard();
    expect(screen.getByRole('article', { name: '6. Manual Testing' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: '6. Manual Testing' }),
    ).toBeInTheDocument();
  });

  it('shows the goal and first action, with the full checklist on the phase page', () => {
    renderCard();
    expect(screen.getByText('Verify that people can complete key tasks.')).toBeVisible();
    expect(screen.getByText('Tab through the page.')).toBeVisible();
    expect(screen.queryByText('Check WAVE Structure/Order.')).not.toBeInTheDocument();
    expect(screen.queryByText('Every control is reachable by keyboard.')).not.toBeInTheDocument();
  });

  it('names the phase in the explore link', () => {
    renderCard();
    const link = screen.getByRole('link', { name: /Explore Manual Testing/ });
    expect(link).toHaveAttribute('href', '/tutorial/testing');
    expect(link).not.toHaveAttribute('target');
  });

  // @trace category=a11y

  it('has no accessibility violations', async () => {
    const { container } = renderCard();
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
