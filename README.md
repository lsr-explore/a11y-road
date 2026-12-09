# A11y Road

A11y Road teaches accessibility across a product team’s workflow, from user research through monitoring. The Maple Valley Health demo lets learners compare accessible and intentionally broken implementations, then explore the related Web Content Accessibility Guidelines (WCAG) 2.2 criteria.

- [Accessibility workflow tutorial](https://a11y-road.vercel.app/tutorial)
- [Maple Valley Health demo guide](https://a11y-road.vercel.app/maple-valley-health/getting-started)
- [WCAG 2.2 criteria map](https://a11y-road.vercel.app/criteria-map)

## Try the booking challenge

Open the [live booking challenge](https://a11y-road.vercel.app/challenges/booking) and expand **Manual Testing**. Start in Broken mode and press **Continue** without choosing a date. Switch to Accessible mode and repeat. Both modes display an error. Accessible mode moves focus to the date field and associates the error with it so assistive technology can convey what needs fixing.

![The fictional clinic’s visit form with a provider selector, a required date field, and a Continue button.](apps/a11y-road/public/booking-visit-form.jpg)

I chose to carry one booking task through the Playbook, the clinic demo, and the challenge. Keeping the task the same makes it easier to see how a requirement changes design, implementation, and testing. The [Playwright comparison](apps/maple-valley-health-e2e/src/example.spec.ts) checks where focus lands and whether the field exposes the error in each mode. I directed the project and reviewed AI-assisted work. The [About page](https://a11y-road.vercel.app/about) describes where I used AI.

## Contributing

See the [contributing guide](CONTRIBUTING.md) to report a barrier,
suggest a correction, or submit a pull request.

## Run locally

Use the Node.js version in [.nvmrc](.nvmrc) and install pnpm 9. From the repository root, install dependencies and start the development server.

```sh
nvm install
nvm use
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local site](http://localhost:3000) or use the URL printed by the development server. The default configuration shows the demo tools. To customize the app, use [the environment example](apps/a11y-road/.env.example) as a reference for `apps/a11y-road/.env.local`.

To run the development server in Docker with hot reload, use the repository’s Compose configuration.

```sh
docker compose -f docker-compose.dev.yml up --build
```

## Build and check changes

| Command | Purpose |
| --- | --- |
| `pnpm check:all` | Run all local quality checks and report failures at the end |
| `pnpm test:all` | Run the app and both libraries’ unit tests |
| `pnpm build` | Build the site and generate the Pagefind search index |
| `pnpm size` | Build the site and check the bundle budget |
| `pnpm wcag:generate` | Rebuild the criteria index from the local W3C snapshot |
| `pnpm pandoc` | Generate the tutorial PDF after installing Pandoc and XeLaTeX |

Development search uses the most recent Pagefind index. Run `pnpm build` before testing search locally. To regenerate the index from an existing build, run `pnpm search:index`.

Run `pnpm check:all` before opening a pull request. CI also builds the production site and runs Playwright in Chromium, including axe scans of the primary routes. See [quality checks](docs/development/quality-checks.md) for local commands and CI coverage.

## Repository structure

| Path | Contents |
| --- | --- |
| `apps/a11y-road` | Next.js app, MDX tutorial, Maple Valley Health demo, and criteria map |
| `apps/maple-valley-health-e2e` | Playwright tests for the demo |
| `libs/a11y-kit` | Shared accessibility example components, providers, and issue registry |
| `libs/a11y-ui` | Shared UI components |

## Project documentation

- Requirements and acceptance criteria live in the [visual map spec](docs/specs/A11y-Road-WCAG-Visual-Map-Site-Spec.md), with related work in [implementation tasks](docs/specs/tasks.md).
- See the [tutorial outline](docs/a11y-workflow-tutorial.md) for the teaching structure and the [accessibility issue workflow](docs/a11y-workflow.md) to add demo examples.
- Follow the [demo data map](docs/development/data-map.md) to trace example data or refresh the WCAG snapshot.
- See [PDF export](docs/development/generate-pdf.md) for setup and output details.
- Find accepted [architecture decisions](docs/decision-records/) and the [historical November 2026 engineering review](docs/engineering-review.md) in the repository docs. The review preserves the original findings and records later fixes in its roadmap.

## Generated reports

- [Test traceability report](docs/test-traceability-reports/traceability.md) maps Vitest and
  Playwright tests to application flows. Regenerate with `pnpm traceability:report`.
- [Token contrast report](docs/contrast-report/contrast.md) measures the shared light and
  dark theme token pairs. Regenerate with `pnpm contrast:report`.

## License

The project code and original A11y Road tutorial content are available under the
[MIT License](LICENSE). Third-party material, including stock photos and embedded
videos, remains subject to its own licensing terms.
