import Link from 'next/link';
import { PlaybookCard } from '@/components/tutorial/playbook-card';
import { playbookPhases } from '@/data/accessibility-playbook';
import { learningIconClass, roleIcons } from '@/data/learning-icons';
import { tutorialPhases } from '@/data/tutorial-navigation';

const roles = [
  {
    id: 'product',
    label: 'Product',
    collaboration:
      'Product, UX, and testing agree on what successful recovery looks like for a patient who misses the appointment date.',
    artifact:
      'Acceptance condition: a patient who submits without a date can identify the error, correct it, and continue.',
  },
  {
    id: 'ux',
    label: 'UX',
    collaboration:
      'UX and development walk through the error state together. Testing helps identify what a keyboard or screen reader user needs to discover.',
    artifact:
      'Design annotation: show “Choose an appointment date before continuing” beside the field and return focus to the date input.',
  },
  {
    id: 'development',
    label: 'Development',
    collaboration:
      'Development pairs with UX and testing to try the recovery flow in the browser and refine how the error is presented.',
    artifact:
      'Implementation: associate the visible error with the date field, mark the field invalid, and announce the new error through an alert.',
  },
  {
    id: 'testing',
    label: 'Testing',
    collaboration:
      'Testing, development, and product review the keyboard and screen reader results together and use what they find to agree on any changes and what to retest.',
    artifact:
      'Sample test record: after submitting without a date, focus returned to Appointment date and the screen reader announced the error. Entering a date cleared the error and allowed the patient to continue.',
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

      <h2>How the Playbook is organized</h2>
      <p>
        Start with Foundation. It covers disability and assistive technology, how to read WCAG, and
        the business and legal context. Use the hands-on exercises and knowledge checks to practice
        what you learn. Browse the <Link href="/playbook/resources">Accessibility Resources</Link>{' '}
        for references and further reading.
      </p>
      <p>
        The next six phases follow the work from user research and design through implementation,
        automated testing, manual testing, and feedback and monitoring. Each phase has a main
        lesson, a Maple Valley Health booking example, and a checklist with acceptance criteria, a
        suggested workflow, and references. Read in order or jump to the phase you are working on.
      </p>

      <h2>How to use AI</h2>
      <p>
        Always ground AI-assisted accessibility work in reliable sources. Give the tool the relevant
        project context and point it to <a href="https://www.w3.org/TR/WCAG22/">W3C WCAG 2.2</a> for
        Level A and AA success criteria and{' '}
        <a href="https://www.w3.org/TR/wai-aria/">W3C WAI-ARIA</a> for roles, states, and properties
        when they apply. Ask for links to the specific criteria or guidance behind each
        recommendation, and verify those citations yourself.
      </p>
      <p>
        Each phase after Foundation includes an example prompt and a way to check the result. Use AI
        to draft or review work, then validate the output against the cited sources and check the
        actual experience with the relevant research or testing methods.
      </p>

      <section aria-labelledby="roles">
        <h2 id="roles" className="scroll-mt-32">
          How roles work together
        </h2>
        <p>
          The team shares one goal. A patient who misses the appointment date can find the error,
          fix it, and continue. Product, UX, development, and testing refine the same flow together.
          Their acceptance criteria, design annotations, implementation, and test findings help the
          team decide what to improve next.
        </p>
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
          {roles.map(({ id, label, collaboration, artifact }) => {
            const Icon = roleIcons[id];
            return (
              <section key={id} aria-labelledby={`role-${id}`}>
                <h3 id={`role-${id}`} className="flex scroll-mt-32 items-start gap-2">
                  <Icon aria-hidden="true" className={learningIconClass} />
                  {label}
                </h3>
                <p>{collaboration}</p>
                <p>{artifact}</p>
              </section>
            );
          })}
        </div>
        <p>
          <Link href="/maple-valley-health/book">Try Book an appointment on the demo site</Link>
          {' or '}
          <Link href="/challenges/booking">work through the booking challenge</Link>.
        </p>
        <p>
          For more practice, try the{' '}
          <Link href="/challenges/list">booking review list challenge</Link>, the{' '}
          <Link href="/challenges/chart">chart challenge</Link>, or the{' '}
          <Link href="/challenges/team">Our Team challenge</Link>.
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
