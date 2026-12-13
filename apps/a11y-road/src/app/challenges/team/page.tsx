import Link from 'next/link';
import { ChallengeTemplate, challengeLink } from '@/components/challenges/challenge-template';
import { ContrastPractice } from '@/components/challenges/contrast-practice';
import { CriterionInfo } from '@/components/challenges/criterion-info';
import type { Palette } from '@/components/challenges/palette-workbench';
import { TeamCard } from '@/components/team/team-card';
import { initialTeamMembers } from '@/data/team-members';

export const metadata = {
  title: 'Find a care team member',
  description: 'Practice designing and testing a provider directory with navigable team cards.',
};

const palette: Palette = {
  light: {
    text: '#321d13',
    background: '#fff8ed',
    actionText: '#a66035',
    actionBackground: '#ffedd5',
  },
  dark: {
    text: '#ffead5',
    background: '#2c1d16',
    actionText: '#ffd0a3',
    actionBackground: '#713b22',
  },
};

const featuredTeam = initialTeamMembers.slice(0, 3);

export default function TeamChallengePage() {
  return (
    <ChallengeTemplate
      title={metadata.title}
      scenario="I’m looking for someone who provides pediatric care. Before booking, I want to find the right team member and verify where they see patients."
      mockup={
        <figure aria-labelledby="team-mockup-caption" className="space-y-2">
          <figcaption id="team-mockup-caption">
            Screen mockup of the Maple Valley Health team directory
          </figcaption>
          <div className="space-y-4 rounded-lg border border-gray-400 bg-gray-50 p-4 dark:bg-gray-900">
            <p className="text-xl font-bold">Meet the Team</p>
            <ul className="grid gap-3 md:grid-cols-3">
              {featuredTeam.map((member) => (
                <li key={member.id} className="flex min-w-0 [&>div]:w-full">
                  <TeamCard {...member} />
                </li>
              ))}
            </ul>
          </div>
        </figure>
      }
      phases={{
        foundation: {
          description: 'Consider how patients compare providers by specialty and location.',
          prompt:
            'Find the pediatric provider in the mockup. How would someone locate the same information without using the photos?',
          answerLabel: 'Reveal an example patient need',
          answer: (
            <p>
              Patients need each provider’s name, specialty, and location in text. Sarah Larson, NP,
              specializes in pediatrics and sees patients at Maple Valley Pediatric Center.
            </p>
          ),
        },
        ideation: {
          description: 'Write an acceptance criterion for navigating and comparing cards.',
          prompt:
            'How would you verify that a screen reader user can find a provider by name and read their specialty and location?',
          answerLabel: 'Reveal the directory requirements',
          answer: (
            <div>
              Expose the cards as a group, use each provider’s name as their card heading, and
              present specialty and location in a consistent order. Keep the reading order aligned
              with the visual order (<CriterionInfo id="1.3.1" /> and <CriterionInfo id="2.4.6" />
              ).
            </div>
          ),
        },
        design: {
          description: 'Design cards that are easy to scan and compare.',
          prompt:
            'Which details would you place first? How should a long specialty or location behave when the cards stack?',
          activity: (
            <ContrastPractice palette={palette}>
              Try a color pair for the provider’s role on the card. Adjust it until regular text
              passes in Light and Dark.
            </ContrastPractice>
          ),
          answerLabel: 'Reveal the card design',
          answer: (
            <p>
              Use the provider’s name as the card heading and put role, specialty, and location near
              it. Allow text to wrap and cards to stack when space is narrow. Keep the role readable
              in both themes and express it in text.
            </p>
          ),
        },
        implementation: {
          description: 'Represent the directory with a list and headings.',
          prompt:
            'Which HTML elements would identify the collection and let a screen reader jump directly to a provider?',
          answerLabel: 'Reveal the directory structure',
          answer: (
            <p>
              Use a <code>ul</code> with one <code>li</code> per provider. Give each card a heading
              using the provider’s name and keep profile details as text. If a portrait repeats
              information already conveyed by the adjacent name and has no separate purpose, use
              empty alt text to avoid repeating the name.
            </p>
          ),
        },
        'automated-testing': {
          description: 'Verify that the directory exposes its intended structure.',
          prompt:
            'Which assertions would catch a change that removes provider headings or puts a specialty on the wrong card?',
          answerLabel: 'Reveal the automated checks',
          answer: (
            <p>
              Check the provider headings and scope specialty and location assertions to their
              cards. Run axe on the rendered directory, then verify that reading and heading
              navigation work with a screen reader.
            </p>
          ),
        },
        'manual-testing': {
          description: 'Find the pediatric provider by heading and check that the cards reflow.',
          prompt:
            'Use a screen reader to find the pediatric provider’s name and location. Check text at 200% zoom and reflow at 400% from a 1280 CSS pixel viewport, or at 320 CSS pixels wide.',
          answerLabel: 'Reveal what to check manually',
          answer: (
            <p>
              Verify that provider headings appear in the same order as the cards, all details stay
              readable, and stacked cards can be read without page-level horizontal scrolling.
            </p>
          ),
        },
        feedback: {
          description: 'Investigate reports of confusing or missing provider details.',
          prompt:
            'A patient says they could find a provider but could not tell where that person works. What would you check?',
          answerLabel: 'Reveal a follow-up plan',
          answer: (
            <p>
              Check whether the location is missing, clipped, or associated with the wrong card.
              Reproduce the issue using the patient’s access method and verify the fix with the same
              task.
            </p>
          ),
        },
        summary: {
          description: 'Review how semantic structure helps patients compare providers.',
          prompt:
            'What could you reuse from this directory when building another collection of cards?',
          answerLabel: 'Reveal the key takeaways',
          answer: (
            <p>
              Give the collection a clear structure, give each card a descriptive heading, and keep
              key details readable at narrow widths. Compare the mockup with the{' '}
              <Link className={challengeLink} href="/maple-valley-health/team">
                Our Team demo
              </Link>
              .
            </p>
          ),
        },
      }}
    />
  );
}
