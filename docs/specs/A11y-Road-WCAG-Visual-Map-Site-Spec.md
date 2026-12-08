# A11y Road: WCAG 2.2 Visual Map Site Specification

**Status:** Active specification, updated November 30, 2026

**Previous version:** [Archived implementation brief](../archive/A11y-Road-WCAG-Visual-Map-Site-Spec.md)

**Companion:** [Implementation tasks](tasks.md)

**Scope:** WCAG 2.2, all 86 currently applicable success criteria, Levels A, AA, and AAA

## 1. Product goal

Build an interactive learning site that maps WCAG success criteria to specific elements and behaviors in a fictional healthcare website, Maple Valley Health. The experience should help people:

1. Review a design and identify accessibility requirements before implementation.
2. Explore an intentionally inaccessible version and practice finding barriers with real browser and assistive technology tools.
3. Use the accessible version to experience the same tasks and workflows.
4. See how a page element or behavior connects to WCAG principles, guidelines, success criteria, levels, techniques, and user needs.

This is a learning and reference tool. Clearly distinguish between a visible example or test prompt, an observed failure in the deliberately broken mode, an accessible implementation pattern, and a success criterion that applies only when a particular media type, feature, or condition exists.

A criterion can map to multiple examples, and an example can involve multiple criteria. Each mapping must explain why it applies and whether it is primary or conditional.

## 2. Audiences and learning goals

Support product managers, UX and content designers, developers, testers, and people studying WCAG.

Offer optional role prompts without changing WCAG requirements:

- **Product:** identify user goals, risk, acceptance criteria, and when content or time limits need alternatives.
- **UX/content:** identify information, instructions, interaction patterns, and user needs.
- **Development:** identify semantics, names, states, relationships, keyboard behavior, and responsive behavior.
- **Testing:** identify test setup, steps, expected result, observed barrier, and evidence.

Do not describe a community icon as a definitive WCAG mapping. Use “people who may benefit” and allow multiple user-need tags for one criterion.

## 3. Page inventory and current milestone

The clinic home, team, booking, and check-in routes are implemented. The visual-map, print, activity, and example requirements below describe the broader roadmap. Authentication, the mock portal, timing exercises, and browser-local learning notes remain deferred.

| Route / page | Purpose |
|---|---|
| / | A11y Road landing page. Introduce the learning lab and link to the demo and criteria map. |
| /maple-valley-health | Healthcare home with services, contact and appointment information, and links to the team and check-in pages. |
| /maple-valley-health/test-results | Fictional lab results with a labeled chart, trend summary, and equivalent data table. |
| /maple-valley-health/book | Start a fictional booking by selecting a provider, date, and time. Keep the date validation comparison. |
| /maple-valley-health/book/contact-details | Select a fictional sample contact and read the appointment instructions. Compare labels, keyboard focus, and error identification and announcement. |
| /maple-valley-health/book/review | Review provider, date and time, and sample contact details. Compare repeated Edit names and focus after Cancel. |
| /maple-valley-health/book/edit/[section] | Edit one section on its own page. Supported sections are `provider`, `date-and-time`, and `contact-details`. |
| /maple-valley-health/book/confirmation | Booking confirmation with asynchronously announced status and a clear summary. |
| /portal (deferred) | Planned mock sign-in and session examples for authentication, timeout, and re-authentication. Use synthetic data. |
| /maple-valley-health/team | Provider directory. |
| /maple-valley-health/book/variations/[group] | Booking examples in separate tabs for appointment time, appointment details, and form navigation. |
| /maple-valley-health/check-in | Patient arrival instructions with language, reading, and display examples. |
| /maple-valley-health/check-in/variations | Motion and flash variations for check-in displays. |
| /maple-valley-health/check-in/variations/media | Audio and video variations for check-in directions. |
| /tutorial/time-based-media | Playbook implementation guidance and embedded videos for reviewing captions, transcripts, and sign-language interpretation. |
| /criteria-map | Searchable overview of all 86 criteria, grouped by Principle and Guideline. Include filters for level, role lens, and user need. |
| /criteria-map/[map-id] | Data-driven visual map views. Use the same page-map template for the 20 map groups listed below. |
| /maple-valley-health/getting-started | Guide to the Maple Valley Health examples and learning controls. |
| /tutorial | Accessibility workflow tutorial. |

### Home and Booking behavior

- The Our Team menu link opens `/maple-valley-health/team`, a provider directory. Legacy team URLs, including old add and edit URLs, redirect to the directory.
- Booking is the demo’s only form. Both old Contact URLs redirect to `/maple-valley-health#contact`, which links to sample booking. Use fictional provider and contact choices throughout the flow.
- Review shows visible **Edit** links beside Provider, Date and time, and Contact details. Accessible mode exposes the names **Edit provider**, **Edit date and time**, and **Edit contact details**. Broken mode exposes **Edit** for each link. The edit pages are reachable from review.
- Cancel discards the edits for that section and keeps the rest of the booking. Accessible mode restores focus to the initiating link. Broken mode sends focus to the review heading. The review cards ask learners to compare names in a screen reader’s links list and test Cancel with the keyboard.
- Keep Guide, Playbook, and Criteria Map available from navigation. Keep the Broken and Accessible switch available in the demo.

### Examples panel

Preserve `data-a11y-name` annotations and match the on-page labels to the example card titles. Each highlight checkbox controls its own card. The bulk checkbox shows a mixed state when some examples are highlighted. Enabling an individual highlight scrolls to its target when present. Keep the WCAG text collapsible, with links to the W3C standard and Understanding pages opening in new tabs.

Keep the fictional site and learning tools visually related, while making their purposes clear. The intentionally broken mode must be labeled as a learning example so its barriers are not mistaken for recommended patterns.

### Visual map groups

The interactive site should have one index and 20 data-driven map views. A selected criterion opens a detail panel on its map view; it does not require a separately authored page.

| Map ID | Principle / Guideline | Criteria on this map | Main example page or behavior |
|---|---|---|---|
| p1-g11 | 1. Perceivable · 1.1 Text Alternatives | 1.1.1 | Home hero, provider portraits, meaningful and decorative icons |
| p1-g12-media | 1. Perceivable · 1.2 Time-based Media A | 1.2.1–1.2.5 | Check-in variations: prerecorded and simulated live examples |
| p1-g12-media-plus | 1. Perceivable · 1.2 Time-based Media AAA | 1.2.6–1.2.9 | Sign-language, extended-description, full-alternative, and live-audio examples |
| p1-g13 | 1. Perceivable · 1.3 Adaptable | 1.3.1–1.3.6 | Booking form, content structure, responsive orientation, input purpose |
| p1-g14-visual | 1. Perceivable · 1.4 Distinguishable | 1.4.1–1.4.5 | Home, booking, and content presentation: color, audio control, contrast, resize, text images |
| p1-g14-presentation | 1. Perceivable · 1.4 Distinguishable | 1.4.6–1.4.9 | High contrast and visual presentation examples, including AAA cases |
| p1-g14-responsive | 1. Perceivable · 1.4 Distinguishable | 1.4.10–1.4.13 | Reflow, component contrast, text spacing, hover/focus content |
| p2-g21 | 2. Operable · 2.1 Keyboard Accessible | 2.1.1–2.1.4 | Booking controls, dialogs, and optional character shortcut example |
| p2-g22-time | 2. Operable · 2.2 Enough Time | 2.2.1–2.2.6 | Appointment hold, carousel, portal timeout, interruptions |
| p2-g23-motion | 2. Operable · 2.3 Seizures and Physical Reactions | 2.3.1–2.3.3 | Static storyboard examples and reduced-motion interaction |
| p2-g24-navigation | 2. Operable · 2.4 Navigable | 2.4.1–2.4.4 | Skip link, page title, focus order, repeated provider links |
| p2-g24-headings | 2. Operable · 2.4 Navigable | 2.4.5–2.4.9 | Multiple ways, labels, focus visibility, location, link purpose |
| p2-g24-focus | 2. Operable · 2.4 Navigable | 2.4.10–2.4.13 | Section headings, focus not obscured, focus appearance |
| p2-g25-pointer | 2. Operable · 2.5 Input Modalities | 2.5.1–2.5.4 | Appointment calendar and equivalent pointer/motion/voice controls |
| p2-g25-targets | 2. Operable · 2.5 Input Modalities | 2.5.5–2.5.8 | Target size, concurrent input, drag alternative |
| p3-g31 | 3. Understandable · 3.1 Readable | 3.1.1–3.1.6 | Health content, language changes, terminology and pronunciation |
| p3-g32 | 3. Understandable · 3.2 Predictable | 3.2.1–3.2.6 | Navigation, form behavior, consistent help, requested changes |
| p3-g33-errors | 3. Understandable · 3.3 Input Assistance | 3.3.1–3.3.4 | Booking form errors, instructions, suggestions, review/confirmation |
| p3-g33-auth | 3. Understandable · 3.3 Input Assistance | 3.3.5–3.3.9 | Contextual help, repeat entry, mock authentication |
| p4-g41 | 4. Robust · 4.1 Compatible | 4.1.2–4.1.3 | Custom appointment controls and dynamic status messages |

### Print and portrait layout

Design map views for portrait reading and printing. Use a readable page title and Principle/Guideline breadcrumb, a page crop or interaction storyboard with numbered markers, and criterion notes that follow the markers. Avoid shrinking a full long webpage to fit the paper.

Target a print body size of at least 12 pt. Limit a printed sheet to about three or four detailed criterion notes; split a map group across print pages when necessary. This yields an estimate of **28 portrait map sheets plus one overview/index sheet**. The interactive site can retain 20 map views and let the learner open criteria in a side panel. Print page count is an estimate and should be adjusted after a real-size print review.

Planning estimate for the print splits:

| Principle | Print-sheet estimate | Split basis |
|---|---:|---|
| 1. Perceivable | 10 | 1.1: 1; 1.2: 3; 1.3: 2; 1.4: 4 |
| 2. Operable | 10 | 2.1: 1; 2.2: 2; 2.3: 1; 2.4: 4; 2.5: 2 |
| 3. Understandable | 7 | 3.1: 2; 3.2: 2; 3.3: 3 |
| 4. Robust | 1 | 4.1: 1 |
| **Map sheets** | **28** | About three or four criterion notes per printed sheet |
| Overview/index | 1 | One additional sheet |

## 4. Shared criterion map behavior

### Overview page

- Display all 86 success criteria grouped under the four Principles and 13 Guidelines.
- Show SC number, exact title, conformance level, and whether an example is mapped.
- Offer filters for A / AA / AAA, user need, page or workflow, and role lens.
- Include a clear “all criteria” view; filters must not hide the only way to find a criterion.
- Show the total number of criteria currently visible after filtering.

### Map view

- Show a screenshot crop, page section, state sequence, or interaction storyboard relevant to the selected group.
- Put numbered, keyboard-accessible markers on example locations. Markers must not rely on color alone.
- Pair every marker with a note containing the SC number, exact title, level, Principle, Guideline, brief explanation, and “people who may benefit” tags.
- Selecting a marker or note selects the same criterion, highlights the relevant region, and opens its detail panel.
- Support multiple markers for one SC and multiple SC links from one target when justified.
- If a criterion concerns markup, timing, motion, focus, or responsive behavior, label the marker as a test location/state. Do not imply a screenshot proves it passes or fails.
- On narrow screens, present the page crop first and the criterion notes after it or in an accessible drawer. Keep the notes available without requiring the user to follow visual connector lines.

### Criterion detail panel

For each SC, include:

1. Exact WCAG 2.2 number, title, level, Principle, and Guideline.
2. A concise plain-language summary, clearly labeled as an explanation rather than normative wording.
3. The mapped Maple Valley Health page, component, or behavior.
4. Primary mapping and conditional/related criteria, with a short rationale for each.
5. “What to look for” and “How to test” steps.
6. A broken example and corrected example where practical.
7. Techniques from the W3C Quick Reference grouped as sufficient, advisory, and failures. Treat techniques as informative implementation guidance, not as the success criterion itself.
8. User-need tags using cautious language such as “may benefit.”
9. Links to the W3C Quick Reference and Understanding page for the SC.

### Findings and learning modes

The demo currently provides the Broken and Accessible comparison. The planned activity selector below describes a later expansion.

1. **Plan from a mockup:** Show a design before implementation. Let learners note requirements or select likely criteria. Keep answer mappings hidden until requested or until the learner submits a pass. Then reveal the related criteria and rationale.
2. **Find barriers:** Show the intentionally broken implementation. Give a user task, such as finding a provider or booking an appointment. Encourage use of real keyboard navigation, browser zoom, screen reader, contrast tools, and other testing tools. Let the learner record the observed barrier, target, steps, and candidate SC.
3. **Experience the accessible version:** Keep content and task flow consistent with the broken version, but use the corrected implementation. Let learners compare the interaction and see which changes support access.
4. **Explore the criteria map:** Make the map available as a reference at any time, with the marker-to-note behavior described above.

Do not claim that the site simulates a disability or replaces a real assistive technology. Provide short setup and test instructions; learners should operate their own browser and assistive technology.

### Progress and privacy

The current demo uses synthetic data and requires no account. Browser-local notes and progress features are deferred. Future progress requirements follow.

- Store optional learning progress locally in the browser.
- Let users download their progress as a JSON or human-readable file.
- Include a clear reset control and explain that reset clears local progress.
- Keep the demo’s fictional patient and provider data synthetic.

## 5. Time-based media examples

Place the videos on the Accessibility statement under a section titled “Time-based media examples.” Add a visible transcript or media-alternative link near each player when available. Give each embedded player a descriptive title; do not autoplay. Provide a direct YouTube link as a fallback if embedding is unavailable.

User-provided examples:

- Video with captions/transcript reported by the user: [YouTube video FWvRs9nqGt0](https://www.youtube.com/watch?v=FWvRs9nqGt0)
- Video with a sign-language interpreter reported by the user: [YouTube video MRy2-eheMGw](https://www.youtube.com/watch?v=MRy2-eheMGw)

The site CSP allows `https://www.youtube-nocookie.com` as its frame source. Both embeds played in Chrome during milestone verification. The direct YouTube links provide an alternative when an embed is unavailable.

Before assigning SC pass/fail status, inspect the actual video and verify caption accuracy, transcript completeness, meaningful visual information, audio-description availability, and sign-language language/coverage. A player showing a captions control does not prove captions are accurate. A transcript limited to spoken words may not be a complete media alternative. Sign Language 1.2.6 is Level AAA; its absence alone does not mean the video fails an A/AA target.

Add small local or authored examples for media types the supplied videos do not cover:

- Prerecorded audio-only clip with an equivalent text alternative.
- Prerecorded video-only clip with an equivalent alternative or audio track.
- A clearly labeled simulated live-captioning example; do not present prerecorded captions as live.
- Prerecorded video with audio description.
- Extended audio-description storyboard for the conditional case where existing pauses are insufficient.
- Complete media alternative that includes meaningful visual and spoken information.
- Simulated live audio-only content with an equivalent live text alternative.

The live examples may be scripted demonstrations; do not create a real streaming service. For 1.2.7, teach the condition and use a storyboard or safe clip rather than claiming every video requires extended audio description.

## 6. Safety and accuracy requirements

- The accessible mode must itself be accessible. All mode switches, markers, drawers, filters, and finding forms must work with keyboard and assistive technology.
- The panel must not obscure the currently focused item. Restore focus appropriately when dialogs/drawers close.
- Do not use color as the only status, selection, or severity indicator.
- Do not include real or animated flashing content that could trigger seizures. Teach 2.3.1 and 2.3.2 with static frames, a non-moving storyboard, or an evaluator explanation.
- Keep any intentional barrier clearly identified as a learning fixture. Avoid exposing users to harmful content or trapping them in a barrier.
- Make the reduced-motion behavior demonstrable without requiring motion-sensitive users to experience an animation.
- Avoid real patient information, account access, or medical claims.
- Clearly distinguish normative WCAG text from the site’s interpretation and examples.
- A user-need mapping is educational context, not a claim that only one population benefits.

## 7. WCAG 2.2 success-criterion mapping

The table maps every success criterion to a representative example target. Examples are teaching fixtures, not blanket conformance conclusions. Some mappings are conditional on the feature being present or on the specific implementation. Use the W3C WCAG 2.2 JSON and Quick Reference for canonical titles, levels, Principle/Guideline relationships, and technique links.

### Principle 1 — Perceivable

#### Guideline 1.1 — Text Alternatives

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 1.1.1 | A | Non-text Content | Home hero photo and provider portraits with meaningful alternatives. Decorative backgrounds and images are ignored by assistive technology. |

#### Guideline 1.2 — Time-based Media

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 1.2.1 | A | Audio-only and Video-only (Prerecorded) | Accessibility media section: podcast with equivalent text; silent instructional clip with an equivalent text alternative or audio track. |
| 1.2.2 | A | Captions (Prerecorded) | Prerecorded synchronized video with accurate, synchronized captions including relevant non-speech audio. |
| 1.2.3 | A | Audio Description or Media Alternative (Prerecorded) | Video with meaningful visual details plus audio description or a complete text media alternative. |
| 1.2.4 | AA | Captions (Live) | Clearly labeled simulated live health Q&A with live-caption text appearing during the event. |
| 1.2.5 | AA | Audio Description (Prerecorded) | Prerecorded clinic/service demonstration with an optional audio-description track for visual information not spoken. |
| 1.2.6 | AAA | Sign Language (Prerecorded) | Prerecorded synchronized video with sign-language interpretation; include the user-provided interpreter example after verification. |
| 1.2.7 | AAA | Extended Audio Description (Prerecorded) | Storyboard where a video pauses to make room for audio description when normal pauses are insufficient. |
| 1.2.8 | AAA | Media Alternative (Prerecorded) | Complete text alternative for synchronized video, including dialogue and meaningful visual information. |
| 1.2.9 | AAA | Audio-only (Live) | Simulated live audio-only briefing with an equivalent live text alternative or transcript method. |

#### Guideline 1.3 — Adaptable

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 1.3.1 | A | Info and Relationships | Heading structure, service groups, booking labels, fieldsets, required state, and form relationships. |
| 1.3.2 | A | Meaningful Sequence | Reading order of provider details, service cards, and the multi-step booking review. |
| 1.3.3 | A | Sensory Characteristics | Appointment instructions that identify a time slot by more than position, shape, color, or sound alone. |
| 1.3.4 | AA | Orientation | Booking and portal screens in portrait and landscape without restricting orientation. |
| 1.3.5 | AA | Identify Input Purpose | Contact fields with appropriate programmatic autocomplete purpose tokens. |
| 1.3.6 | AAA | Identify Purpose | Programmatically identifiable purposes for common interface components, such as navigation, search, and appointment actions. |

#### Guideline 1.4 — Distinguishable

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 1.4.1 | A | Use of Color | Appointment availability and current navigation indicated by text, shape, or other cues in addition to color. |
| 1.4.2 | A | Audio Control | Media example with audio that starts automatically and a visible, keyboard-operable way to stop or control it. |
| 1.4.3 | AA | Contrast (Minimum) | Active appointment call-to-action and form text against their backgrounds; identify inactive-control exceptions accurately. |
| 1.4.4 | AA | Resize Text | Booking form and provider details at 200% text resize without loss of content or functionality. |
| 1.4.5 | AA | Images of Text | Clinic-hours or service graphic compared with equivalent real text; use text except where the criterion’s exceptions apply. |
| 1.4.6 | AAA | Contrast (Enhanced) | Text and images of text with contrast exceeding the Level AA minimum. |
| 1.4.7 | AAA | Low or No Background Audio | Media example with foreground speech and background music, with a low/no background audio option or appropriate mix. |
| 1.4.8 | AAA | Visual Presentation | Long health-information article checked for the criterion’s limits on line length, justification, line/paragraph spacing, and user-selectable foreground/background colors. |
| 1.4.9 | AAA | Images of Text (No Exception) | Promotional graphic with text rendered as an image, compared with a text-based version; explain the stricter AAA scope. |
| 1.4.10 | AA | Reflow | Booking page at narrow viewport/high zoom, with no two-dimensional scrolling except for content that requires it. |
| 1.4.11 | AA | Non-text Contrast | Calendar boundaries, input borders, selected states, and component graphics compared with adjacent colors. |
| 1.4.12 | AA | Text Spacing | Appointment instructions after increased line, paragraph, letter, and word spacing. |
| 1.4.13 | AA | Content on Hover or Focus | Provider-card tooltip or calendar help popover that is dismissible, hoverable, and persistent as required. |

### Principle 2 — Operable

#### Guideline 2.1 — Keyboard Accessible

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 2.1.1 | A | Keyboard | Complete booking, navigation, calendar, and modal tasks using keyboard alone. |
| 2.1.2 | A | No Keyboard Trap | Booking dialog or date picker that returns focus and allows keyboard exit. |
| 2.1.3 | AAA | Keyboard (No Exception) | Calendar or schedule interaction with every operation available from the keyboard. |
| 2.1.4 | A | Character Key Shortcuts | Optional shortcut demo showing single-character shortcuts can be turned off, remapped, or limited to focus. |

#### Guideline 2.2 — Enough Time

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 2.2.1 | A | Timing Adjustable | Appointment hold countdown with an accessible way to turn off, adjust, or extend the time limit when applicable. |
| 2.2.2 | A | Pause, Stop, Hide | Auto-advancing provider/testimonial carousel with pause/stop/hide controls. |
| 2.2.3 | AAA | No Timing | Booking task in which a time limit is not essential; compare a timed broken state with an untimed or adjustable accessible state. |
| 2.2.4 | AAA | Interruptions | Portal notification that can be postponed or suppressed except where interruption is essential. |
| 2.2.5 | AAA | Re-authenticating | Mock portal session expiry that preserves user-entered booking information after re-authentication. |
| 2.2.6 | AAA | Timeouts | Portal timeout warning and data-preservation behavior for inactivity that could cause data loss. |

#### Guideline 2.3 — Seizures and Physical Reactions

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 2.3.1 | A | Three Flashes or Below Threshold | Static storyboard explaining flash-rate/area evaluation; do not play hazardous flashing content. |
| 2.3.2 | AAA | Three Flashes | Static storyboard showing the stricter AAA criterion and test decision; do not add real flashing playback. |
| 2.3.3 | AAA | Animation from Interactions | Appointment panel animation with a reduced-motion setting or preference-respecting alternative. |

#### Guideline 2.4 — Navigable

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 2.4.1 | A | Bypass Blocks | Skip link bypassing repeated navigation and moving focus to main content. |
| 2.4.2 | A | Page Titled | Unique, descriptive document titles for Home, the booking steps, and Accessibility. |
| 2.4.3 | A | Focus Order | Logical focus order through booking steps, validation, and confirmation. Compare focus after Cancel from each review edit page. |
| 2.4.4 | A | Link Purpose (In Context) | Booking review Edit links and the programmatic context that identifies each section. |
| 2.4.5 | AA | Multiple Ways | Navigation, search, and site map or directory as multiple ways to find provider and service pages. |
| 2.4.6 | AA | Headings and Labels | Descriptive headings for the Home directory and form labels in Booking. |
| 2.4.7 | AA | Focus Visible | Visible keyboard focus on navigation, calendar cells, buttons, links, and map markers. |
| 2.4.8 | AAA | Location | Breadcrumbs or current-step indicator in the multi-step booking flow. |
| 2.4.9 | AAA | Link Purpose (Link Only) | Compare the accessible names of the three review Edit links in a screen reader’s links list. |
| 2.4.10 | AAA | Section Headings | Headings that divide long provider, services, and accessibility content into sections. |
| 2.4.11 | AA | Focus Not Obscured (Minimum) | Sticky header or criteria drawer checked to ensure focused elements are not entirely hidden. |
| 2.4.12 | AAA | Focus Not Obscured (Enhanced) | Same sticky header/drawer scenario checked against the enhanced focus visibility requirement. |
| 2.4.13 | AAA | Focus Appearance | Focus indicator example with sufficient visible area and contrast change. |

#### Guideline 2.5 — Input Modalities

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 2.5.1 | A | Pointer Gestures | Appointment calendar action that has a single-pointer alternative to multipoint/path gestures. |
| 2.5.2 | A | Pointer Cancellation | Booking action that completes on pointer-up and supports abort, undo, or correction. |
| 2.5.3 | A | Label in Name | “Book appointment” control whose accessible name includes its visible label. |
| 2.5.4 | A | Motion Actuation | Optional device-motion shortcut with an equivalent visible control and a way to disable motion actuation. |
| 2.5.5 | AAA | Target Size (Enhanced) | Large appointment slot buttons shown as the enhanced target-size example. |
| 2.5.6 | AAA | Concurrent Input Mechanisms | Booking remains usable with available pointer, keyboard, touch, and assistive input methods. |
| 2.5.7 | AA | Dragging Movements | Calendar appointment move/reorder with a non-dragging alternative. |
| 2.5.8 | AA | Target Size (Minimum) | Small help, close, and calendar controls compared with the minimum target-size and spacing requirement. |

### Principle 3 — Understandable

#### Guideline 3.1 — Readable

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 3.1.1 | A | Language of Page | Correct default language on each page. |
| 3.1.2 | AA | Language of Parts | Spanish phrase or quotation within otherwise English health content with its language identified. |
| 3.1.3 | AAA | Unusual Words | Medical term with a definition or glossary explanation. |
| 3.1.4 | AAA | Abbreviations | “PCP” or another abbreviation with expansion or explanation. |
| 3.1.5 | AAA | Reading Level | Complex patient instructions with a simpler version or supplemental explanation. |
| 3.1.6 | AAA | Pronunciation | Name or term with a pronunciation aid where pronunciation is needed to understand meaning. |

#### Guideline 3.2 — Predictable

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 3.2.1 | A | On Focus | Focus entering a date field does not unexpectedly open, submit, or navigate. |
| 3.2.2 | A | On Input | Selecting a provider or appointment time does not unexpectedly change context. |
| 3.2.3 | AA | Consistent Navigation | Same navigation order and placement across Home, Booking, and Accessibility. |
| 3.2.4 | AA | Consistent Identification | Consistent identification of booking actions across the flow. |
| 3.2.5 | AAA | Change on Request | Major context changes occur only after a user request or clear confirmation. |
| 3.2.6 | A | Consistent Help | A help or contact mechanism, where offered, appears in a consistent relative location across pages. |

#### Guideline 3.3 — Input Assistance

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 3.3.1 | A | Error Identification | Missing date or sample contact identified in text and associated with its booking control. |
| 3.3.2 | A | Labels or Instructions | Visible labels and instructions for date and sample contact before input is required. |
| 3.3.3 | AA | Error Suggestion | Correctable date or contact format error includes a useful suggestion. |
| 3.3.4 | AA | Error Prevention (Legal, Financial, Data) | Mock portal update to stored profile data, with a way to reverse, check, or confirm the change before it is finalized. |
| 3.3.5 | AAA | Help | Contextual help for complex booking or portal fields. |
| 3.3.6 | AAA | Error Prevention (All) | Review, confirmation, or reversal for all submitted data in the example flow. |
| 3.3.7 | A | Redundant Entry | Multi-step booking avoids asking the user to re-enter information already supplied. |
| 3.3.8 | AA | Accessible Authentication (Minimum) | Mock sign-in supports password managers and paste; no prohibited cognitive-function test. |
| 3.3.9 | AAA | Accessible Authentication (Enhanced) | Enhanced mock sign-in example with authentication alternatives that avoid cognitive-function tests. |

### Principle 4 — Robust

#### Guideline 4.1 — Compatible

| SC | Level | Success criterion | Representative mapped element or behavior |
|---|---|---|---|
| 4.1.2 | A | Name, Role, Value | Custom calendar/appointment selector exposes a programmatic name, role, state, and value. |
| 4.1.3 | AA | Status Messages | Booking success, validation summary, or saved-state message is announced without moving focus unnecessarily. |

WCAG 2.2 removed 4.1.1 Parsing as a success criterion. Do not count it among the 86 or present it as a current WCAG 2.2 requirement.

## 8. Data and content model

Use the W3C WCAG 2.2 JSON as the source for criterion identifiers, titles, levels, Principle/Guideline relationships, and technique references. Keep authored teaching mappings in a separate local data file so the source metadata and project examples can be maintained independently.

Each authored criterion record should include:

- **scId**
- **exampleIds** (one or more)
- **primaryMapping** and **relatedMappings**
- **mappingRationale**
- **pageRoute**
- **targetDescription**
- **exampleState** (planning, broken, accessible, responsive, media, or interaction)
- **userNeeds** (curated, multi-valued, phrased as possible benefit)
- **whatToLookFor**
- **testSteps**
- **fixSummary**
- **sourceLinks**

Use the criterion number as the stable key. Do not treat a technique ID as a substitute for an SC or infer that a particular technique is the only conforming solution.

## 9. Acceptance criteria

### Consolidation milestone

- Legacy Team and Contact URLs land on the corresponding Home sections. The Team link jumps to the provider directory from navigation.
- Both modes support keyboard operation through the sample booking. Accessible mode exposes contact validation and confirmation announcements. Verify the review link names and Cancel focus for each edit page in both modes.
- Highlight checkboxes act independently. The bulk checkbox reflects mixed selections. Enabling a highlight scrolls to its target, and the on-page label matches the card title.
- Both embedded players load under the site CSP and retain direct YouTube links. Playback verification and review of captions, transcripts, and interpretation are separate checks.

### Broader roadmap

- All 86 WCAG 2.2 success criteria appear exactly once in the overview, under the correct Principle and Guideline, with the correct title and level.
- Every SC has at least one representative page element or behavior in the mapping table/data.
- Each mapped example identifies whether it is visible in a screenshot, requires markup inspection, or requires an interaction/test state.
- The map supports A, AA, and AAA study without implying that the complete demo conforms at those levels.
- The four learning modes are available and distinguishable.
- Markers and criterion notes are synchronized and operable without a pointer.
- Criterion details include W3C technique links and explain that techniques are informative.
- “People who may benefit” tags distinguish, where relevant, blindness/screen-reader use, low vision/magnification, color-vision differences, Deaf/hard-of-hearing users, cognitive/learning needs, mobility/dexterity, speech, seizure/vestibular needs, and situational needs.
- The time-based media examples distinguish prerecorded from live, synchronized media from audio-only/video-only, and captions from transcripts, audio description, and sign-language interpretation.
- Portrait print output is readable at normal scale and paginates dense groups rather than shrinking the type.
- The site itself supports keyboard operation, screen readers, zoom/reflow, and the other accessibility requirements it teaches.

## 10. Source references

- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [WCAG 2.2 JSON](https://www.w3.org/WAI/WCAG22/wcag.json)
- [Intopia WCAG 2.2 map (PDF)](https://intopia.digital/wp-content/uploads/2023/12/Intopia-WCAG-2.2-Map-Landscape-version.pdf)
- [YouTube example FWvRs9nqGt0](https://www.youtube.com/watch?v=FWvRs9nqGt0)
- [YouTube example MRy2-eheMGw](https://www.youtube.com/watch?v=MRy2-eheMGw)
