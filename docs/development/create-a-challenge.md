# Create a challenge

Use a fictional product task to connect the Accessibility Playbook to a concrete
accessibility decision. The [booking challenge](../../apps/a11y-road/src/app/challenges/booking/page.tsx)
is a working example. It follows a patient who needs to recover from a missing
appointment date.

## Build the exercise

1. Add a route at `apps/a11y-road/src/app/challenges/<slug>/page.tsx`. Set the
   page title and description, then render the shared
   [`ChallengeTemplate`](../../apps/a11y-road/src/components/challenges/challenge-template.tsx).
2. Give the challenge a title, a brief written from the user's perspective, and
   at least one design mockup. Store the mockup in
   [`apps/a11y-road/public`](../../apps/a11y-road/public). Supply its path,
   dimensions, alt text, and caption. Put details essential to completing the
   task in the brief or prompt so learners can use the exercise without seeing
   the image.
3. Fill in `phases` for `foundation`, `ideation`, `design`, `implementation`,
   `automated-testing`, `manual-testing`, `feedback`, and `summary`. Each phase
   needs a short description, a prompt, an answer label, and a worked answer.
   Add an `activity` only when it helps the learner practise the task. The
   template supplies the headings, icons, accordion controls, and reveal
   behavior.
4. Give learners a task they can attempt before revealing the answer. Link to
   relevant Playbook guidance and Criteria Map entries where they help
   explain the decisions. Use fictional details for any interactive activity.
   If learners compare Broken and Accessible modes, preserve the intended
   barrier and verify the fix in Accessible mode.

## Make it discoverable

Add the route to the [Challenges overview](../../apps/a11y-road/src/app/challenges/page.tsx),
the Challenges menu in the [platform header](../../apps/a11y-road/src/components/layout/platform-header.tsx),
and the Challenges section of the [site map](../../apps/a11y-road/src/data/site-map.ts).
Link to the challenge from related learning material where it gives readers a
clear next step.

## Verify the exercise

- Open the challenge from the overview. Try expanding and collapsing phases and
  revealing a worked answer using only the keyboard. Check focus visibility,
  announced control names and state, and links to individual phases.
- Check text and controls in light and dark themes, at 200% zoom, and at a
  narrow viewport. When the challenge uses the demo, try the same task in both
  Broken and Accessible modes with sample data.
- Add tests for new interactions and learning flows. Follow the
  [traceability guide](../test-traceability-reports/README.md) for annotations,
  regenerate affected reports with `pnpm traceability:report`, and run
  `pnpm check:all` before opening a pull request.
