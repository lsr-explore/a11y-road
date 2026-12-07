# Test traceability

[flows.json](flows.json) defines the A11y Road flows and test categories.
Run `pnpm traceability:report` to generate the [summary](traceability.md),
[machine-readable report](traceability.json), and per-flow pages.

Place a comment above a Vitest test or describe block.

```ts
// @trace flow=learning.booking-challenge category=a11y
```

Use the native `annotation` field on Playwright declarations.

```ts
annotation: [
  { type: 'flow', description: 'clinic.booking' },
  { type: 'category', description: 'functionality' },
]
```

Nested tests inherit the nearest annotation for each field. `pnpm traceability:check`
validates catalog references and the untagged baseline without running tests.
`pnpm traceability:fix` applies supported category aliases and lowers the baseline
as tests gain annotations. `pnpm traceability:run --flow learning.booking-challenge`
runs files with matching annotations. You can also select by `--category`.

Counts describe source declarations. Test execution and line coverage are available
through Vitest and Playwright.
