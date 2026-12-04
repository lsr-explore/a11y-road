# A11y Road UX critique and implementation backlog

## Product direction

Use the Maple Valley Health booking workflow to connect the Accessibility Playbook, the interactive demo, and the WCAG Criteria Map. Let a learner follow one patient task from requirements through implementation and testing. Give returning visitors direct paths to look up a criterion, inspect an example, or find guidance for their role.

The first implementation milestone is one complete booking exercise. Use it to validate how the resources work together before applying the same patterns across the other clinic workflows and criteria.

## Review scope

The review used six desktop screenshots and a live check of the landing links, Criteria Map search, demo entry, and Examples panel. Searching for “alt text” returned zero results. Opening Examples enabled all highlights in the tested state. Tutorial and criterion-detail observations came from screenshots. Keyboard behavior, screen reader behavior, responsive layouts, and browser Back remain to be verified.

## What works and what to improve

| Surface | Strength | Opportunity |
| --- | --- | --- |
| Landing page | The three destination cards make the main resources visible. The mockup and booking exercise give learners something concrete to do. | The destination cards and the Guide present two sets of choices. Lead with one guided activity and give direct access to the playbook, role guidance, and criteria lookup. The full-width Criteria Map card currently gives reference lookup substantial visual weight. |
| Accessibility Playbook | The seven phases show where accessibility work fits into delivery. The recurring Meet the Team scenario gives the phases a shared context. | Dense phase cards compete with the detailed sidebar. Put each phase’s outcome and first action on the overview. Move detailed acceptance criteria to phase pages. On lessons, use regular body text for longer scenario passages and put a relevant action near the story. |
| Criteria Map | The official titles, numbers, levels, and guideline groups support readers who already know WCAG. | Support search by common term, component, or task. Show a concrete clinic example on each result where available so the page delivers on its promise to connect criteria to workflows. |
| Criterion detail | The hero image, provider portraits, and results chart show how one criterion applies in different contexts. W3C links support deeper reading. | The guideline heading dominates the specific criterion, and several examples share one instruction paragraph. Give the criterion a prominent heading at its deep link. Pair every example with its own action, expected result, and link. |
| Demo and Examples panel | The fictional clinic gives accessibility barriers practical consequences. The panel connects elements, user impact, and criteria. | Make A11y Road controls visually distinct from clinic navigation. Highlight the selected example during inspection. During a challenge, let the learner attempt the task before showing the answers or all outlines. |

## Entry points and learner goals

| Learner goal | Entry action | First useful outcome |
| --- | --- | --- |
| I’m new to accessibility | Try the booking challenge | Experience one barrier and explain what changes when the fix is enabled. |
| I want to practice requirements or testing | Draft requirements or test a clinic task | Write an observable acceptance condition or document a finding, then compare it with a worked example. |
| I want to know what to do in my role | Find guidance for my role | Identify a decision I own, the artifact I produce, and who uses it next. |
| I need to fix an element or understand a criterion | Search the Criteria Map | Find an example, implementation guidance, and a way to verify the result. |

## Content for each surface

| Surface | Show first | Provide on demand |
| --- | --- | --- |
| Demo example card | Element name, one observable task, “Jump to example,” and a compact criterion reference. | Reveal the barrier, who it affects, and what the learner should observe with the fix enabled. Link to detailed implementation guidance. |
| Criteria Map result | Official number, title, level, a plain-language summary, and one or two example names where available. | Open criterion detail or link directly to an implemented example. Indicate accurately when an example is documented or planned. |
| Criterion detail | Criterion title and level, user impact, where it applies, and a concrete example to try. | Individual examples with expected results, design or implementation guidance, verification steps, applicable exceptions, and W3C references. |
| Playbook lesson | Scenario, delivery phase, and a decision someone on the team needs to make. | Show the requirement, design annotation, implementation, and test evidence as connected handoffs. |

### Worked example for 1.1.1 Non-text Content

- **Criteria Map.** Show “1.1.1 Non-text Content · Level A” with “Provider portraits” and “Results chart” as examples.
- **Demo card.** Ask the learner to listen to a provider card with a screen reader or inspect its accessible content. Does the portrait add information, or does it repeat the provider’s name immediately before or after the visible text?
- **Criterion detail.** Explain how to decide whether the portrait adds information in context. Give the results chart its own walkthrough. Have the learner locate the trend summary and retrieve a specific value from the data table.
- **Playbook.** Show who decides what the image conveys, how that decision is recorded in the design, and how a tester verifies the rendered result.

## P0 · Complete one booking journey

- [x] **01 · Orient learners on every entry page.** Use consistent resource labels across A11y Road. Distinguish platform navigation from clinic navigation visually and give the navigation regions distinct accessible names. Feature “Try the booking challenge” on Home and keep direct links to the playbook, role guidance, and criteria lookup. Add one contextual next action on deep-linked lessons, criterion details, and demo pages.
  - **Acceptance.** Someone who lands directly on any of those pages can identify where they are, what they can do next, and how to reach the related resources without returning to Home.

  - **Implementation.** Home leads with the booking challenge. The Playbook, Criteria Map, and clinic use consistent resource labels, and the clinic exposes independently named navigation regions on desktop and mobile. Lessons link to the provider example and role guidance.

- [x] **02 · Build the booking practice loop.** Start with a patient goal and a specific keyboard task. Have the learner try the workflow with barriers present and answer overlays off. Offer an optional hint and an observation reveal. Make it easy to repeat the same task with fixes enabled. Verify which booking behaviors actually differ before writing the prompts.
  - **Acceptance.** A learner can attempt, compare, reveal, and exit using the keyboard. The learning controls remain reachable when a clinic control illustrates a barrier. The current mode and the alternate action are clear. A mode change communicates the new state and preserves task context where feasible.

  - **Implementation.** The challenge compares missing-date feedback. Both modes show the same written message. Accessible mode returns keyboard focus to the date field, marks it invalid, associates the message, and exposes an alert. The mode switch keeps the current form state.

- [x] **03 · Implement the requirements checklist as an exercise.** Reuse the existing mockup as the planning entry to the booking scenario. Let learners draft or jot down requirements before revealing the team’s examples. Start with a small set covering the appointment action, visible focus, missing-date feedback, and one applicable image or heading decision. Give each example a user need, an observable acceptance condition, a verification step, and a link to the relevant element or criterion.
  - **Example acceptance condition.** Submitting without a date identifies the date field and tells the user what they need to enter.
  - **Acceptance.** The learner can attempt the exercise before revealing answers, compare a reasonable alternative with the worked example, and open the exact demo or criterion from each relevant item. The exercise works without an account.

  - **Implementation.** Four prompts use the existing mockup and offer on-page notes and individual worked examples. Notes are temporary and require no account.

- [x] **04 · Make the Criteria Map searchable by everyday terms.** Extend existing search with curated terms such as “alt text,” “focus ring,” “form error,” and “booking button.” Rename “Map group” to “Guideline” if it continues to filter by guideline. Show example queries and offer a recovery action when there are no results. Surface actual example names and preserve query and filter context when users return from a detail page.
  - **Acceptance.** “Alt text” surfaces 1.1.1, official criterion numbers still work, and links to implemented examples take the learner to the intended element. Returning to the map restores the relevant search context.

  - **Implementation.** Common terms and example names are searchable. Search and filters are stored in the URL. Browser Back and the criterion page’s map link restore them. Results link to up to two existing examples and identify entries without a linked example.

- [x] **05 · Make inspection selective.** Put the observation and jump action near the top of each example card. Move the full guideline hierarchy and technical detail into secondary content. When a learner follows a targeted example link, identify the selected card and element. Make all highlights an explicit inspection action. Pair outlines with matching text identifiers.
  - **Acceptance.** Keyboard users can open the panel, reach the selected example, return to the card, and close the panel. The panel and target remain reachable on narrow or zoomed layouts. The challenge keeps answers hidden until the learner chooses to reveal them.

  - **Implementation.** Opening Examples starts with zero highlights. Pilot deep links open the matching card and highlight its element. Jump moves focus to a target, and Escape from that target returns focus to its card. Technical details and observations are disclosed on demand.

## P1 · Extend the proven patterns

- [x] **06 · Add role entry points to the Playbook.** Use the same Meet the Team scenario for all four roles. Product defines the user outcome and acceptance conditions. UX documents the intended interaction and content. Development implements the agreed behavior. Testing records expected versus observed results.
  - **Acceptance.** Each role has a direct entry point, a sample artifact, and a link to the adjacent handoff. Readers can use role guidance alongside the delivery phases.

  - **Implementation.** The Playbook links directly to Product, UX, Development, and Testing. Each role has a provider-directory decision, an example artifact, and a link to its handoff.

- [x] **07 · Pilot the criterion-detail layout.** Start with 1.1.1 and one booking criterion tied to a verified demo behavior. Reuse the existing anchored routes if they orient the learner to the relevant criterion. Remove redundant numbering and give each example its own instructions, expected result, and link.
  - **Acceptance.** A developer can use the detail to make an implementation decision. A tester can independently verify the expected behavior. An example offers a return path to its criterion.

  - **Implementation.** Existing criterion anchors show the criterion title and level prominently. The 1.1.1 and 3.3.1 pilots give each example an individual task, expected result, and launch link. Pilot inspection cards link back to criterion guidance.

- [ ] **08 · Refine visual hierarchy and expand coverage.** Simplify the playbook overview, test long titles in compact map results, and make learning controls recognizable within the clinic. Check both themes and make example outlines distinguishable from keyboard focus. Extend the patterns to a second workflow after observing people use the booking pilot. Keep the full criterion inventory searchable with accurate example availability.
  - **Acceptance.** The primary action is easy to locate on each surface. The layout and controls remain usable across themes, narrow viewports, and browser zoom.

  - **Partial.** Phase cards show the outcome and first step. Phase checklists moved to individual lessons. Learning controls have their own visual treatment, and inspection outlines use a dashed style. The booking pilot passed narrow-layout and zoom checks. Expansion to a second workflow is pending observation with learners.

## Validate before expanding

Run these tasks from the specified entry pages without pointing participants to the right control.

| Starting point | Task | Evidence to capture |
| --- | --- | --- |
| Home | Start a beginner activity and explain who benefits from one change. | First click, unassisted completion, and the learner’s explanation. |
| Demo deep link | Find a barrier and verify the fix. | Whether the learner distinguishes clinic controls from learning controls and can describe expected versus observed behavior. |
| Playbook lesson | Find an action for your role and follow it to an example. | Whether the learner can identify their artifact and the next handoff. |
| Criteria Map | Search for “alt text,” find a concrete example, and locate implementation and test guidance. | Search success, correct example selection, and ability to return to the results. |

Verify direct links, browser Back, keyboard-only use, focus visibility and return, one screen reader, narrow layouts, browser zoom, and both themes. The booking pilot is ready to extend when learners can complete the journey and explain one specific patient impact and the requirement or test that addresses it.

### Pilot verification

- The production build, formatting, lint, type checking, and stylesheet lint passed.
- All 32 unit tests and 83 Chrome end-to-end tests passed. The suite covers the keyboard booking comparison, example focus and return, and Criteria Map navigation.
- Chrome smoke checks covered direct entry, browser Back, role handoffs, and 320 CSS-pixel layouts in light and dark themes. The pilot routes and example jump also passed at 400% browser zoom.
- Manual screen-reader testing and observation with learners are pending. Use the tasks above to check what a screen reader announces and whether learners can explain the patient impact without prompting before extending the pilot.
