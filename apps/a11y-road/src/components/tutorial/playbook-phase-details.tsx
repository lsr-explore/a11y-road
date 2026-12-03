import { playbookPhases } from '@/data/accessibility-playbook';

export const PlaybookPhaseDetails = ({ phaseId }: { phaseId: string }) => {
  const phase = playbookPhases.find(({ id }) => id === phaseId);
  if (!phase) return null;

  return (
    <details>
      <summary className="cursor-pointer font-semibold">Phase checklist and references</summary>
      <h2>Acceptance criteria</h2>
      <ul>
        {phase.criteria.map((criterion, index) => (
          <li key={index}>{criterion}</li>
        ))}
      </ul>
      <h2>Workflow</h2>
      <ol>
        {phase.workflow.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
      <h2>References</h2>
      <ul>
        {phase.references.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </details>
  );
};
