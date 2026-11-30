# Engineering Review: Production Readiness

| | |
|---|---|
| **Date** | 2026-11-30 |
| **Branch reviewed** | `code-arch-review` (HEAD `c7cb7b9` + working tree) |
| **Lens** | Principal-engineer panel: maintainability, platform strength, production readiness, security, reliability, supportability, performance, SEO, AEO |
| **Scope** | Entire repo: `apps/a11y-road`, `apps/maple-valley-health-e2e`, `libs/a11y-kit`, `libs/a11y-ui`, CI/CD, tooling, docs |

## 1. Executive summary

A11y Road has a **strong foundation**. It uses strict TypeScript, has a wide set of linters, and its security headers and Next.js error, loading and not-found boundaries are good. The teaching model is clean: a broken and a fixed variant of each example, chosen through `A11yDemo`. Every gate that CI runs today is green.

The main gap is that **the guardrails have drifted away from what they claim to protect**:

- Several quality gates exist on paper but are not enforced: e2e tests, library tests, dependency-cruiser, size-limit and markdownlint.
- One local gate (`check:all`) cannot fail.
- The docs describe a toolchain (Biome, ESLint) and an auth system (`COOKIE_SECRET`, `SITE_AUTH_*`) that no longer exist.

For an accessibility teaching site, the most serious product finding is this:

- **38 of 47 page files export no metadata, so most pages share `<title>A11y Road</title>`.** This fails WCAG 2.4.2 on the site's own UI and is also the biggest SEO and AEO defect.
- **The site has no skip link,** but the tutorial tells learners that one "appears on focus at the top of every page".

### Scorecard

| Dimension | Rating | One-line rationale |
|---|---|---|
| Maintainability | 🟡 Fair | Clean code. However, the data model is held together by strings kept in sync by hand, and the code has dead modules and two import paths to the same code. |
| Platform strength | 🟡 Fair | Modern stack and a rich toolchain, but the tool versions disagree with each other and several gates aren't wired into CI. |
| Production readiness | 🟡 Fair | Builds and deploys. The production CSP probably breaks search, and e2e tests are turned off. |
| Security | 🟢 Good | Solid headers and a minimal attack surface. Gaps: `'unsafe-inline'` scripts, an unreviewed binary in the repo, and stale secret docs. |
| Reliability | 🟡 Fair | Error boundaries exist. There is no telemetry, `sessionStorage` is used unguarded, and search has a race condition. |
| Supportability | 🔴 Weak | No observability or error reporting, docs have drifted, and there is no LICENSE, SECURITY or CODEOWNERS file. |
| Performance | 🟢 Good | About 276 kB of gzipped client JS against a 500 kB budget. Specific wins are available: pino in the client bundle, and the header swap that causes layout shift. |
| SEO | 🔴 Weak | Duplicate titles, no `metadataBase`, canonical URL or Open Graph tags, and the sitemap has drifted. |
| AEO (answer engines) | 🔴 Weak | No structured data and no `llms.txt`. A fictional, deliberately broken medical practice is indexable. |

## 2. What was run

Every finding below comes from reading the code or from running one of these commands. Anything that was not checked is marked **unverified**.

| Check | Command | Result |
|---|---|---|
| Format | `pnpm format:check` | ✅ pass (157 files) |
| Lint (incl. jsx-a11y) | `pnpm lint` | ✅ pass |
| CSS lint | `pnpm stylelint` | ✅ pass |
| Markdown lint | `pnpm markdownlint` | ✅ pass (59 files) |
| Typecheck | `pnpm typecheck` | ✅ pass (3 projects) |
| Unused code | `pnpm knip` | ✅ pass, with 5 config hints (stale ignores) |
| Unit tests + coverage | `pnpm test:all:coverage` | ✅ 28 tests pass. **App: 24% lines. a11y-kit: 48% lines.** |
| Dependency rules | `pnpm circular` | ❌ **162 violations** (143 errors) |
| Production build | `pnpm build` (+ Pagefind `postbuild`) | ✅ pass. 34 pages indexed. |
| Bundle budget | `size-limit` | ✅ 276.23 kB gz / 500 kB |
| Dependency audit | `pnpm audit --prod` | ⚠️ 2 high, 1 low (all transitive through `next`) |
| E2E | not run | Disabled in CI (`if: false`) |

## 3. Findings

Severity: **P0** means fix before calling this production quality. **P1** means fix soon. **P2** is hardening or hygiene.

Items marked **Decision needed** are tradeoffs for the owner to decide. The review sets out the options but does not choose one.

### 3.1 Production readiness and correctness

**P0: Tutorial and hub pages all have the same document title (WCAG 2.4.2).**

- `src/app/layout.tsx:5-8` sets `title: 'A11y Road'` with no `title.template`.
- 38 of 47 `page.*` files export no metadata, and that includes all 32 tutorial MDX pages.
- In the build output, `tutorial/business-case.html`, `tutorial/people-and-devices/low-vision.html` and `maple-valley-health.html` all render `<title>A11y Road</title>`.
- `book/confirmation/page.tsx` is a `'use client'` page, so it cannot export metadata.
- Titles that do exist use two different separators: `About — A11y Road` and `WCAG 2.2 Criteria Map | A11y Road`.
- Caveat: some Maple Valley Health (MVH) pages may be left untitled on purpose to demonstrate the problem. `criterion-maps.json:251` lists unique titles as a target. If so, mark that in code (see 3.2, *intentional vs real*). The tutorial pages are clearly not intentional.
- **Fix:**
  - Set `title: { template: '%s | A11y Road', default: 'A11y Road' }` in the root layout.
  - Add `export const metadata` to every MDX page.
  - Add `generateMetadata` for `criteria-map/[map-id]`.
  - Split the confirmation page into a server page with a client child.
  - Add an e2e assertion that every route has a unique title. The tutorial already recommends this test at `wcag-by-example/page.mdx:572`.

**P0: The site has no skip link (WCAG 2.4.1).**

- No skip link or `#main-content` target exists in `src/` or `libs/a11y-ui`.
- `wcag-by-example/page.mdx:562` tells learners that one "appears on focus at the top of every page".
- On MVH pages, a sticky banner and two nav bars come before `<main>`.
- **Completed** — **Fix:** add a skip link plus `<main id="main-content">` to the root and route-group layouts.

**P0: The production CSP probably blocks Pagefind search (unverified in a browser).**

- `next.config.js:14` allows `script-src 'self' 'unsafe-inline'` and adds `'unsafe-eval'` only in development.
- `public/pagefind/pagefind.js` calls `WebAssembly.instantiate`, `instantiateStreaming` and `Module`. CSP blocks WASM compilation unless the policy includes `'wasm-unsafe-eval'`.
- Expected result: search works in dev and fails in prod. The failure is then hidden by `search-results.tsx:87`, which shows end users a developer message: "Run `pnpm build` to generate the search index".
- **Fix:**
  - Add `'wasm-unsafe-eval'` to `script-src`.
  - Replace the error text with user-facing copy.
  - Add an e2e search test that runs against `next start`.

**P1: E2E tests are disabled, and they target the dev server.**

- `ci.yml:109` has `if: false`, so the booking-flow, axe and responsive-nav specs never run.
- `example.spec.ts` is leftover Nx scaffolding that expects `h1` to contain "Welcome", so it would fail.
- `playwright.config.ts:27` starts `nx run …:dev`. Dev-only behaviour, such as the CSP's `'unsafe-eval'`, therefore hides production bugs like the search one above.
- **Fix:**
  - Delete `example.spec.ts`.
  - Point `webServer` at `next start` after a build.
  - Re-enable the job on chromium only.
  - Run axe on every MVH route rather than only the landing page and the contact step.

**P1: The footer disclaimer is missing on the booking flow.**

- `app-footer.tsx:7` checks `pathname.startsWith('/maple-valley-health')`.
- `/book/*` and `/accessibility` are in the same route group, but users there never see the "not a real medical practice" notice. The booking flow is where users are most likely to mistake this for a real appointment system.
- **Completed** — **Fix:** render the disclaimer from the `(maple-valley-health)` group layout. The footer uses the route group to show the disclaimer across the demo.

**P2: Smaller correctness items.**

- **Completed** — **Duplicate `<main>` landmark.** `a11y-summary/page.tsx:15` renders a `<main>` inside the `<main>` in `client-layout.tsx:32`.
- **Completed** — **Missing panel alias.** `/book/edit/provider` has no alias in `page-metadata.ts`, so the Examples toggle disappears on that page only.
- **Completed** — **No `aria-sort` on the summary table.** Sortable headers lack `aria-sort`, and the arrow glyph is exposed to assistive tech (`summary-table.tsx:20-32`).
- **Completed** — **Hard-coded count.** `criteria-index.tsx:15` hard-codes "86 success criteria". The number is correct today; derive it from the data instead.

### 3.2 Maintainability

**P1: The issue data model depends on strings kept in sync by hand.**

- `IssueCard` finds DOM targets by checking `data-a11y-name === instance.label` (`issue-card.tsx:56-58`).
- `elementTags` (`issue-card.tsx:11-23`) duplicates the instance IDs.
- `liveExamples` (`criteria-map/[map-id]/page.tsx:6-12`) is a third mapping, and it has already drifted:
  - It links 3.3.2, which no instance covers.
  - It leaves out 1.3.1, 2.4.3, 2.4.7, 2.4.9, 4.1.2 and 4.1.3, which instances do cover.
- **Fix:**
  - Put `selector`, `tag` and `route` on the instance record and derive the other mappings from it.
  - Add a unit test that checks every instance resolves to a definition, a page and a DOM tag.

**P1: The boundary between intentional and real defects is blurred.**

- `issues-registry.ts:129-135` lists "`<html>` missing lang", but `layout.tsx:12` always renders `lang="en"`.
- `issue-card.tsx` works around this with a special case, yet the summary table and the API still publish the false claim.
- `accessibility-video-title` describes a *correct* implementation but is counted as an intentional issue.
- `.claude/rules/project-overrides.md` scopes its intentional-violation rule to `src/examples/inaccessible/**` and `src/demos/broken/**`, but **neither path exists**. The rule protects nothing, and the real demo code (`app/(maple-valley-health)/**`) is unprotected.
- **Fix:**
  - Model positive examples as their own type.
  - Point the override rule at the real paths.
  - Consider a `// a11y-intentional: <issue-id>` comment convention that a lint rule or test can check.

**P1: Dead and vestigial code.**

| Item | Evidence |
|---|---|
| `ContactForm` (212 lines, plus a test and a story) | No route renders it, and `/contact` redirects (`next.config.js:76-80`). Meanwhile the live `BookingForm` and `BookingReview` have **no** unit tests. |
| `logger` (a11y-kit) | Exported from the barrel, never imported, and ends up in the client bundle (see 3.6) |
| `highlightCss`, `highlightElement`, `highlightElementByRef`, `UserProfile` | Never imported outside the library. `UserProfile` models a plaintext `password` field. |
| `src/data/users.json`, `issue-sets.json` | Not imported anywhere. knip doesn't scan JSON. |
| `A11yNamesProvider` `toggle`/`setOn` | Called only from tests, so the "show all names" mode can't be reached in the app |
| `tests/index.test.tsx:4` | Mocks `../src/lib/auth`, which doesn't exist |
| `scripts/export-manifest.ts` | Logs into a `/login` route that no longer exists, uses removed selectors, and duplicates the interfaces from `a11y-export-bridge.tsx` |
| `.env.example`, README env table | `COOKIE_SECRET`, `SITE_AUTH_*` and `NEXT_PUBLIC_ISSUE_LOG_PAGE` are read nowhere. There is no middleware or proxy. |
| a11y-ui `.babelrc`, `vitest.workspace.ts` | Nothing uses them |

- knip can't catch most of this because `knip.config.ts:6-7` turns off `exports` and `types`, and `ignore`s `a11y-issues.ts`.
- **Fix:** delete these items, then turn knip's `exports` and `types` checks back on.

**P2: Two import paths to the same code.**

- `apps/a11y-road/src/components/providers/{a11y-mode,element-registry,side-panel}-provider.tsx` and `components/a11y-demo.tsx` are three-line re-exports of `@a11y-road/a11y-kit`.
- The app imports through the shims 12 times and directly 7 times.
- **Fix:** pick one path and enforce it with dependency-cruiser.

**P2: Coding-standard drift.**

- Several layouts and pages use `export default function`, for example `book/(flow)/layout.tsx:3` and `criteria-map/page.tsx:7`. This goes against `.claude/rules/coding-standards.md`, and `eslint/func-style` doesn't catch the default-export form.
- **Fix:** either accept the Next.js convention in the rule or convert those files.

### 3.3 Platform strength (monorepo, libraries, tooling)

**P1: dependency-cruiser is installed but not enforced, and it fails when run.**

- 143 errors, in two groups:
  - **103 `no-non-package-json`.** Dependencies are hoisted to the root, and the app's `package.json` lists only next, react and react-dom.
  - **40 `not-to-unresolvable`.** `tsConfig.fileName` (`.dependency-cruiser.js:252`) points at the root solution tsconfig, which has no `@/*` path.
- `no-orphans` reports `app/error.tsx` and `app/loading.tsx`. Those are Next.js convention files, so these are false positives.
- There is **no rule** for the actual architecture boundaries: libraries must not import apps, and apps may import libraries only through their index.
- **Fix:**
  - Point `tsConfig` at `apps/a11y-road/tsconfig.json`.
  - Add the boundary rules.
  - Add `pnpm circular` to CI.

**P1: How the libraries are packaged is undecided.**

- **Completed** — Keep both libraries private and source-only. [ADR-002](decision-records/0002-private-source-workspace-packages.md)

- `libs/a11y-ui/package.json` exports only `"."`. The app makes five deep imports of `@a11y-road/a11y-ui/lib/utils`, which resolve only through tsconfig `paths`.
- Neither library is a `workspace:*` dependency of the app, so `transpilePackages` (`next.config.js:66`) does nothing, and knip has to ignore both libraries.
- a11y-ui declares no deps or peerDeps although it uses Radix, cva, lucide, clsx and tailwind-merge. a11y-kit imports `pino` without declaring it.
- a11y-ui isn't marked `"private": true`, so a recursive publish would ship raw `.ts` files.
- **Option A, source-only:** mark both private, add `workspace:*` deps, add a `./lib/utils` export, and declare peerDeps.
- **Option B, buildable:** produce `dist` output with proper `exports`.
- Either option fixes most of the depcruise and knip noise.

**P1: The CI pipeline has gaps compared with what the repo claims to enforce.**

| Gate | Local / docs say | CI does |
|---|---|---|
| a11y-kit tests | `test:all` | ❌ App config only (`ci.yml:99`) |
| a11y-ui tests | (none exist) | ❌ |
| markdownlint | `check:all` | ❌ |
| dependency-cruiser | `pnpm circular` | ❌ (and it currently fails) |
| size-limit | `pnpm size` | ❌ |
| Storybook build / a11y addon (`test: 'error'`) | `.storybook/preview.ts` | ❌ |
| E2E + axe | `pnpm e2e` | ❌ `if: false` |
| Coverage threshold | none | ❌ No floor, so coverage can drop to zero unnoticed |

Other CI notes:

- **No Nx caching.** CI calls tools directly instead of `nx affected`, so it gets no Nx cache or affected-project benefit.
- **Repeated installs.** Each of the three jobs runs its own install.
- **Actions not pinned to commits.** Actions are pinned by tag (`@v7`) rather than by commit SHA (see 3.4).

**P1: `check:all` cannot fail.**

- `package.json:31` joins its steps with `;`, so the exit code comes only from the last command (`test:all:coverage`). Format, lint, typecheck and knip failures are thrown away.
- The PR template asks contributors to confirm "`pnpm check:all` passes", which this script cannot actually tell you.
- **Fix:** use `&&`, or `nx run-many -t lint typecheck test …`.

**P1: Toolchain versions disagree.**

| Where | Node | pnpm |
|---|---|---|
| `.nvmrc` | 24.18.0 | — |
| CI (`ci.yml`) | from `.nvmrc` | **9** |
| `Dockerfile.dev` | **22** | **9** via corepack |
| `package.json` | no `engines` | no `packageManager` |

- **Fix:** add `"packageManager": "pnpm@<x>"` and `"engines"` to the root `package.json`. Let `pnpm/action-setup` and corepack read those values, and move Docker to `node:24-slim`.

**P2: Storybook uses a different Tailwind theme from the app.**

- `.storybook/main.ts:20-46` defines a partial Tailwind config with no `primary`, `muted`, `destructive`, `border` or `ring` colours and no typography plugin.
- Components therefore render unstyled in Storybook, and the a11y addon checks contrast against colours the app never ships.
- Also, `libs/**/*.stories.*` matches nothing (a11y-ui has no stories), and the app has two stories.
- **Fix:** have Storybook import the app's `tailwind.config.js`.

**P2: Other library and tooling items.**

- **Animation classes do nothing.** Classes such as `animate-in` and `fade-*` are used, but `tailwindcss-animate` is not installed.
- **Version skew.** `@next/mdx` and `@next/bundle-analyzer` are on `^16.2`, while `next` is on `~16.4`.
- **Stale knip config.** knip reports 5 config hints for ignores that are no longer needed.
- **Accepted** — Keep the full pre-commit typecheck so cross-file type errors surface before a PR. **Original finding.** `.husky/pre-commit` runs a full `typecheck` on every commit. The review proposed `lint-staged` as a faster option.

### 3.4 Security

**P1: `'unsafe-inline'` in `script-src`.**

- **Deferred** — Keep the current enforced CSP for now. Inline JavaScript remains
  allowed, which reduces protection if a separate script-injection bug is introduced.
  When this work resumes, keep the enforced policy active and test a stricter
  `Content-Security-Policy-Report-Only` policy on a preview. Explore hashes first
  to preserve static delivery, review violations, and verify the theme,
  navigation, and Pagefind search before enforcing a stricter policy.
- On 2026-11-30, neither reference page returned a CSP response header, a
  report-only header, or a CSP meta tag. [React Testing Library intro](https://testing-library.com/docs/react-testing-library/intro/) · [Storybook Docs](https://storybook.js.org/docs)

- This greatly reduces the CSP's protection against XSS.
- The policy needs it for the inline `themeScript` (`layout.tsx:14`) and for Next.js's own inline scripts.
- **Option A:** a per-request nonce through middleware. This forces dynamic rendering, so you lose static output and CDN caching.
- **Option B:** a hash for `themeScript` plus Next.js's experimental SRI. This keeps output static, but the support is partial.
- **Option C:** accept the risk and document it. The site has no auth, no user data and no third-party scripts, so the risk is low.
- Related: HSTS `preload` on a `*.vercel.app` host does nothing until a custom domain is in use.

**P1: An unreviewed binary archive is committed alongside agent skills.**

- `.agents/skills/deploy-to-vercel/Archive.zip` contains `deploy.sh`, `deploy-codex.sh`, `SKILL.md` and macOS `__MACOSX` resource forks. The same scripts also exist unzipped next to it.
- Binary blobs can't be reviewed in a PR diff, and these are deploy scripts that AI agents are told to run.
- `.claude/skills/*` are symlinks into `.agents/skills`.
- **Fix:** delete the zip. Add a short `README` to `.agents/` stating where the vendored skills came from and when they were last reviewed. `skills-lock.json` exists, but nothing verifies it.

**P2: Smaller security items.**

- **Hard-coded password.** `scripts/export-manifest.ts:123` has a default password (`learnA11y123`). It's a demo credential, but secret scanners will flag it, and the script is stale anyway (see 3.2).
- **Completed** — **Public issues API.** Removed `/maple-valley-health/api/a11y-issues` and its crawler rule. The teaching examples and summary still use the public demo registry. Any future grading answer key belongs in the private Test Platform.
- **Unsafe HTML in search results.** `dangerouslySetInnerHTML` in `search-results.tsx:119` renders Pagefind excerpts built from first-party content, so the risk is low. Add a comment that records why it's safe.
- **Partial** — **Audit findings.** Commit `973a85f` fixes both production Immutable findings. The production audit returned no known vulnerabilities. An audit CI gate is open.
  - `pnpm audit --prod` reports two high advisories in `immutable@5.1.5`, pulled in through `next → sass` (a peer dependency), and one low in `@babel/core` through `styled-jsx`.
  - These packages likely run only at build time (unverified), so exploitability is low.
  - Add a `pnpm.overrides` entry or wait for upstream, and add `pnpm audit --audit-level high` to CI so new advisories show up.
- **Governance files missing.**
  - `package.json` declares `"license": "MIT"` but there is **no `LICENSE` file**, which in practice means no licence has been granted.
  - There is no `SECURITY.md` (disclosure policy) and no `CODEOWNERS`.
- **Actions not pinned to commits.** GitHub Actions are pinned by tag. For supply-chain hardening, pin to commit SHAs; Dependabot will still update them.

**Strengths:**

- `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'` and `form-action 'self'`.
- A restrictive `Permissions-Policy` and a scoped `frame-src` (youtube-nocookie only).
- `nosniff` is set.
- CodeQL runs on PRs and weekly, and Dependabot groups its updates.
- No secrets in code, and no `any` or unchecked casts in app code.

### 3.5 Reliability and supportability

**P1: No production observability.**

- **Open** — Vercel Web Analytics on Hobby is accepted for page views. Setup remains pending. Use existing runtime logs for server-side troubleshooting and defer paid monitoring. [ADR-005](decision-records/0005-vercel-web-analytics.md)

- There is no error reporting (Sentry or similar), no Web Vitals reporting, no `instrumentation.ts` and no uptime check.
- `error.tsx` displays errors but doesn't log the `error` object, and there's no `global-error.tsx`. That means production failures can't be seen at all.
- The planned observability work (the pino logger) is unused, and the logger ships to the browser.
- **Fix:**
  - Add `instrumentation.ts` with an error reporter.
  - Report errors from `error.tsx` and a new `global-error.tsx`.
  - Turn on Vercel Analytics or Speed Insights, or forward `useReportWebVitals` to your own endpoint. *Decision needed: which vendor, if any. Privacy matters for an a11y audience.*

**P1: `sessionStorage` access is unguarded.**

- `libs/a11y-kit/src/components/a11y-mode-provider.tsx:35,44` calls `sessionStorage` without a try/catch.
- In Safari private mode, or when storage is blocked, it throws and takes down the whole MVH layout.
- `theme-toggle.tsx:34` already wraps the same kind of call correctly.

**P2: Search race condition and live-region announcements.**

- `search-results.tsx:32-74` never cancels earlier requests, so a slow old query can overwrite newer results.
- The `aria-live` regions mount together with their content, so screen readers announce updates unreliably (4.1.3). "Searching…" is not announced at all.
- **Fix:** add a request-id guard and one persistent `role="status"` region.

**P1: Documentation has drifted.**

| Doc | Problem |
|---|---|
| `docs/quality-checks.md` | Describes Biome, ESLint, `eslint.config.mjs` and an e2e CI job. None of these exist; the repo uses oxfmt and oxlint, and e2e is disabled. |
| `docs/backlog/infra_ToDo.md` | All 15 items appear to be done, but none are ticked. Still lists Biome and ESLint as "in place". |
| `docs/backlog/Bugs.md` | Stack traces for `/login`, `/site-auth` and `/maple-valley-health/editor/*`, routes that no longer exist |
| `README.md` | Says `COOKIE_SECRET` is **required**, but nothing reads it |
| `docs/A11y-Road-WCAG-Visual-Map-Site-Spec.md` | The same filename also exists in `docs/archive/` |
| `docs/decision-records/` | **Completed** — Standardized the location and numbering and moved the existing records and template. |

- No `CONTRIBUTING.md`.
- The `.claude/subagent/*.md` files are a non-standard location; Claude Code reads agents from `.claude/agents/`, so these are probably never loaded (unverified).

### 3.6 Performance

The overall posture is good. Total client JS is **292 kB gzipped across 22 chunks**, and size-limit measures 276 kB against a 500 kB budget. The site uses no web fonts (system stack) and no third-party scripts, and the tutorial pages are statically generated.

**P1: The pino logger ships in the client bundle.**

- `libs/a11y-kit/src/index.ts:9` re-exports `logger`, and `logger.ts:5` calls `pino()` when the module loads. That side effect stops tree-shaking from removing it.
- Verified: client chunk `2bzqu94fka1tm.js` contains pino.
- Nothing uses the logger.
- **Completed** — **Fix:** delete it, or move it behind a `@a11y-road/a11y-kit/server` entry with `import 'server-only'`.

**P1: Choosing the header with JS causes layout shift (CLS).**

- `site-header.tsx:146-212` and `tutorial-header.tsx:25` pick the mobile or desktop header with `useIsMobile()`, whose server snapshot is `false`.
- Phones therefore receive the desktop header in the server HTML, then swap it after hydration. That causes layout shift, a flash, and two header trees to maintain.
- **Fix:** use CSS breakpoints (`hidden md:flex` / `md:hidden`).

**P2: Other performance items.**

- **Large JSON in client components.** `criteria-index.tsx` and `issue-card.tsx` are client components that import `wcag-criteria.json` (16 kB), `criterion-maps.json` (17 kB) and `wcag-example-text.json` (6 kB). Render the static parts on the server and pass a slim index.
- **Unnecessarily dynamic API route.** It reads `request.url`, which makes it dynamic. Precompute the data at build time and use `force-static`, or move filtering to the client.
- **Partial** — **Budget measures the wrong thing.** CI enforces the existing bundle budget. Per-route budgets are open.
  - `.size-limit.json` sums every chunk, which doesn't tell you what a user downloads on first load of a page. Budget per route, using `.next` build manifests or `@next/bundle-analyzer`.
  - The budget is also missing from CI.
- **Raw `<img>` tags.** Seven `<img>` tags appear in `.tsx`/`.mdx`. Check whether any should use `next/image` for responsive sizing and lazy loading (unverified: some may be teaching examples).
- **Unmemoised context values.** `A11yModeProvider` and `SidePanelProvider` build new context values on every render (`a11y-mode-provider.tsx:58`, `side-panel-provider.tsx:22-29`), which re-renders every consumer. Wrap them in `useMemo`/`useCallback`.
- **Motion preferences ignored.** `highlight.ts:16,21` uses smooth scrolling and an infinite pulse animation without checking `prefers-reduced-motion`. This is both a performance and an a11y issue (WCAG 2.3.3).

### 3.7 SEO

**P0: Duplicate titles and no per-page descriptions.** See 3.1. This is the single largest SEO problem. Search engines will collapse or rewrite the pages that share one title and one description.

**P1: Metadata foundation is missing.**

- There is no `metadataBase`, so relative Open Graph and canonical URLs can't resolve.
- No `alternates.canonical` is set.
- There are no `openGraph` or `twitter` fields, and no `opengraph-image`. Shared links will show no preview card.
- The only icon is `favicon.ico`: no `icon.svg`, `apple-icon` or web manifest.
- **Fix:** in the root layout set `metadataBase`, a title template, a default description, `openGraph` and `twitter`. Add `app/opengraph-image.tsx`, which can be generated per tutorial section.

**P1: The sitemap has drifted.**

- `sitemap.ts:21` lists `/tutorial/wcag-people-map`, which has **no page**, so the sitemap advertises a 404.
- `/tutorial/wcag-by-example` and all `/criteria-map/[map-id]` pages are missing from it.
- `lastModified: new Date()` claims every page changed on every build. Crawlers learn to ignore that signal.
- `BASE_URL` is hard-coded separately in `sitemap.ts` and `robots.ts`.
- **Fix:**
  - Generate the sitemap from `tutorial-navigation.ts` plus `generateStaticParams` data rather than a hand-kept list.
  - Use git or frontmatter dates for `lastModified`.
  - Read the base URL from one env-backed constant.
  - Add a test that every sitemap URL resolves to a page.

**P1: Indexing of the demo site.**

- **Completed** — Keep the entire fictional clinic out of search results. [ADR-003](decision-records/0003-demo-site-indexing.md)

- Maple Valley Health is a **fictional medical practice with deliberately inaccessible markup**, and it's fully indexable.
- It also appears in the sitemap at priority 0.6, including `/book`.
- Risks:
  - Searchers may find it while looking for a real clinic.
  - The site's crawled quality signals will include deliberate accessibility failures.
- **Options:**
  1. `noindex` the whole `(maple-valley-health)` group and drop it from the sitemap.
  2. `noindex` only the booking flow.
  3. Keep it indexable, with explicit "fictional demo" text in the title and description.

**P2: Other SEO items.**

- **Completed** — `/tutorial/search` is in the sitemap. Internal search result pages usually shouldn't be indexed. The route uses `noindex` and is excluded from the sitemap.
- **Open** — The redirects in `next.config.js` are permanent (308). Make sure that is intended for `/team` and `/contact`, because browsers and crawlers cache permanent redirects.

### 3.8 AEO (answer-engine optimisation)

Answer engines (Google AI Overviews, ChatGPT search, Perplexity, Claude) extract and cite passages. They favour pages that have clear entities, structured data, a self-contained question-and-answer layout, and visible authorship and dates. The tutorial content is strong source material, but the site currently gives these engines almost nothing machine-readable.

**P1: No structured data.**

- There is no JSON-LD anywhere.
- Recommended:
  - `Course` for `/tutorial`, with each section as `LearningResource` or `hasPart`.
  - `TechArticle` or `Article` for each tutorial page, with `author`, `datePublished`, `dateModified` and `about` (`DefinedTerm` for WCAG SC IDs).
  - `BreadcrumbList` from `tutorial-navigation.ts`.
  - `Organization` or `Person` for the publisher.
  - `DefinedTermSet` for the criteria map, so each success criterion becomes a citable entity.
- Generate these from existing data, which is already structured: `wcag-criteria.json` and `tutorial-navigation.ts`.

**P1: Content isn't laid out for extraction.**

- Pages need unique titles and descriptions (3.1). Engines use these for passage attribution.
- Add a short summary (2–3 sentences) at the top of each tutorial page. Engines tend to quote the first paragraph that answers the question.
- Where it fits naturally, use headings phrased as questions, for example "What does WCAG 2.4.7 require?". The criteria-map pages are the best candidates.
- Show author, last-updated date and sources on each page. These help engines judge trustworthiness and are needed for `dateModified`.

**P2: No AI crawler policy or `llms.txt`.**

- **Completed** — Keep the current crawler rules and skip `llms.txt`. Revisit if measured crawler traffic warrants limits. [ADR-004](decision-records/0004-ai-crawler-policy.md)

- `robots.ts` allows `*` and treats AI crawlers the same as any other bot (GPTBot, ClaudeBot, PerplexityBot, Google-Extended).
- Decide whether to allow AI training crawlers and AI answer crawlers, and whether to treat them differently.
- If AI citation is a goal, add `/llms.txt`, a curated Markdown index of the tutorial. Also consider `/llms-full.txt` built from the MDX sources, which the Pandoc pipeline already collects.

**P2: Demo content may pollute answers.** If MVH stays indexable (3.7), an answer engine may cite "Maple Valley Health" as a real practice or quote its deliberately wrong patterns as guidance. `noindex` on the demo group mostly removes this risk.

## 4. Strengths worth keeping

- **Teaching architecture.**
  - `A11yDemo` uses a discriminated union with `never` props to keep broken and fixed variants apart.
  - The booking e2e tests check both modes with `toHaveAccessibleName`, `toHaveAccessibleDescription` and `toHaveRole`.
- **Accessibility craft in the app's own UI.**
  - Focus moves to the step heading when the booking step changes, and returns to the right Edit link.
  - Loading, error and not-found states use `role="status"` and sr-only text.
  - External links say "opens in a new tab".
- **Theme handling.** A pre-paint inline script plus `useSyncExternalStore` with a server snapshot prevents a flash of the wrong theme, and storage access is guarded.
- **Strict TypeScript.** `strict`, `noUnusedLocals`, `noImplicitOverride` and `isolatedModules` are on. There's no `any`, and the one `@ts-expect-error` is documented.
- **Thorough jsx-a11y configuration** in oxlint, with interaction rules set to error, and conventional commits enforced by commitlint.
- **A considered ADR** (Fumadocs rejection) that weighs bundle size, EMFILE risk and routing conflicts.
- **Small, fast toolchain.** Oxc, Vitest and Pagefind keep feedback loops short (typecheck about 1.3 s, Pagefind indexing 0.07 s).

## 5. Recommended roadmap

Status checked against `repo-cleanup` through `973a85f`. Completed means the
recommendation is in the branch. Partial means some work remains. Open means the
work is outstanding. Deferred marks work intentionally on hold.
The findings above retain the original review observations.

### Phase 1: Fix what users and learners see (P0)

1. **Partial** — Title template, per-page metadata, and an e2e uniqueness test (3.1, 3.7). The branch includes the title template and tutorial titles. The end-to-end test is deferred.
2. **Completed** — Skip link and `<main id>` target (3.1).
3. **Partial** — Add `'wasm-unsafe-eval'` to the CSP, user-facing search error copy, and an e2e search test against `next start` (3.1). The branch includes the CSP fix and updated error copy. Search was verified in local production Chrome. The end-to-end test is deferred.

### Phase 2: Make the guardrails real (P1, platform)

1. **Completed** — `check:all` with `&&`, all project tests in CI, plus markdownlint, depcruise (fixed config) and size-limit in CI. `check:all` runs every check and reports aggregate failure. CI runs both unit suites, Markdown lint, dependency rules, and size-limit.
2. **Deferred** — Re-enable e2e against a production build. Delete `example.spec.ts`. Run axe on every MVH route. End-to-end work remains intentionally disabled in CI.
3. **Open** — Pin `packageManager` and `engines`, and align Docker to Node 24.
4. **Completed** — Decide library packaging (source-only or buildable), then fix the exports, deps and `private` flags. Both libraries are private source-only workspace packages.
5. **Partial** — Delete the dead code listed in 3.2, then turn knip's `exports` and `types` checks back on. The unused logger and stale auth configuration were removed. The remaining removals and Knip export/type checks are open.

### Phase 3: Production operations (P1, reliability and supportability)

1. **Open** — Set up Vercel Web Analytics on Hobby for page views. Use existing runtime logs for server-side troubleshooting. Defer dedicated error reporting and Web Vitals monitoring.
2. **Partial** — Remove pino from the client bundle; guard `sessionStorage`. Pino was removed. Storage guards are open.
3. **Open** — Add LICENSE, SECURITY.md and CODEOWNERS. Delete `Archive.zip`.
4. **Partial** — Rewrite `quality-checks.md`, the README env table and `.env.example`, and prune the backlog docs. The setup and quality docs were refreshed, and the infrastructure backlog was archived. The broader backlog review is open.
5. **Partial** — Write ADRs for the decisions this review raises: CSP posture, library packaging, demo indexing, AI crawler policy. Library packaging, demo indexing, and AI crawler policy are recorded. CSP hardening is deferred.

### Phase 4: Discoverability (SEO and AEO)

1. **Partial** — `metadataBase`, canonical URLs, Open Graph and generated OG images. `metadataBase` is configured. Canonicals and social metadata are open.
2. **Partial** — A sitemap generated from navigation data, with real `lastModified` dates. Navigation and criteria data drive the sitemap. Modification dates are omitted pending a reliable source.
3. **Open** — JSON-LD (`Course`, `TechArticle`, `BreadcrumbList`, `DefinedTermSet`).
4. **Completed** — Apply the demo-indexing and AI-crawler decisions, and add `llms.txt` if that is chosen. The demo group uses `noindex` and is excluded from the sitemap. Keep the existing crawler rules and skip `llms.txt`.
5. **Open** — Summary paragraphs, author and updated dates on tutorial pages.

### Phase 5: Hardening (P2)

1. **Open** — Single data source for issue instances, with an integrity test.
2. **Open** — Replace the JS header swap with CSS breakpoints. Memoise context values. Respect `prefers-reduced-motion`.
3. **Open** — Storybook uses the app's Tailwind config. Add a11y-ui stories and tests (Sidebar and Sheet keyboard and ARIA behaviour).
4. **Open** — Pin Actions to SHAs, add `pnpm audit` to CI, and enforce a coverage floor.

## 6. Decisions needed from the owner

| # | Decision | Options | Where |
|---|---|---|---|
| D1 | CSP inline-script posture | **Deferred** — Keep the current policy. Evaluate a stricter policy in report-only mode on a preview. | 3.4 |
| D2 | Library packaging | **Accepted** — Keep private, source-only workspace packages. | [ADR-002](decision-records/0002-private-source-workspace-packages.md) |
| D3 | Demo site indexing | **Accepted** — Apply `noindex` to the entire fictional clinic group and exclude it from the sitemap. | [ADR-003](decision-records/0003-demo-site-indexing.md) |
| D4 | AI crawler policy and `llms.txt` | **Accepted** — Keep the current crawler rules, allow training and search crawlers on public content, and skip `llms.txt`. | [ADR-004](decision-records/0004-ai-crawler-policy.md) |
| D5 | Observability vendor | **Accepted** — Use Vercel Web Analytics on Hobby for page views and defer paid monitoring. Setup is pending. | [ADR-005](decision-records/0005-vercel-web-analytics.md) |
| D6 | Pre-commit cost | **Accepted** — Keep formatting, lint, and full workspace typechecking in the pre-commit hook. Run `pnpm check:all` before opening a PR. | 3.3 |
| D7 | Is the issues API meant to be public? | **Accepted and completed** — Remove the unused public endpoint. Keep any future grading answer key private. | 3.4 |
| D8 | ADR location and naming | **Accepted and completed** — Use `docs/decision-records/NNNN-name.md` with sequential four-digit numbers. | [Decision record template](decision-records/template.md) |
