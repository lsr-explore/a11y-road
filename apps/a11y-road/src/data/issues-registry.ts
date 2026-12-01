import type { A11yIssueDefinition, A11yIssueInstance } from '@a11y-road/a11y-kit';
import { A11yRegistry } from '@a11y-road/a11y-kit';
import { contactExamples, reviewExamples } from './booking-examples';
import { mediaIssueDefinitions, mediaIssueInstances } from './media-sidebar-examples';

export const issueDefinitions: A11yIssueDefinition[] = [
  {
    id: 'results-chart-hidden',
    title: 'Chart missing a screen-reader alternative',
    description:
      'Expose the chart and provide a text summary and a structured alternative for the underlying data.',
    wcagCriteria: [
      { id: '1.1.1', title: 'Non-text Content', level: 'A' },
      { id: '1.4.1', title: 'Use of Color', level: 'A' },
      { id: '1.4.11', title: 'Non-text Contrast', level: 'AA' },
    ],
    impactedUsers: ['Screen reader users', 'People with low vision or color vision differences'],
    tags: ['charts', 'contrast'],
    testingMethods: ['screen-reader', 'color-contrast'],
  },
  {
    id: 'results-table-missing-semantics',
    title: 'Results grid missing table semantics',
    description:
      'Use a semantic table with caption, rows, cells, and associated column and row headers.',
    wcagCriteria: [{ id: '1.3.1', title: 'Info and Relationships', level: 'A' }],
    impactedUsers: ['Screen reader users'],
    tags: ['tables'],
    testingMethods: ['screen-reader'],
  },
  {
    id: 'practice-hours-baked-into-image',
    title: 'Clinic hours are rendered as an image of text',
    description: 'Present replaceable information as real text, which users can customize.',
    wcagCriteria: [
      { id: '1.4.5', title: 'Images of Text', level: 'AA' },
      { id: '1.4.9', title: 'Images of Text (No Exception)', level: 'AAA' },
    ],
    impactedUsers: ['People with low vision', 'People with reading disabilities'],
    tags: ['images', 'text'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-reading-fixed-presentation',
    title: 'Reading sample lacks presentation settings',
    description:
      'Give the user control over text colors and support readable line length, alignment, spacing, and enlargement.',
    wcagCriteria: [{ id: '1.4.8', title: 'Visual Presentation', level: 'AAA' }],
    impactedUsers: ['People with low vision', 'People with reading disabilities'],
    tags: ['text', 'presentation'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-lead-missing-pronunciation',
    title: 'The same spelling has two ambiguous pronunciations',
    description: 'Provide pronunciation information when the pronunciation distinguishes meanings.',
    wcagCriteria: [{ id: '3.1.6', title: 'Pronunciation', level: 'AAA' }],
    impactedUsers: ['People with low vision', 'People with reading disabilities'],
    tags: ['language', 'pronunciation'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-flash-count-and-area',
    title: 'Static report exceeds both flash thresholds',
    description: 'Evaluate flash frequency and the general flash and red flash thresholds.',
    wcagCriteria: [{ id: '2.3.1', title: 'Three Flashes or Below Threshold', level: 'A' }],
    impactedUsers: ['People with photosensitivity', 'People with vestibular disorders'],
    tags: ['flashes', 'media'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-small-flash-frequency',
    title: 'Small-area scenario exceeds AAA flash count',
    description:
      'At Level AAA, the limit of three flashes in a one-second period applies regardless of the affected area.',
    wcagCriteria: [{ id: '2.3.2', title: 'Three Flashes', level: 'AAA' }],
    impactedUsers: ['People with photosensitivity', 'People with vestibular disorders'],
    tags: ['flashes', 'media'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-motion-cannot-be-disabled',
    title: 'Interaction motion cannot be disabled',
    description:
      'Honor reduced-motion preferences or provide a way to disable nonessential interaction animation.',
    wcagCriteria: [{ id: '2.3.3', title: 'Animation from Interactions', level: 'AAA' }],
    impactedUsers: ['People with photosensitivity', 'People with vestibular disorders'],
    tags: ['motion', 'animation'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-schedule-path-only',
    title: 'Day browsing requires a swipe path',
    description:
      'Provide a single-pointer action for functionality that uses a path-based gesture.',
    wcagCriteria: [{ id: '2.5.1', title: 'Pointer Gestures', level: 'A' }],
    impactedUsers: ['Keyboard users', 'People who use assistive technology'],
    tags: ['pointer', 'gestures'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-appointment-drag-only',
    title: 'Moving the appointment requires dragging',
    description: 'Offer an alternative that works with one pointer action and with the keyboard.',
    wcagCriteria: [
      { id: '2.1.3', title: 'Keyboard (No Exception)', level: 'AAA' },
      { id: '2.5.7', title: 'Dragging Movements', level: 'AA' },
    ],
    impactedUsers: ['Keyboard users', 'People who use assistive technology'],
    tags: ['pointer', 'dragging', 'keyboard'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-pointer-restricts-keyboard',
    title: 'Using the pointer disables later keyboard activation',
    description: 'Allow people to switch between available input mechanisms during an interaction.',
    wcagCriteria: [{ id: '2.5.6', title: 'Concurrent Input Mechanisms', level: 'AAA' }],
    impactedUsers: ['Keyboard users', 'People who use assistive technology'],
    tags: ['pointer', 'keyboard', 'input-methods'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'missing-practice-contact-purpose',
    title: 'Contact inputs do not expose specific purposes',
    description:
      'Programmatically identify the purpose of fields that collect information about the user.',
    wcagCriteria: [{ id: '1.3.5', title: 'Identify Input Purpose', level: 'AA' }],
    impactedUsers: ['Keyboard users', 'People who use assistive technology'],
    tags: ['forms', 'input-purpose'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-contact-repeated-entry',
    title: 'Previously entered email is requested again',
    description: 'Reuse information already entered when it is required again in the same process.',
    wcagCriteria: [{ id: '3.3.7', title: 'Redundant Entry', level: 'A' }],
    impactedUsers: ['Keyboard users', 'People who use assistive technology'],
    tags: ['forms', 'redundant-entry'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-visit-change-on-input',
    title: 'Selecting a visit type changes context',
    description:
      'Keep a selection separate from a change of context unless the user requests the change or can turn it off.',
    wcagCriteria: [
      { id: '3.2.2', title: 'On Input', level: 'A' },
      { id: '3.2.5', title: 'Change on Request', level: 'AAA' },
    ],
    impactedUsers: ['Keyboard users', 'People who use assistive technology'],
    tags: ['forms', 'context'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'practice-help-cannot-be-dismissed',
    title: 'Help vanishes on hover and cannot be dismissed',
    description:
      'Make additional content triggered by hover or focus dismissible, hoverable, and persistent where applicable.',
    wcagCriteria: [{ id: '1.4.13', title: 'Content on Hover or Focus', level: 'AA' }],
    impactedUsers: ['Keyboard users', 'People who use assistive technology'],
    tags: ['hover', 'focus'],
    testingMethods: ['keyboard', 'semi-automated'],
  },
  {
    id: 'unscoped-practice-shortcut',
    title: 'Character shortcut fires outside its control',
    description: 'A single-character shortcut can be limited to the component that has focus.',
    wcagCriteria: [{ id: '2.1.4', title: 'Character Key Shortcuts', level: 'A' }],
    impactedUsers: ['Keyboard users', 'People with low vision'],
    tags: ['keyboard', 'focus'],
    testingMethods: ['keyboard'],
  },
  {
    id: 'practice-focus-under-header',
    title: 'Focused slot is covered by the sticky header',
    description: 'Account for sticky headers when scrolling a focused control into view.',
    wcagCriteria: [
      { id: '2.4.11', title: 'Focus Not Obscured (Minimum)', level: 'AA' },
      { id: '2.4.12', title: 'Focus Not Obscured (Enhanced)', level: 'AAA' },
    ],
    impactedUsers: ['Keyboard users', 'People with low vision'],
    tags: ['keyboard', 'focus'],
    testingMethods: ['keyboard'],
  },
  {
    id: 'thin-practice-focus-outline',
    title: 'Focus outline is too thin for enhanced appearance',
    description:
      'Check the indicator area and the contrast change between focused and unfocused states.',
    wcagCriteria: [{ id: '2.4.13', title: 'Focus Appearance', level: 'AAA' }],
    impactedUsers: ['Keyboard users', 'People with low vision'],
    tags: ['keyboard', 'focus'],
    testingMethods: ['keyboard'],
  },
  {
    id: 'practice-slot-below-minimum-size',
    title: 'Undersized, closely spaced time controls',
    description:
      'Compare the size and spacing of the pointer targets with the AA minimum requirement.',
    wcagCriteria: [{ id: '2.5.8', title: 'Target Size (Minimum)', level: 'AA' }],
    impactedUsers: ['People with limited dexterity', 'People using touch'],
    tags: ['pointer'],
    testingMethods: ['semi-automated'],
  },
  {
    id: 'practice-slot-below-enhanced-size',
    title: 'Time controls below enhanced target size',
    description:
      'Compare the pointer target dimensions with the 44 by 44 CSS pixel enhanced threshold.',
    wcagCriteria: [{ id: '2.5.5', title: 'Target Size (Enhanced)', level: 'AAA' }],
    impactedUsers: ['People with limited dexterity', 'People using touch'],
    tags: ['pointer'],
    testingMethods: ['semi-automated'],
  },
  {
    id: 'practice-slot-activates-on-press',
    title: 'Selection activates on pointer-down',
    description: 'Let a pointer user abandon a selection by moving away before releasing.',
    wcagCriteria: [{ id: '2.5.2', title: 'Pointer Cancellation', level: 'A' }],
    impactedUsers: ['People with limited dexterity', 'People who use a mouse or trackpad'],
    tags: ['pointer'],
    testingMethods: ['semi-automated'],
  },
  {
    id: 'position-only-instructions',
    title: 'Position-only instructions',
    description:
      'Identify the control and option by name so the instructions work without depending on spatial position.',
    wcagCriteria: [{ id: '1.3.3', title: 'Sensory Characteristics', level: 'A' }],
    impactedUsers: ['Screen reader users', 'People using magnification'],
    tags: ['forms'],
    testingMethods: ['screen-reader'],
  },
  {
    id: 'below-enhanced-text-contrast',
    title: 'Text below enhanced contrast',
    description:
      'Check the enhanced contrast threshold for normal-size text against its background.',
    wcagCriteria: [{ id: '1.4.6', title: 'Contrast (Enhanced)', level: 'AAA' }],
    impactedUsers: ['People with low vision', 'People reading in bright environments'],
    tags: ['contrast'],
    testingMethods: ['color-contrast'],
  },
  {
    id: 'missing-plain-language-version',
    title: 'Formal notice without a plain-language version',
    description:
      'Provide a simpler version or supplemental content when text requires reading ability above lower secondary education.',
    wcagCriteria: [{ id: '3.1.5', title: 'Reading Level', level: 'AAA' }],
    impactedUsers: [
      'People with reading or learning disabilities',
      'People still learning English',
    ],
    tags: ['language'],
    testingMethods: ['semi-automated'],
  },
  {
    id: 'unidentified-language-change',
    title: 'Unidentified language change',
    description:
      'Identify passages in a different language so assistive technology can switch pronunciation.',
    wcagCriteria: [{ id: '3.1.2', title: 'Language of Parts', level: 'AA' }],
    impactedUsers: ['Screen reader users'],
    tags: ['language'],
    testingMethods: ['screen-reader'],
  },
  {
    id: 'undefined-clinical-term',
    title: 'Undefined clinical term',
    description: 'Explain specialized terms where they appear, or provide a way to look them up.',
    wcagCriteria: [{ id: '3.1.3', title: 'Unusual Words', level: 'AAA' }],
    impactedUsers: [
      'People unfamiliar with clinical terminology',
      'Users with cognitive disabilities',
    ],
    tags: ['language'],
    testingMethods: ['semi-automated'],
  },
  {
    id: 'missing-date-help',
    title: 'Missing contextual date help',
    description: 'Provide help beside the field that explains what to enter and how to enter it.',
    wcagCriteria: [{ id: '3.3.5', title: 'Help', level: 'AAA' }],
    impactedUsers: ['Users with cognitive disabilities', 'Screen reader users'],
    tags: ['forms', 'help'],
    testingMethods: ['keyboard', 'screen-reader'],
  },
  {
    id: 'unexpanded-abbreviation',
    title: 'Unexpanded abbreviation',
    description: 'Provide the expanded form or meaning of an abbreviation.',
    wcagCriteria: [{ id: '3.1.4', title: 'Abbreviations', level: 'AAA' }],
    impactedUsers: [
      'Users with cognitive disabilities',
      'People unfamiliar with clinical terminology',
    ],
    tags: ['language'],
    testingMethods: ['semi-automated'],
  },
  {
    id: 'provider-directory',
    title: 'Provider portraits and headings',
    description:
      'Check whether provider portraits have useful text alternatives and headings identify each provider.',
    wcagCriteria: [
      { id: '1.1.1', title: 'Non-text Content', level: 'A' },
      { id: '2.4.6', title: 'Headings and Labels', level: 'AA' },
    ],
    impactedUsers: ['Screen reader users', 'People who navigate by headings'],
    tags: ['images', 'headings'],
    testingMethods: ['screen-reader'],
  },
  {
    id: 'booking-review-before-confirmation',
    title: 'Review before confirming',
    description: 'A review step lets people check and correct their selections before submitting.',
    wcagCriteria: [{ id: '3.3.6', title: 'Error Prevention (All)', level: 'AAA' }],
    impactedUsers: ['People with cognitive disabilities', 'People who need to correct an entry'],
    tags: ['forms', 'review'],
    testingMethods: ['keyboard', 'screen-reader'],
  },
  {
    id: 'missing-alt-text',
    title: 'Missing alt text',
    description:
      'Images that convey meaning must have descriptive alternative text. Without it, screen reader users have no way to understand the image content.',
    wcagCriteria: [{ id: '1.1.1', title: 'Non-text Content', level: 'A' }],
    impactedUsers: ['Screen reader users', 'Users with images disabled'],
    tags: ['images'],
    testingMethods: ['automated', 'screen-reader'],
  },
  {
    id: 'low-contrast-text',
    title: 'Low contrast text',
    description:
      'Text must have a contrast ratio of at least 4.5:1 against its background for normal text, or 3:1 for large text. Low contrast makes content difficult or impossible to read for users with low vision.',
    wcagCriteria: [{ id: '1.4.3', title: 'Contrast (Minimum)', level: 'AA' }],
    impactedUsers: ['Low vision users', 'Users in bright environments'],
    tags: ['color', 'contrast'],
    testingMethods: ['automated', 'color-contrast'],
  },
  {
    id: 'missing-page-language',
    title: 'Missing page language',
    description:
      'The <html> element must have a lang attribute so screen readers can select the correct pronunciation rules and voice profile.',
    wcagCriteria: [{ id: '3.1.1', title: 'Language of Page', level: 'A' }],
    impactedUsers: ['Screen reader users'],
    tags: ['html', 'language'],
    testingMethods: ['automated'],
  },
  {
    id: 'missing-form-labels',
    title: 'Missing form labels',
    description:
      'Form inputs must have visible <label> elements associated via htmlFor/id. Placeholder text is not a substitute — it disappears when typing and is not reliably announced by screen readers.',
    wcagCriteria: [
      { id: '1.3.1', title: 'Info and Relationships', level: 'A' },
      { id: '4.1.2', title: 'Name, Role, Value', level: 'A' },
    ],
    impactedUsers: ['Screen reader users', 'Users with cognitive disabilities'],
    tags: ['forms', 'labels'],
    testingMethods: ['automated', 'screen-reader'],
  },
  {
    id: 'missing-focus-indicator',
    title: 'No visible focus indicator',
    description:
      'Interactive elements must have a visible focus indicator so keyboard users can tell which element has focus. Removing outline with CSS breaks this.',
    wcagCriteria: [{ id: '2.4.7', title: 'Focus Visible', level: 'AA' }],
    impactedUsers: ['Keyboard users', 'Users with motor disabilities'],
    tags: ['forms', 'focus'],
    testingMethods: ['keyboard'],
  },
  {
    id: 'errors-not-announced',
    title: 'Form errors not announced',
    description:
      'Error messages must be programmatically associated with their inputs (via aria-describedby) and announced to screen readers (via role="alert"). Visual-only errors are invisible to assistive technology.',
    wcagCriteria: [{ id: '3.3.1', title: 'Error Identification', level: 'A' }],
    impactedUsers: ['Screen reader users'],
    tags: ['forms', 'errors'],
    testingMethods: ['semi-automated', 'screen-reader'],
  },
  {
    id: 'inaccessible-notification',
    title: 'Inaccessible status notification',
    description:
      'Status messages must be announced to screen readers without moving focus. Use role="alert" or role="status" for live region announcements. Using window.alert() blocks interaction, while missing notifications leave users unaware of state changes.',
    wcagCriteria: [{ id: '4.1.3', title: 'Status Messages', level: 'AA' }],
    impactedUsers: ['Screen reader users'],
    tags: ['notifications', 'aria'],
    testingMethods: ['screen-reader'],
  },
  {
    id: 'repeated-edit-names',
    title: 'Repeated Edit link names',
    description: 'Each review link has a name that identifies the section it edits.',
    wcagCriteria: [{ id: '2.4.9', title: 'Link Purpose (Link Only)', level: 'AAA' }],
    impactedUsers: ['Screen reader users'],
    tags: ['links', 'names'],
    testingMethods: ['screen-reader'],
  },
  {
    id: 'cancel-return-focus',
    title: 'Return focus after Cancel',
    description:
      'Restoring focus to the initiating control lets keyboard users resume where they left off.',
    wcagCriteria: [{ id: '2.4.3', title: 'Focus Order', level: 'A' }],
    impactedUsers: ['Keyboard users', 'Screen reader users'],
    tags: ['keyboard', 'focus'],
    testingMethods: ['keyboard', 'screen-reader'],
  },
  {
    id: 'descriptive-frame-title',
    title: 'Descriptive video frame title',
    description: 'A descriptive frame title helps people identify an embedded player.',
    wcagCriteria: [{ id: '4.1.2', title: 'Name, Role, Value', level: 'A' }],
    impactedUsers: ['Screen reader users'],
    tags: ['media', 'frames'],
    testingMethods: ['screen-reader'],
  },
];

const issueInstances: A11yIssueInstance[] = [
  {
    id: 'test-results-hemoglobin-chart',
    issueId: 'results-chart-hidden',
    pageId: 'test-results',
    label: 'Hemoglobin chart',
    description:
      'Use a screen reader to look for the chart. It is visible on screen but missing from the accessibility tree, and there is no summary or table view for its data.',
    solutionDescription:
      'Find the named chart and its trend summary. Use the Hemoglobin results table below the chart to inspect the exact dates and values. You can also check the visible month and value labels and the contrast of the bars and scale.',
  },
  {
    id: 'test-results-potassium-table',
    issueId: 'results-table-missing-semantics',
    pageId: 'test-results',
    label: 'Potassium results table',
    description:
      'Try the screen reader’s table navigation commands. The visual grid is read as separate items, so cells have no associated headers or row and column positions.',
    solutionDescription:
      'Navigate the semantic table with your screen reader’s table commands. Check the table dimensions and how it announces dates, values, and associated headers as you move between cells.',
  },
  {
    id: 'landing-practice-hours-text',
    issueId: 'practice-hours-baked-into-image',
    pageId: 'landing',
    label: 'Clinic hours image and text',
    description:
      'Try selecting a line of the notice or changing its text size. The words are part of an image. Alternate text conveys the hours, but the visible text is still a bitmap.',
    solutionDescription:
      'Select a line of the HTML notice or adjust text size. The same hours are real, reflowable text.',
  },
  {
    id: 'landing-practice-reading-presentation',
    issueId: 'practice-reading-fixed-presentation',
    pageId: 'landing',
    label: 'Reading presentation',
    description:
      'Look at the justified paragraphs and tight spacing. The sample provides no way to choose its foreground or background color.',
    solutionDescription:
      'Choose a text and background color, then double the text size. The sample uses left alignment, shorter lines, 1.5 line spacing, and wider paragraph gaps. Enlarged text wraps within the page.',
  },
  {
    id: 'landing-practice-pronunciation',
    issueId: 'practice-lead-missing-pronunciation',
    pageId: 'landing',
    label: 'Pronunciation of two meanings of lead',
    description:
      'Read the two identical labels aloud. With no pronunciation aid, it is unclear which refers to the metal and which refers to a wire.',
    solutionDescription:
      'Read both labels again. One rhymes with red and names the metal. The other rhymes with seed and names a wire.',
  },
  {
    id: 'accessibility-practice-flash-threshold',
    issueId: 'practice-flash-count-and-area',
    pageId: 'accessibility',
    label: 'Flash count and area at Level A',
    description:
      'Count the four reported flashes. The combined area exceeds 0.006 steradians within a 10° visual field, so this scenario exceeds both the frequency and area limits.',
    solutionDescription:
      'Count three reported flashes. This scenario meets the frequency limit. The report stays static in both modes.',
  },
  {
    id: 'accessibility-practice-flash-frequency',
    issueId: 'practice-small-flash-frequency',
    pageId: 'accessibility',
    label: 'Flash count at Level AAA',
    description:
      'The area falls below the Level A area threshold. Count the four timestamps to see why the scenario still fails the Level AAA frequency limit.',
    solutionDescription:
      'The report shows three complete flashes in the one-second window, meeting the Level AAA frequency limit.',
  },
  {
    id: 'accessibility-practice-interaction-motion',
    issueId: 'practice-motion-cannot-be-disabled',
    pageId: 'accessibility',
    label: 'Optional schedule motion',
    description:
      'The practice card slides when Move card is activated, even with a system preference for reduced motion. Inspect its CSS transition without activating it if you prefer.',
    solutionDescription:
      'Move card still changes the position. Set your system preference to reduced motion or check Move card without animation to make the change instant.',
  },
  {
    id: 'booking-practice-swipe-schedule',
    issueId: 'practice-schedule-path-only',
    pageId: 'booking',
    label: 'Schedule swipe and button',
    description:
      'The calendar advances only when the pointer follows a straight leftward path. An arcing drag with the same endpoints does not work.',
    solutionDescription:
      'The same swipe works, and clicking or tapping Next practice day advances without requiring a swipe.',
  },
  {
    id: 'booking-practice-drag-appointment',
    issueId: 'practice-appointment-drag-only',
    pageId: 'booking',
    label: 'Move a practice appointment',
    description:
      'Drag the sample appointment from one slot to the other. The exercise has no way to move it with a click or with the keyboard.',
    solutionDescription:
      'Use the Move button with a click, tap, Enter, or Space. It moves the appointment and stays focused so you can move it back.',
  },
  {
    id: 'booking-practice-mixed-input',
    issueId: 'practice-pointer-restricts-keyboard',
    pageId: 'booking',
    label: 'Switch input methods while scheduling',
    description:
      'Click Morning. Tab to Afternoon and press Enter. The button receives focus, but the previous pointer use prevents keyboard activation.',
    solutionDescription:
      'Click Morning, then Tab to Afternoon and press Enter. The choice changes even though you started with the pointer.',
  },
  {
    id: 'booking-practice-contact-purpose',
    issueId: 'missing-practice-contact-purpose',
    pageId: 'booking',
    label: 'Contact input purpose',
    description:
      'Inspect the practice name and email fields. The labels are present, but neither field specifies an autocomplete purpose.',
    solutionDescription:
      'Inspect the same fields. The full name uses autocomplete=name and the email address uses autocomplete=email.',
  },
  {
    id: 'booking-practice-contact-reuse',
    issueId: 'practice-contact-repeated-entry',
    pageId: 'booking',
    label: 'Contact email reuse',
    description:
      'Enter fictional contact details and continue. The review step asks you to type the same email address again.',
    solutionDescription:
      'Continue from the first step. The review field reuses the email you entered, and you can still correct it.',
  },
  {
    id: 'booking-practice-visit-change',
    issueId: 'practice-visit-change-on-input',
    pageId: 'booking',
    label: 'Practice visit context change',
    description:
      'Select a visit type. The controls are replaced by the review step and focus moves there immediately.',
    solutionDescription:
      'Select a visit type and check that the selection remains in place. Activate Review selected visit type when ready to move to review.',
  },
  {
    id: 'booking-practice-hover-help',
    issueId: 'practice-help-cannot-be-dismissed',
    pageId: 'booking',
    label: 'Hover and focus help',
    description:
      'Hover over the practice notes field and move the pointer onto the help. It disappears. Focus the field and press Escape. The help stays visible.',
    solutionDescription:
      'Move the pointer from the field to the help. It remains visible over the help and closes on Escape without moving focus or the pointer.',
  },
  {
    id: 'booking-practice-key-shortcut',
    issueId: 'unscoped-practice-shortcut',
    pageId: 'booking',
    label: 'Practice character shortcut',
    description: 'With focus on Provider help, press G. The unrelated practice time changes.',
    solutionDescription:
      'Focus Provider help and press G again. The practice time stays as it was. Tab to or focus the practice time button and press G to toggle it.',
  },
  {
    id: 'booking-schedule-focus-visibility',
    issueId: 'practice-focus-under-header',
    pageId: 'booking',
    label: 'Sticky schedule header',
    description:
      'Activate Focus the 11:00 a.m. slot with the keyboard. Focus moves to the Bookmark button, which is entirely covered by the sticky schedule header.',
    solutionDescription:
      'Activate the same jump control. The Bookmark button and its focus outline appear fully below the sticky header.',
  },
  {
    id: 'booking-practice-focus-indicator',
    issueId: 'thin-practice-focus-outline',
    pageId: 'booking',
    label: 'Practice focus indicator',
    description:
      'Tab to Focus indicator practice. The outline is visible, but it is only 1 CSS pixel thick and covers less than the required area.',
    solutionDescription:
      'Tab to the same control. Its 3 CSS pixel blue outline against white exceeds the area and 3:1 contrast-change requirements.',
  },
  {
    id: 'booking-minimum-slot-targets',
    issueId: 'practice-slot-below-minimum-size',
    pageId: 'booking',
    label: 'Minimum-size time controls',
    description:
      'Inspect the two buttons. Each measures 18 by 18 CSS pixels, and their centers are 20 CSS pixels apart. The 24 CSS pixel diameter circles centered on the targets overlap.',
    solutionDescription:
      'Inspect each button again. Both clickable areas are 24 by 24 CSS pixels and meet the AA size threshold directly.',
  },
  {
    id: 'booking-enhanced-slot-targets',
    issueId: 'practice-slot-below-enhanced-size',
    pageId: 'booking',
    label: 'Enhanced-size time controls',
    description:
      'Inspect either button. It measures 24 by 24 CSS pixels, which meets the AA size threshold and is below the AAA threshold.',
    solutionDescription:
      'Inspect either button again. The full 44 by 44 CSS pixel area responds to the pointer.',
  },
  {
    id: 'booking-practice-slot-selection',
    issueId: 'practice-slot-activates-on-press',
    pageId: 'booking',
    label: 'Practice slot selection',
    description:
      'Press and hold Select 9:00 a.m. Move the mouse outside the button, then release. The time is already selected when you press down.',
    solutionDescription:
      'Reset the practice selection. Press and hold Select 9:00 a.m., move outside the button, then release. The time stays unselected. Click normally or press Enter on the button to select it.',
  },
  {
    id: 'booking-morning-instructions',
    issueId: 'position-only-instructions',
    pageId: 'booking',
    label: 'Morning appointment instructions',
    description:
      'Read the morning appointment instruction. It identifies the option only by its position in the list.',
    solutionDescription:
      'Read the instruction and find the Appointment time list. The instruction names both the list and 9:00 a.m.',
  },
  {
    id: 'landing-clinic-hours-contrast',
    issueId: 'below-enhanced-text-contrast',
    pageId: 'landing',
    label: 'Clinic hours text contrast',
    description:
      'Measure the clinic-hours text against its white background. It is about 5.74:1, which meets the normal-text AA threshold and falls below the 7:1 AAA threshold.',
    solutionDescription:
      'Measure the same text again. Dark gray on white reaches about 12.63:1 and meets the normal-text AAA threshold.',
  },
  {
    id: 'landing-visit-preparation',
    issueId: 'missing-plain-language-version',
    pageId: 'landing',
    label: 'Visit preparation reading level',
    description:
      'Read the preparation notice. It uses formal wording and long sentences without a simpler version.',
    solutionDescription:
      'Read the plain-language version. The three steps cover bringing identification and a medicine list, and calling if you cannot attend.',
  },
  {
    id: 'landing-hero-img-alt',
    issueId: 'missing-alt-text',
    pageId: 'landing',
    label: 'Hero image',
    description: 'The hero image has no alt attribute, making it invisible to screen reader users.',
    solutionDescription: 'Add descriptive alt text to the hero image.',
  },
  {
    id: 'landing-cta-contrast',
    issueId: 'low-contrast-text',
    pageId: 'landing',
    label: 'Book appointment button',
    description:
      'The CTA button uses light gray text (#d1d5db) on a near-white background (#f3f4f6), with a contrast ratio of ~1.3:1.',
    solutionDescription:
      'Change the text or background color to achieve at least a 4.5:1 contrast ratio.',
  },
  {
    id: 'landing-page-language',
    issueId: 'missing-page-language',
    pageId: 'landing',
    label: 'Page language',
    description: 'The <html> element is missing a lang attribute on this page.',
    solutionDescription: 'Add lang="en" to the <html> element.',
  },
  {
    id: 'landing-check-in-language',
    issueId: 'unidentified-language-change',
    pageId: 'landing',
    label: 'Spanish check-in instruction',
    description:
      'Inspect the Spanish sentence. It inherits English from the page, so a screen reader may pronounce it as English.',
    solutionDescription:
      'Inspect the Spanish sentence and look for lang="es". With automatic language switching enabled, listen for Spanish pronunciation.',
  },
  {
    id: 'landing-ambulatory-visit',
    issueId: 'undefined-clinical-term',
    pageId: 'landing',
    label: 'Ambulatory visit definition',
    description: 'Read the check-in text. It uses “ambulatory visit” without explaining the term.',
    solutionDescription:
      'Read the check-in text. The meaning of “ambulatory visit” appears immediately after the term.',
  },
  {
    id: 'landing-primary-care-abbreviation',
    issueId: 'unexpanded-abbreviation',
    pageId: 'landing',
    label: 'Primary care abbreviation',
    description: 'Read the check-in instruction. PCP appears without an explanation.',
    solutionDescription:
      'Read the check-in instruction. It expands PCP as primary care provider on first use.',
  },
  {
    id: 'landing-provider-directory',
    issueId: 'provider-directory',
    pageId: 'landing',
    label: 'Provider directory',
    description:
      'In the Home Team section, inspect a portrait’s text alternative and use a headings list to find the same provider by name.',
  },
  {
    id: 'contact-form-labels',
    issueId: 'missing-form-labels',
    pageId: 'booking-contact',
    label: contactExamples.label,
    description:
      'The sample contact selector has no associated label. Inspect its accessible name.',
    solutionDescription:
      'The visible label stays in place after selection and provides the accessible name.',
  },
  {
    id: 'contact-focus-indicator',
    issueId: 'missing-focus-indicator',
    pageId: 'booking-contact',
    label: contactExamples.focus,
    description: 'Tab to the sample contact selector. Its focus outline is suppressed.',
    solutionDescription:
      'Tab to the sample contact selector and look for its visible focus outline.',
  },
  {
    id: 'contact-error-announcement',
    issueId: 'errors-not-announced',
    pageId: 'booking-contact',
    label: contactExamples.error,
    description:
      'Choose “Choose a sample contact” and activate Continue. The written error appears without a live announcement or a programmatic association with the selector.',
    solutionDescription:
      'Choose “Choose a sample contact” and activate Continue. Listen for the alert, then return to the selector to hear its invalid state and associated error.',
  },
  {
    id: 'booking-date-help',
    issueId: 'missing-date-help',
    pageId: 'booking',
    label: 'Appointment date instructions',
    description:
      'Before entering a date, look for guidance about which dates are allowed and how to enter one. The field has a label and a required indicator, but no contextual help.',
    solutionDescription:
      'Read the help below the date field. Tab to the field with a screen reader to hear the same guidance before entering a date.',
  },
  {
    id: 'booking-date-error',
    issueId: 'errors-not-announced',
    pageId: 'booking',
    label: 'Appointment date',
    description:
      'Choose Continue with the date blank. The message appears, but the field does not expose its invalid state or reference the error.',
    solutionDescription:
      'Choose Continue with the date blank. The date field exposes its invalid state and references the written error. The error is also announced.',
  },
  {
    id: 'booking-edit-names',
    issueId: 'repeated-edit-names',
    pageId: 'booking-review',
    label: reviewExamples.names,
    description:
      'Open your screen reader’s links list on the review page. All three links are named “Edit”.',
    solutionDescription:
      'Open your screen reader’s links list on the review page. Look for “Edit provider”, “Edit date and time”, and “Edit contact details”.',
  },
  {
    id: 'booking-cancel-focus',
    issueId: 'cancel-return-focus',
    pageId: 'booking-review',
    label: reviewExamples.focus,
    description:
      'Tab to each Edit link, press Enter, change a value, then activate Cancel. Focus lands on the review heading. The original values are preserved.',
    solutionDescription:
      'Tab to each Edit link, press Enter, change a value, then activate Cancel. Check that focus returns to the same Edit link and that the original values are preserved.',
  },
  {
    id: 'booking-review-confirmation',
    issueId: 'booking-review-before-confirmation',
    pageId: 'booking-review',
    label: 'Confirm sample appointment',
    description:
      'Complete the sample booking to reach Review. Edit one selection, then check that the corrected value appears before you confirm.',
  },
  {
    id: 'booking-confirmation-status',
    issueId: 'inaccessible-notification',
    pageId: 'booking-confirmation',
    label: 'Booking status',
    description: 'The confirmation message appears without a status role.',
    solutionDescription: 'The confirmation message is announced through a live status region.',
  },
  {
    id: 'accessibility-video-title',
    issueId: 'descriptive-frame-title',
    pageId: 'accessibility',
    label: 'Captions example player',
    description:
      'The embedded player has a descriptive frame title that identifies the purpose of the video. Use the nearby YouTube link to open the example directly.',
    solutionDescription:
      'The embedded player has a descriptive frame title that identifies the purpose of the video.',
  },
];

export const registry = new A11yRegistry(
  [...issueDefinitions, ...mediaIssueDefinitions],
  [...issueInstances, ...mediaIssueInstances],
);
