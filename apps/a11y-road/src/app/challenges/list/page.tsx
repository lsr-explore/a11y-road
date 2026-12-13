import { ContrastPractice } from '@/components/challenges/contrast-practice';
import type { Palette } from '@/components/challenges/palette-workbench';
import { ChallengeTemplate, challengeList } from '@/components/challenges/challenge-template';
import { CriterionInfo } from '@/components/challenges/criterion-info';

export const metadata = {
  title: 'Prepare for a clinic visit',
  description:
    'Practice organizing a visit checklist and step-by-step instructions with semantic lists.',
};

const palette: Palette = {
  light: {
    text: '#231942',
    background: '#faf5ff',
    actionText: '#8b5cb5',
    actionBackground: '#f3e8ff',
  },
  dark: {
    text: '#f5ecff',
    background: '#251632',
    actionText: '#dac4ff',
    actionBackground: '#4c1d72',
  },
};

export default function ListChallengePage() {
  return (
    <ChallengeTemplate
      title={metadata.title}
      scenario="I’m preparing for my first clinic visit. I want a quick way to check what to bring and know what to do when I arrive."
      mockup={
        <figure className="max-w-prose space-y-3 rounded-lg border border-gray-400 p-4">
          <figcaption className="font-semibold">Draft visit instructions</figcaption>
          <p>Bring your photo ID, medication list, and insurance card if you have one.</p>
          <p>Check in at reception, confirm your details, then take a seat.</p>
        </figure>
      }
      phases={{
        foundation: {
          description:
            'Identify what people need to understand about the two groups of information.',
          prompt:
            'If you heard these instructions read aloud, how would you tell which items belong together and which actions have a required order?',
          answerLabel: 'Reveal an example patient need',
          answer: (
            <p>
              Patients need to find the packing checklist and hear where it ends. At the clinic,
              they need to know which action comes first and what follows it.
            </p>
          ),
        },
        ideation: {
          description: 'Write an acceptance criterion for the checklist and arrival instructions.',
          prompt:
            'How would you tell whether someone using a screen reader can find the three arrival steps and follow them in order?',
          answerLabel: 'Reveal the list requirements',
          answer: (
            <div>
              Give each group a descriptive heading. Expose both groups as lists of three items and
              keep the visual and programmatic order of the arrival steps aligned (
              <CriterionInfo id="1.3.1" /> and <CriterionInfo id="1.3.2" />
              ).
            </div>
          ),
        },
        design: {
          description: 'Choose markers and headings that communicate what each group is for.',
          prompt: 'Which group needs numbers? Where would you put the condition about insurance?',
          activity: (
            <ContrastPractice palette={palette}>
              Use the editable sample to try a color pair for checklist text on a tinted background.
              Adjust the pair until regular text passes in both Light and Dark.
            </ContrastPractice>
          ),
          answerLabel: 'Reveal the list design',
          answer: (
            <p>
              Use bullets under “What to bring” and numbers under “When you arrive.” Keep “if you
              have one” with “Insurance card.” Allow long items to wrap with their text aligned
              under the first line. Check that checklist text reaches 4.5:1 against its background
              in both themes.
            </p>
          ),
        },
        implementation: {
          description: 'Represent the groups and sequence in HTML.',
          prompt:
            'Sketch the elements you would use for both groups. Where do the individual items go?',
          answerLabel: 'Reveal the semantic lists',
          answer: (
            <>
              <p>
                Use <code>ul</code> for the packing checklist and <code>ol</code> for the sequence.
                Put each item in its own <code>li</code>.
              </p>
              <div className="space-y-3 rounded-lg border border-gray-400 p-4">
                <h4 className="font-semibold">What to bring</h4>
                <ul className={challengeList}>
                  <li>Photo ID</li>
                  <li>Medication list</li>
                  <li>Insurance card, if you have one</li>
                </ul>
                <h4 className="font-semibold">When you arrive</h4>
                <ol className="ml-5 list-decimal space-y-2">
                  <li>Check in at reception.</li>
                  <li>Confirm your details.</li>
                  <li>Take a seat.</li>
                </ol>
              </div>
            </>
          ),
        },
        'automated-testing': {
          description: 'Check the rendered structure and sequence.',
          prompt:
            'What would you assert in a test to catch a change that turns the ordered steps into plain text?',
          answerLabel: 'Reveal the automated checks',
          answer: (
            <p>
              Find the two lists by role and check their three list items. Assert that the arrival
              group uses an ordered list and that its item text appears in the expected sequence.
              Run axe as a complementary check for malformed list structure.
            </p>
          ),
        },
        'manual-testing': {
          description: 'Check that readers can navigate the lists and follow the steps.',
          prompt:
            'Open Implementation and reveal its example. Find both groups with a screen reader’s heading and list navigation. At 200% zoom, check that text stays readable. At 400% from a 1280 CSS pixel viewport, or at 320 CSS pixels wide, check that wrapped text stays with its marker.',
          answerLabel: 'Reveal what to check manually',
          answer: (
            <p>
              Each heading identifies its group, and each list exposes three distinct items in
              reading order. The arrival sequence starts at reception. At a narrow width, wrapped
              text stays with its marker and the instructions fit without horizontal scrolling.
            </p>
          ),
        },
        feedback: {
          description:
            'Use patient feedback to verify the sequence reflects what happens at the clinic.',
          prompt:
            'A patient says they sat down before confirming their details. What would you investigate?',
          answerLabel: 'Reveal a follow-up plan',
          answer: (
            <p>
              Ask which instructions they found and where the sequence became unclear. Confirm the
              actual process with reception, revise the instructions if needed, and ask another
              patient to follow them.
            </p>
          ),
        },
        summary: {
          description: 'Review how list types communicate different relationships.',
          prompt:
            'Name a checklist and a step-by-step sequence in a product you use. Which HTML list would you use for each?',
          answerLabel: 'Reveal the key takeaways',
          answer: (
            <p>
              Use unordered lists for items that can be read in any order and ordered lists when
              sequence matters. Verify that the headings, list items, and order make sense when read
              aloud and at high zoom.
            </p>
          ),
        },
      }}
    />
  );
}
