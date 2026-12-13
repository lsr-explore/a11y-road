# Add an accessibility example to Maple Valley Health

Start with a task and a barrier someone can observe. Keep the task possible in Accessible mode. Give learners a way to leave Broken mode and explain the difference in text. Use static illustrations for flash hazards and keep keyboard exits available.

## Connect the example to the registry

1. Find the route in [page metadata](../apps/a11y-road/src/data/page-metadata.ts). Add an entry for a new clinic page. Use its ID as the instance’s `pageId`.
2. Look for a reusable definition in the [issue registry](../apps/a11y-road/src/data/issues-registry.ts). If needed, add one with a unique ID, title, explanation, affected users, testing methods, tags and related criteria. Check each criterion’s ID, title and level against the [WCAG index](../apps/a11y-road/src/data/wcag-criteria.json). Explain where a technique helps and what the criterion actually requires.
3. Register an instance with a unique ID, the definition’s ID as `issueId`, the page ID and a label. Describe how to reproduce the barrier in `description` and how to verify the fix in `solutionDescription`. See the [types](../libs/a11y-kit/src/types.ts) and [data map](development/data-map.md).
4. For a link from the Criteria Map, check the [authored mappings](../apps/a11y-road/src/data/criterion-maps.json). Verify that the destination opens the right page and example.

## Implement both states

Use the instance ID and the same label in the registry, wrapper and named target. This illustrative example assumes a registered instance named `practice-name-label`.

```tsx
'use client';

import { A11yDemo, useA11yMode } from '@a11y-road/a11y-kit';

export function PracticeName() {
  const { isAccessible } = useA11yMode();
  return (
    <A11yDemo instanceId="practice-name-label" label="Practice name">
      <div data-a11y-name="Practice name">
        {isAccessible ? (
          <label htmlFor="practice-name">Name for practice</label>
        ) : (
          <span>Name for practice</span>
        )}
        <input id="practice-name" name="practice-name" />
      </div>
    </A11yDemo>
  );
}
```

For entirely different markup, pass the `broken` and `fixed` props to [A11yDemo](../libs/a11y-kit/src/components/a11y-demo.tsx) in place of children.

## Verify the learner’s path

- Open the Examples panel and select the card. Check its number, scroll target and explanation in both modes. Verify the instance in the [clinic summary](https://a11y-road.vercel.app/maple-valley-health/a11y-summary) or its local equivalent.
- For the example above, compare the field’s accessible name and click the visible text in each mode. Only the associated label should focus the input.
- Keep `NEXT_PUBLIC_SHOW_A11Y_TOOLS` enabled. Setting it to `false` hides the mode switch while a new clinic session still starts in Broken mode.
- Add a test for both states. Follow the [manual checks](../ACCESSIBILITY.md) and [quality checks](development/quality-checks.md).
