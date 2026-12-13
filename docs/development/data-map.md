# Maple Valley Health data map

The demo uses a shared issue registry for the Examples panel and the
Accessibility Issues Summary. The Accessible/Broken toggle controls which
implementation the page renders and which explanation the panel shows.

## Where the data lives

| Data | Source | Used by |
| ---- | ------ | ------- |
| Accessibility mode | `A11yModeProvider` in `libs/a11y-kit`. The clinic defaults to Broken and uses `a11y-kit-mode` in session storage. The booking challenge uses `a11y-road-booking-challenge-mode`. If storage fails, mode changes still work in memory. | Demo banner, annotated components, and issue cards |
| Page IDs, names, routes, and aliases | `apps/a11y-road/src/data/page-metadata.ts` | Examples toggle, Examples panel, and summary filters |
| Issue definitions | `issueDefinitions` in `apps/a11y-road/src/data/issues-registry.ts` | Reusable WCAG criteria, descriptions, affected users, and testing methods |
| Issue instances | `issueInstances` in the same file | Page-specific examples linked to a definition by `issueId`. Each instance has a page ID, an element label, a description of the issue, and an optional explanation of the fix. |
| Mounted example elements | `A11yDemo` registers a wrapper ref by instance ID. Example markup supplies `data-a11y-name` where available. | Examples panel highlighting and scrolling |

## From page to example

1. The demo banner updates the mode context when a learner switches between
   Accessible and Broken. `A11yDemo` renders the matching variant when it owns
   both variants. A parent component can also read the mode and supply markup
   to `A11yDemo` as children.
2. The Examples panel maps the current route to a page ID and calls
   `registry.getResolvedByPage(page.id)`. Each result joins an issue instance
   with its definition. Aliases let related routes share examples, such as the
   provider edit route and the main booking page.
3. Each issue card uses the current mode to explain the issue or its fix. The
   panel uses instance labels to place numbered highlights on matching
   `data-a11y-name` elements. When scrolling to an example, a card can fall
   back to its registered wrapper if the named element is unavailable.

The summary at `/maple-valley-health/a11y-summary` reads the same registry on
the server. It shows counts by issue type and a filterable, sortable table of
documented instances across the demo.

For instructions on adding or updating an example, see the
[accessibility issue workflow](../a11y-workflow.md).

## WCAG source data

The local [WCAG 2.2 JSON snapshot](../../apps/a11y-road/src/data/sources/wcag2-2.json)
comes from the W3C’s [WCAG JSON publication](https://github.com/w3c/wcag/tree/main/11ty/json#readme).
It contains the structure and text of
[Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
and links to [Techniques for WCAG 2.2](https://www.w3.org/WAI/WCAG22/Techniques/).
Keep the downloaded snapshot intact.

Run `pnpm wcag:generate` after refreshing the snapshot. The command extracts
the small criteria index used by the map and Examples panel. The app loads that
index instead of the full snapshot. The authored criterion mappings and demo
issue descriptions live in separate files.
