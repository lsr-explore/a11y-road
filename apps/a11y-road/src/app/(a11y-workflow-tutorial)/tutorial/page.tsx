import Link from 'next/link';
import { PlaybookCard } from '@/components/tutorial/playbook-card';
import { playbookPhases } from '@/data/accessibility-playbook';
import { tutorialPhases } from '@/data/tutorial-navigation';

const roles = [
  {
    id: 'product',
    label: 'Product',
    decision: 'Define how a patient will find a provider in Meet the Team.',
    artifact:
      'Acceptance condition: a patient using heading navigation can locate any provider by name and confirm their specialty on the card.',
    handoff: 'ux',
  },
  {
    id: 'ux',
    label: 'UX',
    decision: 'Show what the provider portrait contributes in the context of its card.',
    artifact:
      'Design annotation: use the provider name as the card heading. Treat the portrait as decorative when the adjacent name and specialty convey the same information.',
    handoff: 'development',
  },
  {
    id: 'development',
    label: 'Development',
    decision: 'Implement the headings and image treatment from the design annotation.',
    artifact:
      'Implementation: use a native heading for each provider name and set the redundant portrait’s alt attribute to an empty string.',
    handoff: 'testing',
  },
  {
    id: 'testing',
    label: 'Testing',
    decision: 'Verify the provider can be located without relying on the portrait.',
    artifact:
      'Sample test record: expected the headings list to include the provider name and reading the card to announce it once. Observed the name in the headings list and heard it once on the card.',
    handoff: 'product',
  },
];

export const metadata = {
  title: 'Accessibility Playbook',
  description:
    'Build accessibility into each phase of product development, from foundations through monitoring.',
};

const TutorialIndexPage = () => {
  return (
    <div>
      <h1>Accessibility Playbook</h1>
      <p className="lead">
        Use this playbook to build accessibility into each phase of product development. The
        playbook uses <strong>WCAG 2.2 Level AA</strong> as its design and testing target. Pair
        automated checks with manual testing and research with people with disabilities.
      </p>

      <section aria-labelledby="roles">
        <h2 id="roles" className="scroll-mt-32">
          How roles work together
        </h2>
        <p>Follow the Meet the Team redesign from a patient need to a test result.</p>
        <nav aria-label="Playbook roles" className="flex flex-wrap gap-x-4">
          {roles.map(({ id, label }) => (
            <Link key={id} href={`#role-${id}`}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="grid gap-x-6 sm:grid-cols-2">
          {roles.map(({ id, label, decision, artifact, handoff }) => (
            <section key={id} aria-labelledby={`role-${id}`}>
              <h3 id={`role-${id}`} className="scroll-mt-32">
                {label}
              </h3>
              <p>{decision}</p>
              <p>{artifact}</p>
              <Link href={`#role-${handoff}`}>
                Handoff to {roles.find((role) => role.id === handoff)?.label}
              </Link>
            </section>
          ))}
        </div>
        <p>
          <Link href="/maple-valley-health/team?example=landing-provider-directory#team">
            Inspect the provider directory
          </Link>
        </p>
      </section>
      <h2>Delivery phases</h2>
      <div className="not-prose mt-8 grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] items-start gap-6">
        {tutorialPhases.map((tutorialPhase) => {
          const playbookPhase = playbookPhases.find((phase) => phase.id === tutorialPhase.id);
          if (!playbookPhase) return null;
          return (
            <PlaybookCard
              key={tutorialPhase.id}
              number={tutorialPhase.number}
              title={tutorialPhase.title}
              phase={playbookPhase}
            />
          );
        })}
      </div>
    </div>
  );
};
export default TutorialIndexPage;
