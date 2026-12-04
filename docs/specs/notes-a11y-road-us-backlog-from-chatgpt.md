

# Notes for the a11y-road-us-backlog-from-chatgpt task list

This is the chat with chatgpt around the redesign.

## My Prompt

I'd like to take a step back to refine how a user will experience the a11y road website and what we can do to help them discover the resources available.   All the pieces are works in progress.   One part of the demo that is not implemented is a requirements checklist.  Attached are screenshots. 

I don't know if you can navigate the site - it is running at localhost:3000

Users this site is looking to help..

1. People who are just starting out in accessibility
2. People who want to test their requirements/testing skills
3. People who want to understand what they can do per their role

How my site is different from other sites
1. It provides a tutorial organized around a playbook
2. It provides examples in a real application setting
3. The tutorial offers scenarios examples for a team discovering this
4. It provides a map of the WCAG criteria to examples.

Interaction goals
1. When a user lands on any of the pieces - landing page, criteria, tutorial, demo, I'd like them to quickly understand how to navigate and get value from each section.
2. If a user wants to figure out how to implement a criteria or how to make some element accessible, I'd like them to be able to find their way easily.
3. I'd like this to be fun and provide ahahs

I am not sure how much information to put on the example cards in the demo vs the high level criteria map vs an individual success criteria page.

From the perspective of a product manager, and visual, and interaction ux designer, please critique the site - providing strengths and areas of opportunity against the goals and what users would need from a site like this.  Please create a task list that I can provide codex.

## ChatGPT's response

Make the Maple Valley Health booking challenge the quickest way to understand A11y Road. Ask learners to book with a keyboard, notice a barrier, and repeat the task with the fix enabled. Then show how the team could have specified and tested that behavior. That connects your strongest ideas in one experience: a realistic application, a team playbook, and a WCAG reference grounded in examples.

I reviewed all six screenshots and reached the live site. I confirmed that searching the map for “alt text” returned zero criteria and opening Examples enabled all highlights. The tutorial and criterion-detail critique draws on the screenshots. Keyboard, screen reader, and mobile behavior still need verification.

### Where to focus the redesign

i| Perspective | What works | Highest-value change |
| --- | --- | --- |
| **Product** | The seven-phase playbook and recurring *Meet the Team* story show how accessibility work moves through a team. The realistic clinic gives learners something concrete to practice. | Give beginners a first exercise, practitioners a way to test themselves, and PMs, designers, developers, and testers a role-specific entry into the same scenario. Give each role something to produce, such as a requirement, design annotation, implementation, or test result. |
| **Visual design** | Underlined links and clear headings help distinguish the main resources. The demo outlines make the connection between a card and its element visible. | Give the landing page one visually dominant action. The full-width Criteria Map card and the separate Guide currently compete for attention. In the playbook overview, show the outcome and next action for each phase, with detailed acceptance criteria on the phase pages. In the demo, visually distinguish the learning controls from the clinic navigation. |
| **Interaction design** | The mockup reveal, mode switch, and links to specific examples give learners several ways to investigate a barrier. | Make the next step explicit on deep links. A tutorial lesson should offer a related activity, a map result should name a clinic example, and a demo card should lead to its criterion. During a challenge, start with highlights off and offer a hint or reveal when requested. When someone arrives from the map to inspect a specific example, highlight that example immediately. |


### How much to put on each surface

| Surface | What the learner should see |
| --- | --- |
| **Demo example card** | One element, one thing to try, a jump action, and a compact criterion reference. Reveal what changed and who benefits after the attempt. |
| **Criteria map** | Criterion number, title, level, a short summary, and one or two recognizable example names. Support searches by component and problem, such as “alt text,” “focus ring,” and “form error.” |
| **Criterion detail** | When the criterion applies, how to implement it, and how to verify it. Give each example its own instruction and expected result. The provider portrait and results chart illustrate different decisions under 1.1.1, and deserve separate walkthroughs. |


I’d make the missing requirements checklist the planning half of the booking exercise. Let learners inspect the mockup and draft a requirement before revealing the team’s example. For instance, “When someone submits without a date, identify the date field and explain what they need to enter.” Link that requirement directly to the form so learners can see what happens in each mode. The aha comes when they recognize that a barrier they just experienced could have been caught in a requirement they can now write and test.