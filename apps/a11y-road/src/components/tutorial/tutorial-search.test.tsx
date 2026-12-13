import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { TutorialSearch } from './tutorial-search';

const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

// @trace flow=learning.playbook category=functionality
describe('TutorialSearch', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders search input and button', () => {
    render(<TutorialSearch />);

    expect(screen.getByLabelText('Search Playbook')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
  });

  it('renders a search landmark', () => {
    render(<TutorialSearch />);

    expect(screen.getByRole('search', { name: 'Playbook search' })).toBeInTheDocument();
  });

  it('navigates to search page on submit', () => {
    render(<TutorialSearch />);

    const input = screen.getByLabelText('Search Playbook');
    fireEvent.change(input, { target: { value: 'aria labels' } });
    fireEvent.submit(screen.getByRole('search'));

    expect(mockPush).toHaveBeenCalledWith('/playbook/search?q=aria%20labels');
  });

  it('does not navigate with empty query', () => {
    render(<TutorialSearch />);

    fireEvent.submit(screen.getByRole('search'));

    expect(mockPush).not.toHaveBeenCalled();
  });

  it('trims whitespace from query', () => {
    render(<TutorialSearch />);

    const input = screen.getByLabelText('Search Playbook');
    fireEvent.change(input, { target: { value: '  keyboard  ' } });
    fireEvent.submit(screen.getByRole('search'));

    expect(mockPush).toHaveBeenCalledWith('/playbook/search?q=keyboard');
  });

  // @trace category=a11y

  it('has no accessibility violations', async () => {
    const { container } = render(<TutorialSearch />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
