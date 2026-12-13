import { ContrastPractice } from '@/components/challenges/contrast-practice';
import type { Palette } from '@/components/challenges/palette-workbench';
import { ChallengeTemplate } from '@/components/challenges/challenge-template';
import { CriterionInfo } from '@/components/challenges/criterion-info';

export const metadata = {
  title: 'Compare clinic wait times',
  description:
    'Practice presenting the same data in a bar chart, a text summary, and an accessible table.',
};

const waitTimes = [
  { month: 'April', minutes: 24 },
  { month: 'May', minutes: 18 },
  { month: 'June', minutes: 12 },
];

const takeaway =
  'Average wait time fell each month, from 24 minutes in April to 12 minutes in June.';

const palette: Palette = {
  light: {
    text: '#10243a',
    background: '#f0f9ff',
    actionText: '#3275aa',
    actionBackground: '#e0f2fe',
  },
  dark: {
    text: '#e0f2fe',
    background: '#0c2038',
    actionText: '#6a97bd',
    actionBackground: '#183957',
  },
};

const WaitTimeBars = () => (
  <div aria-hidden="true" className="space-y-3">
    {waitTimes.map(({ month, minutes }) => (
      <div key={month}>
        <p>
          {month} · {minutes} minutes
        </p>
        <div
          className="h-3 bg-teal-700 dark:bg-teal-300"
          style={{ width: `${(minutes / 30) * 100}%` }}
        />
      </div>
    ))}
  </div>
);

export default function ChartChallengePage() {
  return (
    <ChallengeTemplate
      title={metadata.title}
      scenario="I manage a fictional clinic. I want to see whether average wait times are improving and look up the exact number for any month."
      mockup={
        <figure aria-labelledby="chart-mockup-caption" className="max-w-2xl space-y-2">
          <figcaption id="chart-mockup-caption">
            Screen mockup of the clinic wait-time report
          </figcaption>
          <div className="space-y-4 rounded-lg border border-gray-400 bg-gray-50 p-4 sm:p-6 dark:bg-gray-900">
            <p className="text-xl font-bold">Clinic wait-time report</p>
            <p className="font-semibold">Average wait by month</p>
            <WaitTimeBars />
            <p className="sr-only">
              {waitTimes.map(({ month, minutes }) => `${month}: ${minutes} minutes.`).join(' ')}
            </p>
          </div>
        </figure>
      }
      phases={{
        foundation: {
          description:
            'Distinguish understanding the overall trend from looking up an exact value.',
          prompt:
            'If you could not see the bars, what would you need to answer “Are wait times improving?” and “How long was the wait in May?”',
          answerLabel: 'Reveal an example reader need',
          answer: (
            <p>
              A short takeaway explains the direction and size of the change. A table provides the
              exact value for each month, including May’s 18 minutes.
            </p>
          ),
        },
        ideation: {
          description: 'Turn those two reading tasks into acceptance criteria.',
          prompt:
            'Write a requirement someone can verify with the chart hidden. Include a way to identify the measure and units.',
          answerLabel: 'Reveal the chart requirements',
          answer: (
            <div>
              The report identifies the measure as average wait time and the unit as minutes.
              Readers can find the trend in text and use row and column headers to look up any month
              without relying on the graphic or color (<CriterionInfo id="1.1.1" />,{' '}
              <CriterionInfo id="1.3.1" />, <CriterionInfo id="1.4.1" />
              ).
            </div>
          ),
        },
        design: {
          description: 'Design the bars, takeaway, and table as a single report.',
          prompt:
            'What labels would you put on the chart, and what sentence would you place beside it? Try reading your report in grayscale.',
          activity: (
            <ContrastPractice palette={palette}>
              Use the editable sample to try a color pair for the chart labels. Compare the two text
              sizes and adjust the pair until regular labels pass in both Light and Dark.
            </ContrastPractice>
          ),
          answerLabel: 'Reveal the chart design',
          answer: (
            <p>
              Use a common zero baseline and put the month and exact value beside each bar. Keep the
              bars and labels readable in both themes. Place the takeaway before the chart and the
              data table immediately after it. Aim for at least 4.5:1 for regular-size labels
              against their background. When readers need the bars to interpret the chart, also
              check the bars against adjacent colors.
            </p>
          ),
        },
        implementation: {
          description: 'Build a worked example with chart and table values from the same data.',
          prompt:
            'How would you associate May with 18 minutes in the table? Decide how to expose the chart’s information without repeating all the values to screen reader users.',
          answerLabel: 'Reveal the chart and data table',
          answer: (
            <>
              <figure className="max-w-prose space-y-3 rounded-lg border border-gray-400 p-4">
                <figcaption className="font-semibold">
                  Average clinic wait time, April through June
                </figcaption>
                <p>{takeaway}</p>
                <WaitTimeBars />
                <table className="w-full border-collapse text-left">
                  <caption className="py-2 text-left font-semibold">Monthly wait time data</caption>
                  <thead>
                    <tr className="border-b border-gray-400">
                      <th scope="col" className="p-2">
                        Month
                      </th>
                      <th scope="col" className="p-2">
                        Average wait (minutes)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {waitTimes.map(({ month, minutes }) => (
                      <tr key={month} className="border-b border-gray-400">
                        <th scope="row" className="p-2 font-normal">
                          {month}
                        </th>
                        <td className="p-2">{minutes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </figure>
              <p>
                The takeaway and table convey the full dataset and trend. Hide the redundant bar
                graphic from assistive technology, and use a table caption, column headers, and
                month row headers to make the values easy to navigate.
              </p>
            </>
          ),
        },
        'automated-testing': {
          description: 'Check the table structure and guard against inconsistencies.',
          prompt: 'What would you test after adding a new month to the report?',
          answerLabel: 'Reveal the automated checks',
          answer: (
            <p>
              Find the table by its caption, assert the column headers, and check the values by
              month. Verify that changes to the dataset appear in both the bars and table and review
              any editorial takeaway that references the data.
            </p>
          ),
        },
        'manual-testing': {
          description: 'Try finding the trend and exact values using different ways to read.',
          prompt:
            'Reveal the worked example in Implementation. Find the May value using screen reader table navigation, then try reading the chart in grayscale. Check text at 200% zoom and reflow at 400% from a 1280 CSS pixel viewport, or at 320 CSS pixels wide.',
          answerLabel: 'Reveal what to check manually',
          answer: (
            <p>
              You should hear the month and the average-wait column context for 18. The text still
              conveys the trend with the bars hidden. Labels identify the bars in grayscale, and the
              chart and table stay readable at narrow widths.
            </p>
          ),
        },
        feedback: {
          description: 'Plan how to handle confusing results and updates.',
          prompt:
            'A reader reports that the written takeaway disagrees with the table. How would you investigate?',
          answerLabel: 'Reveal a follow-up plan',
          answer: (
            <p>
              Find the month and metric they were comparing. Check the source data, revise any
              outdated takeaway, and confirm that the chart, table, and text agree after publishing.
            </p>
          ),
        },
        summary: {
          description: 'Review how charts, text, and tables support different reading tasks.',
          prompt:
            'Pick a chart you use regularly. What is its main takeaway, and what exact value would a reader need to look up?',
          answerLabel: 'Reveal the key takeaways',
          answer: (
            <p>
              Use a chart for visual comparison, a text summary for the key finding, and a semantic
              data table for exact values. Keep the three in sync as the data changes.
            </p>
          ),
        },
      }}
    />
  );
}
