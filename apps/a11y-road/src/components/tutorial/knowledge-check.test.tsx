import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { KnowledgeCheck } from './knowledge-check';

const question = {
  question: 'What helps people recover from a form error?',
  choices: ['A specific error message', 'A different page title'],
  correctChoice: 0,
  explanation: 'The message explains what to fix.',
};

// @trace flow=learning.playbook category=functionality
describe('KnowledgeCheck', () => {
  it('requires an answer and updates feedback when the learner retries', () => {
    render(<KnowledgeCheck {...question} />);
    const button = screen.getByRole('button', { name: 'Check answer' });
    const status = screen.getByRole('status');

    fireEvent.click(button);
    expect(status).toBeEmptyDOMElement();

    fireEvent.click(screen.getByRole('radio', { name: question.choices[1] }));
    fireEvent.click(button);
    expect(status).toHaveTextContent('Try again.');

    fireEvent.click(screen.getByRole('radio', { name: question.choices[0] }));
    expect(status).toBeEmptyDOMElement();
    fireEvent.click(button);
    expect(status).toHaveTextContent('Correct. The message explains what to fix.');
  });

  it('keeps questions independent', () => {
    render(
      <>
        <KnowledgeCheck {...question} />
        <KnowledgeCheck {...question} question="What should this form show?" />
      </>,
    );

    const first = within(screen.getByRole('group', { name: question.question }));
    const second = within(screen.getByRole('group', { name: 'What should this form show?' }));
    fireEvent.click(first.getByRole('radio', { name: question.choices[0] }));
    fireEvent.click(second.getByRole('radio', { name: question.choices[0] }));
    expect(first.getByRole('radio', { name: question.choices[0] })).toBeChecked();
  });

  // @trace category=a11y
  it('has no axe violations', async () => {
    const { container } = render(<KnowledgeCheck {...question} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
