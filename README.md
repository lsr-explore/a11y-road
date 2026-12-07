# A11y Road

A11y Road teaches accessibility across a product team’s workflow, from user research through monitoring. The Maple Valley Health demo lets learners compare accessible and intentionally broken implementations, then explore the related Web Content Accessibility Guidelines (WCAG) 2.2 criteria.

- [Accessibility workflow tutorial](https://a11y-road.vercel.app/tutorial)
- [Maple Valley Health demo guide](https://a11y-road.vercel.app/maple-valley-health/getting-started)
- [WCAG 2.2 criteria map](https://a11y-road.vercel.app/criteria-map)

## Contributing

See the [contributing guide](.github/CONTRIBUTING.md) to report a barrier,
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
| `pnpm test:all` | Run the app and a11y-kit unit tests |
| `pnpm build` | Build the site and generate the Pagefind search index |
| `pnpm size` | Build the site and check the bundle budget |
| `pnpm wcag:generate` | Rebuild the criteria index from the local W3C snapshot |
| `pnpm pandoc` | Generate the tutorial PDF after installing Pandoc and XeLaTeX |

Development search uses the most recent Pagefind index. Run `pnpm build` before testing search locally. To regenerate the index from an existing build, run `pnpm search:index`.

Run `pnpm check:all` before opening a pull request. Playwright end-to-end tests remain deferred in CI. See [quality checks](docs/development/quality-checks.md) for the local and CI check lists.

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
- Find accepted [architecture decisions](docs/decision-records/) and the [engineering review](docs/engineering-review.md) in the repository docs.

## Generated reports

- [Test traceability report](docs/test-traceability-reports/traceability.md) maps Vitest and
  Playwright tests to application flows. Regenerate with `pnpm traceability:report`.
- [Token contrast report](docs/contrast-report/contrast.md) measures the shared light and
  dark theme token pairs. Regenerate with `pnpm contrast:report`.

## License

The project code and original A11y Road tutorial content are available under the
[MIT License](LICENSE). Third-party material, including stock photos and embedded
videos, remains subject to its own licensing terms.
