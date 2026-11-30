# Implementation tasks

The [visual map specification](A11y-Road-WCAG-Visual-Map-Site-Spec.md)
defines requirements and acceptance criteria. This list tracks complementary
work and items to verify. Keep visual-map features and example coverage in the
specification.

## Tutorial and navigation

- [ ] Ask an accessibility subject-matter expert to review the tutorial for
  technical accuracy and check that its walkthroughs match the current demo.
  Start with the User Research “Meet the Team” example and confirm that the
  activity fits the research stage the lesson teaches.
- [ ] Review the tutorial sidebar on desktop and mobile with a keyboard.
  Check independent scrolling, close-button focus visibility, and whether
  pages with children are easy to open and navigate. Record reproducible
  defects before scheduling fixes.
- [ ] Verify Pagefind on the next production deployment. Search for
  `contrast` and check that the results open the right sections. Check whether
  browser Back restores the query and results before adding a separate control.

## Public site and release

- [ ] Replace the About page’s generic GitHub link with the project repository
  URL and verify it works for visitors.
- [ ] Review site-level accessibility, contact, and privacy information
  separately from the fictional clinic’s accessibility page. When setting up
  [Vercel Web Analytics](../decision-records/0005-vercel-web-analytics.md),
  verify that the site’s privacy information reflects the page-view setup.
- [ ] Run a manual accessibility review of the public tutorial shell and
  search results with keyboard navigation, zoom, and a screen reader.
  Use the specification’s acceptance criteria for the demo and criteria map.

End-to-end automation remains deferred. See the
[engineering review](../engineering-review.md) for infrastructure and
maintenance decisions.
