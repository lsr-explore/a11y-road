import { readFile, writeFile } from 'node:fs/promises';

const source = new URL('../apps/a11y-road/src/data/sources/wcag2-2.json', import.meta.url);
const output = new URL('../apps/a11y-road/src/data/wcag-criteria.json', import.meta.url);
const { principles } = JSON.parse(await readFile(source, 'utf8'));

const criteria = principles.flatMap((principle) =>
  principle.guidelines.flatMap((guideline) =>
    guideline.successcriteria
      .filter((criterion) => criterion.versions.includes('2.2'))
      .map((criterion) => ({
        id: criterion.num,
        title: criterion.handle,
        level: criterion.level,
        principle: principle.handle,
        guideline: `${guideline.num} ${guideline.handle}`,
        versions: criterion.versions,
      })),
  ),
);

await writeFile(output, `${JSON.stringify(criteria, null, 2)}\n`);
