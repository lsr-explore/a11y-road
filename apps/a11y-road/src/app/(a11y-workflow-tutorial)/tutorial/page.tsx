import { PlaybookCard } from '@/components/tutorial/playbook-card';
import { playbookPhases } from '@/data/accessibility-playbook';
import { tutorialPhases } from '@/data/tutorial-navigation';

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
