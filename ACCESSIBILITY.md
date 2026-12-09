# Accessibility at A11y Road

A11y Road uses [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/) as its design
and testing target. Evaluate complete tasks, including navigation, validation,
error recovery, and confirmation. This target guides development and review.

## Preserve the teaching examples

The Playbook, challenge instructions, demo controls, and Accessible mode should
support the people using them. Broken mode in Maple Valley Health contains
intentional barriers for learners to investigate. When changing a demo example,
verify both modes and check that the intended barrier and accessible behavior
are still evident. Use the [accessibility issue workflow](docs/a11y-workflow.md)
to update the issue registry and keep the example and its explanation in sync.
Use fictional details in demo forms.

## Build and review changes

- Agree on the user task, acceptance criteria, and recovery behavior with the
  people designing, building, and testing the change.
- Start with semantic HTML and reuse the [shared UI components](libs/a11y-ui/src/components/ui)
  when they fit. Give controls visible labels where practical, keep visible
  wording in their accessible names, and distinguish repeated actions by their
  target. Check custom widgets against [ARIA in HTML](https://www.w3.org/TR/html-aria/)
  and the [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/).
- Keep keyboard focus visible and predictable. Check that skip links move focus,
  dialogs restore focus when dismissed, and sticky content leaves the focused
  element and its indicator in view, including at high zoom.
- Put instructions before the relevant fields. Check that error messages identify
  what to correct and that users can find the message, fix the error, and continue.
- Check text and control contrast, reflow, meaningful alternatives to images and
  media, and whether information still makes sense without relying on color alone.
- Ground AI-assisted changes in reliable sources. Check its suggestions against
  the relevant WCAG criteria, [WAI-ARIA](https://www.w3.org/TR/wai-aria/), and the
  project's component guidance. Verify the behavior in the browser.

## Verify the affected journeys

1. Run the relevant checks in the [quality checks guide](docs/development/quality-checks.md).
   Add or update tests when behavior changes. Where useful, scan the rendered UI
   and affected states with axe and use role and accessible-name queries to
   verify controls and interactions.
2. Walk through the affected task with a keyboard. Check entry and exit points,
   visible focus, and recovery from an error. When the change affects what
   assistive technology reads, verify names, state changes, and announcements
   with a screen reader.
3. For layout changes, check text at 200% zoom and reflow at 320 CSS pixels wide
   or equivalent 400% zoom. Try the affected controls with a short viewport if
   sticky content or scrolling regions are involved.
4. Run `pnpm check:all` before opening a pull request. Record the states checked,
   the browser and assistive technology used, and any gaps. Include before-and-after
   screenshots for UI changes.

## Report an accessibility barrier

Use the [contributing guide](CONTRIBUTING.md#report-a-barrier-or-suggest-an-improvement)
to report a barrier. Include the page, task, what happened, and steps to reproduce
it. For the Maple Valley Health demo, include the mode. Include your browser and
assistive technology if relevant, and remove personal or medical information.
