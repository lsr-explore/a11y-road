import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { TeamScenario } from './team-scenario';

// @trace flow=learning.playbook category=a11y
it('labels the opening scene and separates it from the lesson that follows', () => {
  render(
    <>
      <TeamScenario>
        <p>Jordan tests the booking form.</p>
        <a href="https://a11y-road.vercel.app/maple-valley-health/book">Try booking</a>
      </TeamScenario>
      <h2>Manual testing</h2>
    </>,
  );

  const scene = screen.getByRole('region', { name: 'Team scenario' });
  expect(within(scene).getByRole('heading', { level: 2 })).toHaveTextContent('Team scenario');
  expect(within(scene).getByRole('link', { name: 'Try booking' })).toBeVisible();
  expect(scene).not.toContainElement(screen.getByRole('heading', { name: 'Manual testing' }));
});
