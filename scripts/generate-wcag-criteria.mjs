import { readFile, writeFile } from 'node:fs/promises';

const source = new URL('../apps/a11y-road/src/data/sources/wcag2-2.json', import.meta.url);
const output = new URL('../apps/a11y-road/src/data/wcag-criteria.json', import.meta.url);
const existingCriteria = JSON.parse(await readFile(output, 'utf8'));
const summaries = new Map(existingCriteria.map(({ id, summary }) => [id, summary]));
const { principles } = JSON.parse(await readFile(source, 'utf8'));

const criteria = principles.flatMap((principle) =>
  principle.guidelines.flatMap((guideline) =>
    guideline.successcriteria
      .filter((criterion) => criterion.versions.includes('2.2'))
      .map((criterion) => {
        const summary = summaries.get(criterion.num);
        if (!summary) throw new Error(`Missing summary for WCAG ${criterion.num}`);
        return {
          id: criterion.num,
          anchor: criterion.id,
          title: criterion.handle,
          summary,
          level: criterion.level,
          principle: principle.handle,
          guideline: `${guideline.num} ${guideline.handle}`,
          versions: criterion.versions,
        };
      }),
  ),
);

await writeFile(output, `${JSON.stringify(criteria, null, 2)}\n`);
