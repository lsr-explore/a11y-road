# Can a patient recover from a missing appointment date?

Use the [booking challenge](https://a11y-road.vercel.app/challenges/booking) to teach one decision across product design, implementation and testing. Keep the task and the error text the same. Change how the form helps someone find and correct the error. Use fictional details.

## Try it before revealing the answer

1. Expand **Manual Testing** and choose **Start in Broken mode**. Leave the date blank. Tab to **Continue** and press Enter.
2. Record the message and where focus lands. How would you find the field without seeing the page?
3. Choose **Switch to Accessible mode**. Repeat the same steps. Return to the field, enter a date and choose **Continue**. The exercise confirms that you entered a date. To try the full flow, use the [clinic booking page](https://a11y-road.vercel.app/maple-valley-health/book).
4. Compare your observations with the worked answer. Write one acceptance criterion in terms a patient could verify.

You can skip the intentionally broken interaction and use the comparison below.

## Compare the results

| After submitting a blank date | Broken | Accessible |
| --- | --- | --- |
| Visible message | Choose an appointment date before continuing. | Same message |
| Keyboard focus | Stays on Continue | Moves to the date field |
| Date field | Lacks an invalid state and linked error | Exposes an invalid state and includes the error in its accessible description |

A useful acceptance criterion is “When I leave the date blank, I can identify the missing field, understand how to correct it and continue without losing my provider selection.”

[WCAG 2.2 Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) asks whether the detected error identifies the affected item and describes the problem in text. Both versions show specific text. The focus change, field association and alert are design choices. A difference in focus alone cannot establish a failure of this criterion.

## Trace the decision in the code

- The [challenge](../apps/a11y-road/src/app/challenges/booking/page.tsx) uses the [clinic booking form](../apps/a11y-road/src/app/%28maple-valley-health%29/maple-valley-health/book/%28flow%29/booking-form.tsx). Sharing the form keeps the exercise close to the patient journey. Challenge-specific behavior clears the error when the mode changes.
- The [mode provider](../libs/a11y-kit/src/components/a11y-mode-provider.tsx) keeps the challenge preference separate from the clinic through a different storage key. If storage is unavailable, switching still works while the provider is mounted.
- The [Playwright comparison](../apps/maple-valley-health-e2e/src/example.spec.ts) checks focus, error visibility, invalid state, accessible description and alert semantics. It sets focus directly for some steps. Walk the full Tab sequence separately.

## Listen and check recovery

With a screen reader, record what you hear on submission and when you return to the field. Does the message arrive in time? Does it repeat or interrupt the label? Can you correct the date and hear the confirmation? Record the browser, operating system, screen reader and versions alongside the result. A DOM assertion cannot answer these questions.

For a second task, open the [clinic’s sample test results](https://a11y-road.vercel.app/maple-valley-health/test-results). How could someone who cannot see the hemoglobin chart identify the trend and retrieve an exact value for a given date? Compare both modes, then check your observations against the [chart and table test](../apps/maple-valley-health-e2e/src/test-results.spec.ts).
