import { playbookPhases } from '@/data/accessibility-playbook';

export const PlaybookPhaseDetails = ({ phaseId }: { phaseId: string }) => {
  const phase = playbookPhases.find(({ id }) => id === phaseId);
  if (!phase) return null;

  return (
    <section aria-labelledby={`${phase.id}-checklist`}>
      <h2 id={`${phase.id}-checklist`}>Phase checklist and references</h2>
      <p>
        Use these criteria to check the work for this phase and the workflow to plan how to do it.
      </p>
      <h3>Acceptance criteria</h3>
      <ul>
        {phase.criteria.map((criterion, index) => (
          <li key={index}>{criterion}</li>
        ))}
      </ul>
      <h3>Workflow</h3>
      <ol>
        {phase.workflow.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
      <h3>References</h3>
      <ul>
        {phase.references.map(({ href, label, description }) => (
          <li key={href}>
            <a href={href}>{label}</a> — {description}
          </li>
        ))}
      </ul>
    </section>
  );
};
