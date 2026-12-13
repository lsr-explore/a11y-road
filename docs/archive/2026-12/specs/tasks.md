# Implementation tasks

The [visual map specification](A11y-Road-WCAG-Visual-Map-Site-Spec.md)
defines the teaching targets and acceptance criteria.

## W3C attribution

- [ ] Add W3C attribution and links to the original WCAG sources used on the Maple Valley Health demo site.
- [ ] Add W3C attribution and links to the original WCAG sources used in the tutorial.

Follow [W3C’s guidance on using WAI material](https://www.w3.org/WAI/about/using-wai-material/).

## WCAG demo examples

Complete each criterion by adding two states to the same example: a broken state
that demonstrates the barrier and an accessible state that preserves the task
and corrects it. Register a WCAG Examples side-panel card with instructions for
each mode, give the demo element a stable name and anchor, and link to the
example from the criterion card. Verify the card link, both modes, and the side
panel through the learner's workflow. Use static comparisons for flash hazards
and avoid creating a keyboard trap that prevents learners from leaving.

### New examples and demo links

#### 1.3 Adaptable

- [x] **1.3.3 Sensory Characteristics (A)**. Compare the morning appointment instruction. Check
  whether it identifies 9:00 a.m. by its label or relies on the position of the option.
- [x] **1.3.5 Identify Input Purpose (AA)**. Inspect the practice name and email fields for the
  name and email autocomplete tokens.
- [ ] **1.3.6 Identify Purpose (AAA)**. Programmatically identifiable purposes for common
  interface components, such as navigation, search, and appointment actions.

#### 1.4 Distinguishable — Audio and images of text

- [ ] **1.4.2 Audio Control (A)**. Media example with audio that starts automatically and a
  visible, keyboard-operable way to stop or control it.
- [x] **1.4.5 Images of Text (AA)**. Compare the bitmap notice with the same information in
  HTML. Test whether the visible words can be selected and resized as text.

#### 1.4 Distinguishable — Enhanced presentation

- [x] **1.4.6 Contrast (Enhanced) (AAA)**. Measure the contrast of the normal-size clinic-hours
  text in both modes. Compare each reading with the 7:1 Level AAA threshold.
- [x] **1.4.8 Visual Presentation (AAA)**. Compare paragraph alignment and spacing, then change
  both colors and double the text size.
- [x] **1.4.9 Images of Text (No Exception) (AAA)**. Compare the bitmap notice with the same
  information in HTML. Test whether the visible words can be selected and resized as text.

#### 1.4 Distinguishable — Hover and focus content

- [x] **1.4.13 Content on Hover or Focus (AA)**. Compare whether the notes help stays visible
  when hovered and can be dismissed with Escape.

#### 2.1 Keyboard Accessible

- [ ] **2.1.2 No Keyboard Trap (A)**. Booking dialog or date picker that returns focus and
  allows keyboard exit.
- [x] **2.1.3 Keyboard (No Exception) (AAA)**. Compare dragging the appointment with using the
  Move button by keyboard, click, or tap.
- [x] **2.1.4 Character Key Shortcuts (A)**. Press G while Provider help has focus, then repeat
  with focus on the practice time button.

#### 2.3 Seizures and Physical Reactions

- [x] **2.3.1 Three Flashes or Below Threshold (A)**. Use the static report to compare frequency
  and area against the Level A requirements.
- [x] **2.3.2 Three Flashes (AAA)**. Compare the two static timelines for a small-area flash
  scenario using the stricter AAA frequency limit.
- [x] **2.3.3 Animation from Interactions (AAA)**. Compare the card’s transition with a reduced-
  motion preference or the in-page animation setting.

#### 2.4 Navigable — Bypass blocks

- [ ] **2.4.1 Bypass Blocks (A)**. Skip link bypassing repeated navigation and moving focus to
  main content.

#### 2.4 Navigable — Multiple ways

- [ ] **2.4.5 Multiple Ways (AA)**. Navigation, search, and site map or directory as multiple
  ways to find provider and service pages.

#### 2.4 Navigable — Focus visibility and appearance

- [x] **2.4.11 Focus Not Obscured (Minimum) (AA)**. Activate Focus the 11:00 a.m. slot and check
  how much of the focused control remains visible below the sticky header.
- [x] **2.4.12 Focus Not Obscured (Enhanced) (AAA)**. Activate Focus the 11:00 a.m. slot and
  check how much of the focused control remains visible below the sticky header.
- [x] **2.4.13 Focus Appearance (AAA)**. Tab to Focus indicator practice and compare the area
  and contrast change of the blue outline in both modes.

#### 2.5 Input Modalities — Gestures, cancellation, and motion

- [x] **2.5.1 Pointer Gestures (A)**. Advance the schedule using a straight swipe, then compare
  with the single-click or tap alternative.
- [x] **2.5.2 Pointer Cancellation (A)**. Compare what happens when you press the practice slot
  button, move the mouse outside it, and release.
- [ ] **2.5.4 Motion Actuation (A)**. Optional device-motion shortcut with an equivalent visible
  control and a way to disable motion actuation.

#### 2.5 Input Modalities — Input methods and target size

- [x] **2.5.5 Target Size (Enhanced) (AAA)**. Measure the time controls in both modes and
  compare them with the 44 by 44 CSS pixel enhanced threshold.
- [x] **2.5.6 Concurrent Input Mechanisms (AAA)**. Click Morning with a pointer, then use the
  keyboard to choose Afternoon.
- [x] **2.5.7 Dragging Movements (AA)**. Compare dragging the appointment with using the Move
  button by keyboard, click, or tap.
- [x] **2.5.8 Target Size (Minimum) (AA)**. Compare the two closely spaced 18-pixel targets with
  the 24-pixel targets in Accessible mode.

#### 3.1 Readable

- [x] **3.1.2 Language of Parts (AA)**. Compare the Spanish check-in instruction in both demo
  modes. Inspect its language attribute or listen with a screen reader configured to switch
  languages.
- [x] **3.1.3 Unusual Words (AAA)**. Compare the definition of “ambulatory visit” in check-in.
- [x] **3.1.4 Abbreviations (AAA)**. Compare the first use of PCP in both demo modes. Check
  whether its full meaning is available in the surrounding sentence.
- [x] **3.1.5 Reading Level (AAA)**. Compare the formal notice with the plain-language version.
  Check whether the shorter version keeps the information needed to prepare for the visit.
- [x] **3.1.6 Pronunciation (AAA)**. Use the pronunciation aids to distinguish the two meanings
  of lead.

#### 3.2 Predictable

- [ ] **3.2.4 Consistent Identification (AA)**. Same icon and label identify the same
  provider/contact actions throughout the site.
- [x] **3.2.5 Change on Request (AAA)**. Compare what happens when you select a visit type, then
  request the review step explicitly.
- [ ] **3.2.6 Consistent Help (A)**. Help/contact route appears in a consistent relative
  location across pages.

#### 3.3 Input Assistance

- [x] **3.3.5 Help (AAA)**. Compare the contextual date instructions in the Booking form.
- [x] **3.3.7 Redundant Entry (A)**. Enter a fictional email, continue to review, and check
  whether it is filled in automatically.

### Existing linked examples to verify and complete

A link indicates a demo location. For each criterion below, verify the broken and
accessible states and the side-panel instructions, then add any missing pieces.
Prioritize the existing clinical media, Booking, Home, and Test Results examples.

#### Level A

- [ ] **1.1.1 Non-text Content**
- [ ] **1.2.1 Audio-only and Video-only (Prerecorded)**
- [ ] **1.2.2 Captions (Prerecorded)**
- [ ] **1.2.3 Audio Description or Media Alternative (Prerecorded)**
- [ ] **1.3.1 Info and Relationships**
- [ ] **1.3.2 Meaningful Sequence**
- [ ] **1.4.1 Use of Color**
- [ ] **2.1.1 Keyboard**
- [ ] **2.4.2 Page Titled**
- [ ] **2.4.3 Focus Order**
- [ ] **2.4.4 Link Purpose (In Context)**
- [ ] **2.5.3 Label in Name**
- [ ] **3.1.1 Language of Page**
- [ ] **3.2.1 On Focus**
- [x] **3.2.2 On Input (A)**. Compare what happens when you select a visit type, then request
  the review step explicitly.
- [ ] **3.3.1 Error Identification**
- [ ] **3.3.2 Labels or Instructions**
- [ ] **4.1.2 Name, Role, Value**

#### Level AA

- [ ] **1.2.4 Captions (Live)**
- [ ] **1.2.5 Audio Description (Prerecorded)**
- [ ] **1.3.4 Orientation**
- [ ] **1.4.3 Contrast (Minimum)**
- [ ] **1.4.4 Resize Text**
- [ ] **1.4.10 Reflow**
- [ ] **1.4.11 Non-text Contrast**
- [ ] **1.4.12 Text Spacing**
- [ ] **2.4.6 Headings and Labels**
- [ ] **2.4.7 Focus Visible**
- [ ] **3.2.3 Consistent Navigation**
- [ ] **3.3.3 Error Suggestion**
- [ ] **4.1.3 Status Messages**

#### Level AAA

- [ ] **1.2.6 Sign Language (Prerecorded)**
- [ ] **1.2.7 Extended Audio Description (Prerecorded)**
- [ ] **1.2.8 Media Alternative (Prerecorded)**
- [ ] **1.2.9 Audio-only (Live)**
- [ ] **1.4.7 Low or No Background Audio**
- [ ] **2.4.8 Location**
- [ ] **2.4.9 Link Purpose (Link Only)**
- [ ] **2.4.10 Section Headings**
- [ ] **3.3.6 Error Prevention (All)**

### Deferred portal, authentication, and timing examples

The spec defers this work. Each deferred example has the same two-mode,
side-panel, and criterion-link requirements when it is implemented.

- [ ] **2.2.1 Timing Adjustable (A)**. Appointment hold countdown with an accessible way to turn
  off, adjust, or extend the time limit when applicable.
- [ ] **2.2.2 Pause, Stop, Hide (A)**. Auto-advancing provider/testimonial carousel with
  pause/stop/hide controls.
- [ ] **2.2.3 No Timing (AAA)**. Booking task in which a time limit is not essential; compare a
  timed broken state with an untimed or adjustable accessible state.
- [ ] **2.2.4 Interruptions (AAA)**. Portal notification that can be postponed or suppressed
  except where interruption is essential.
- [ ] **2.2.5 Re-authenticating (AAA)**. Mock portal session expiry that preserves user-entered
  booking information after re-authentication.
- [ ] **2.2.6 Timeouts (AAA)**. Portal timeout warning and data-preservation behavior for
  inactivity that could cause data loss.
- [ ] **3.3.4 Error Prevention (Legal, Financial, Data) (AA)**. Mock portal update to stored
  profile data, with a way to reverse, check, or confirm the change before it is finalized.
- [ ] **3.3.8 Accessible Authentication (Minimum) (AA)**. Mock sign-in supports password
  managers and paste; no prohibited cognitive-function test.
- [ ] **3.3.9 Accessible Authentication (Enhanced) (AAA)**. Enhanced mock sign-in example with
  authentication alternatives that avoid cognitive-function tests.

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
  [Vercel Web Analytics](../../../decision-records/0005-vercel-web-analytics.md),
  verify that the site’s privacy information reflects the page-view setup.
- [ ] Run a manual accessibility review of the public tutorial shell and
  search results with keyboard navigation, zoom, and a screen reader.
  Use the specification’s acceptance criteria for the demo and criteria map.

End-to-end automation remains deferred. See the
[engineering review](../engineering-review.md) for infrastructure and
maintenance decisions.
