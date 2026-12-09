import Link from 'next/link';
import { PlaybookCard } from '@/components/tutorial/playbook-card';
import { playbookPhases } from '@/data/accessibility-playbook';
import { learningIconClass, roleIcons } from '@/data/learning-icons';
import { tutorialPhases } from '@/data/tutorial-navigation';

const roles = [
  {
    id: 'product',
    label: 'Product',
    decision: 'Define how a patient should recover from a missing appointment date.',
    artifact:
      'Acceptance condition: a patient who submits without a date can identify the error, correct it, and continue.',
    handoff: 'ux',
  },
  {
    id: 'ux',
    label: 'UX',
    decision: 'Annotate the missing-date error and where focus goes.',
    artifact:
      'Design annotation: show “Choose an appointment date before continuing” beside the field and return focus to the date input.',
    handoff: 'development',
  },
  {
    id: 'development',
    label: 'Development',
    decision: 'Implement validation and make the error available to assistive technology.',
    artifact:
      'Implementation: associate the visible error with the date field, mark the field invalid, and announce the new error through an alert.',
    handoff: 'testing',
  },
  {
    id: 'testing',
    label: 'Testing',
    decision: 'Check error recovery with a keyboard and screen reader.',
    artifact:
      'Sample test record: after submitting without a date, focus returned to Appointment date and the screen reader announced the error. Entering a date cleared the error and allowed the patient to continue.',
    handoff: 'product',
  },
] as const;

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
        <p>
          The playbook follows Book an appointment on the Maple Valley Health demo site. Try
          continuing without an appointment date in Broken and Accessible modes. Use fictional
          details if you continue through the booking.
        </p>
        <nav aria-label="Playbook roles" className="flex flex-wrap gap-x-4">
          {roles.map(({ id, label }) => (
            <Link key={id} href={`#role-${id}`}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="grid gap-x-6 sm:grid-cols-2">
          {roles.map(({ id, label, decision, artifact, handoff }) => {
            const Icon = roleIcons[id];
            return (
              <section key={id} aria-labelledby={`role-${id}`}>
                <h3 id={`role-${id}`} className="flex scroll-mt-32 items-start gap-2">
                  <Icon aria-hidden="true" className={learningIconClass} />
                  {label}
                </h3>
                <p>{decision}</p>
                <p>{artifact}</p>
                <Link href={`#role-${handoff}`}>
                  Handoff to {roles.find((role) => role.id === handoff)?.label}
                </Link>
              </section>
            );
          })}
        </div>
        <p>
          <Link href="/maple-valley-health/book">Try Book an appointment on the demo site</Link>
          {' or '}
          <Link href="/challenges/booking">work through the booking challenge</Link>.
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
