# Accessibility Playbook

**Build it in, phase by phase.** Accessibility is a quality attribute — like performance or security — that costs far less built in than retrofitted. The target across every phase is **WCAG 2.2 Level AA**. Automated tools catch roughly **30–50%** of issues; the rest is human judgment.

---

## 1. Foundation — Shared understanding

**Goal** — Everyone shares a baseline: what accessibility is, who it serves, and the standard we are held to.

**Acceptance criteria**
- Team can name the four **POUR** principles (Perceivable, Operable, Understandable, Robust) and knows we target WCAG 2.2 AA.
- Accessibility is treated as a quality attribute, not a checkbox.
- Team knows the legal floor: nearly every law (ADA, EAA, Section 508) points to WCAG AA.

**Workflow**
- Onboard new members with an accessibility + WCAG overview.
- Keep the business case handy for prioritization (~16% of people; ~$6T spending power).
- Bookmark the WCAG Quick Reference as the team's shared source of truth.

**References**
- [W3C: Introduction to Web Accessibility](https://www.w3.org/WAI/fundamentals/accessibility-intro/)
- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [W3C: Business Case for Digital Accessibility](https://www.w3.org/WAI/business-case/)

---

## 2. Ideation & Requirements — Product managers define the feature

**Goal** — Include people with disabilities as users from the first idea, so their needs shape *what* we build — not just validate it later.

**Acceptance criteria**
- Personas include assistive-technology users; journey maps include accessibility scenarios (keyboard checkout, 300% zoom).
- Every user story's acceptance criteria name accessibility explicitly (e.g., "complete the form using only a keyboard; fields labeled for screen readers").
- Sprint time is allocated for accessibility — it's part of the feature, not extra.

**Workflow**
- Research early with real AT users (recruit via disability orgs, opt-in from your base, or specialist services); ask about tasks and goals, not their disability.
- Fold findings into personas, journey maps, and acceptance criteria.
- Treat accessibility bugs like functional bugs.

**References**
- [W3C: Involving Users in Web Accessibility](https://www.w3.org/WAI/planning/involving-users/)
- [Microsoft Inclusive Design Toolkit](https://inclusive.microsoft.design/)

---

## 3. Design — UX and software design

**Goal** — Make the accessible path the default in the design, and hand developers explicit guidance so they aren't guessing.

**Acceptance criteria**
- Contrast meets AA: **4.5:1** text, **3:1** large text and non-text (icons/borders/controls); touch targets ≥ **24×24px**.
- Information is never conveyed by color alone (error = icon + color + text); every field has a *visible* label.
- Keyboard interaction is designed: focus order, focus destination on modal open/close and delete, a visible focus indicator.
- Handoff annotates heading levels, reading order, link-vs-button, focus management, and alt text.

**Workflow**
- Design keyboard-first; specify behavior for modals, menus, tabs, date pickers, and carousels.
- Design for screen-reader navigation: heading hierarchy, landmarks, descriptive link/button text.
- Build accessibility into the design system — document each component's keyboard behavior and test with AT before adding it.

**References**
- [ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [The A11y Project Checklist](https://www.a11yproject.com/checklist/)

---

## 4. Implementation — Build it in code

**Goal** — Fix barriers at the source with semantic HTML, correct ARIA, and sound focus management.

**Acceptance criteria**
- Native semantic elements used (`<button>`, `<a href>`, `<input>`+`<label>`, headings, landmarks); one `<h1>`, no skipped heading levels.
- Every interactive element is reachable and operable by keyboard; focus is never trapped; Tab order matches the visual layout.
- ARIA only fills gaps — "no ARIA is better than bad ARIA."
- Focus is managed on modal open/close, list-item delete, and dynamic content.

**Workflow**
- Reach for a native element first; use ARIA (labels, live regions, hiding decorative content) only when native isn't enough.
- Follow the ARIA APG patterns for custom widgets.
- Review PRs for `<div>`/`<span>` used where buttons or headings belong.

**References**
- [ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM: Keyboard Accessibility](https://webaim.org/techniques/keyboard/)
- [MDN: ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA)

---

## 5. Testing — Automated (CI/CD) and manual

**Goal** — Let tooling catch structural issues at every layer so humans can focus on whether AT users can actually *complete tasks*.

**Acceptance criteria**
- Layered automation runs: eslint-plugin-jsx-a11y (editor), vitest-axe (component), Playwright + axe (E2E); Storybook a11y addon if used.
- Keyboard: every control reachable and operable, visible focus, logical order, focus returns after a modal or delete.
- Screen reader: the primary flow makes sense unseen; layout reflows to a single column at 200%/400% zoom.
- Automation ≈ 30–50% of issues — manual testing catches the rest.

**Workflow**
- **Every PR:** keyboard-test new interactive elements + run automated checks.
- **Every feature:** screen-reader the primary flow; zoom to 200%; check new contrast.
- **Every release:** full keyboard walkthrough + screen-reader key pages + browser-extension audit + mobile spot-check.

**References**
- [Deque axe-core](https://github.com/dequelabs/axe-core)
- [Playwright Accessibility Testing](https://playwright.dev/docs/accessibility-testing)
- [WebAIM Screen Reader User Survey](https://webaim.org/projects/screenreadersurvey10/)

---

## 6. Feedback & Monitoring — Keep it accessible

**Goal** — Shipping an accessible feature is an achievement; keeping it accessible is a practice. Catch regressions and make barriers easy to report.

**Acceptance criteria**
- CI treats accessibility violations as blocking build failures — not warnings.
- Scheduled production scans (axe) plus Lighthouse score thresholds alert on regressions.
- An accessible feedback channel exists (footer link, form, or email); reports are triaged at functional-bug priority and acknowledged.
- A published accessibility statement lists standards (WCAG 2.2 AA), known limitations, contact, and last-reviewed date.

**Workflow**
- Wire the accessibility test layers into CI as quality gates; handle false positives by suppressing the specific rule with a comment.
- Monitor production on a schedule and track scores over time.
- Close the loop on user reports; advocate with metrics to keep investment normal.

**References**
- [W3C: Developing an Accessibility Statement](https://www.w3.org/WAI/planning/statements/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)

---

*Based on the a11y-road Accessibility Workflow Tutorial. Target standard: WCAG 2.2 Level AA.*
