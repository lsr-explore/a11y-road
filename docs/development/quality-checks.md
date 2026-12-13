# Quality Checks

Run `pnpm check:all` from the repository root. It runs every check below,
summarizes any failures and exits with status 1 if a check failed.

| Command | What it checks |
| ------- | -------------- |
| `pnpm format:check` | Formatting with Oxfmt |
| `pnpm lint` | Source linting with Oxlint, including JSX accessibility rules |
| `pnpm stylelint` | CSS in apps and libraries |
| `pnpm markdownlint` | Markdown in docs and MDX in apps and libraries |
| `pnpm typecheck` | TypeScript checks across Nx projects |
| `pnpm circular` | Import resolution and workspace package boundaries |
| `pnpm knip` | Unused code and dependencies within the configured scope |
| `pnpm traceability:check` | Test annotations, flow references and the untagged test baseline |
| `pnpm contrast:check` | Configured color pairs and freshness of the generated reports |
| `pnpm test:all:coverage` | Vitest suites for the app and both libraries, with coverage |

`pnpm test` runs the app suite. `pnpm test:all` runs all three suites without
coverage. Reports are written to `coverage/apps/a11y-road/`,
`coverage/libs/a11y-kit/`, and `coverage/libs/a11y-ui/`.

The pre-commit hook runs formatting, lint, and full workspace typechecking.
Run `pnpm check:all` before opening a PR to include unit tests and the other
local checks.

GitHub Actions runs the formatting, lint, type and Knip checks, builds the
application, checks dependency rules and the bundle budget, and uploads coverage
from all three unit-test suites. CI installs dependencies with
`pnpm install --frozen-lockfile` and uses `pnpm audit --prod --audit-level high`
to flag high and critical advisories in production dependencies.

The Unit Tests job validates the contrast and traceability reports on pull
requests and pushes to `main`. On pull requests, it also measures coverage at
the target commit and fails if statement, branch, function, or line coverage
drops in any unit-test suite with a target-commit report. Each source file in
a11y-kit and a11y-ui must also meet 90% in all four metrics. Storybook stories are
excluded from coverage. The app’s existing suite-wide 90% minimums still apply.

CI runs the Chromium Playwright suite against a production build, including
axe scans of the main learning routes and the clinic in Accessible mode.
The clinic home also has a Broken mode check that verifies the intentional
barriers remain detectable. To run the same suite locally:

```sh
pnpm exec playwright install chromium
pnpm build
pnpm exec playwright test --config apps/maple-valley-health-e2e/playwright.config.ts --project chromium
```

Playwright starts the production server on port 3100. Set `BASE_URL` to
target an existing deployment or local server. Use `pnpm size` to check the
production bundle budget locally.

## Check a release

The build, bundle budget, dependency audit and browser suite run separately from `pnpm check:all`. Check the [CI jobs](../../.github/workflows/ci.yml) for the commit you plan to publish. Rebuild after changing lessons so Pagefind indexes the new content.

1. Open the deployment in a fresh browser session. Search the Playbook for “contrast” and follow a result. Check that the expected lesson opens and Back returns to usable results.
2. Try the [booking walkthrough](../booking-walkthrough.md). In the clinic, check that the mode switch is visible and works. Follow a Criteria Map link to a demo example and check the panel target.
3. Record the deployment URL, commit, browser, assistive technology, results and any gaps. For a regression that blocks learning, restore the last working deployment and repeat the failed task before sharing the link.

CI checks changes on pull requests and pushes to main. It cannot detect a later outage on an unchanged deployment. Recheck the public links before a presentation.

## Verify access without JavaScript

After a production build, run the script-free Chromium checks from the repository root.

```sh
pnpm exec playwright test --config apps/maple-valley-health-e2e/playwright.config.ts --project chromium no-javascript
```

Check visible content after a full page load. A successful response can still leave a lesson hidden behind a streaming loading screen. Keep loading boundaries local to features that need them. Verify that old `/tutorial` bookmarks redirect to `/playbook` and that search results use the new URLs.
