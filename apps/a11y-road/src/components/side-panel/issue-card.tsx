'use client';

import { type ResolvedInstance, useElementRegistry } from '@a11y-road/a11y-kit';
import criteria from '@/data/wcag-criteria.json';
import criterionTexts from '@/data/wcag-example-text.json';
import { useA11yMode } from '../providers/a11y-mode-provider';
import { formatExampleTitle } from '../providers/a11y-names-provider';

export const pageLanguageExampleId = 'landing-page-language';

const elementTags: Record<string, string> = {
  'landing-hero-img-alt': 'img',
  'landing-cta-contrast': 'a',
  'landing-page-language': 'html',
  'contact-form-labels': 'label',
  'contact-focus-indicator': 'input',
  'contact-error-announcement': 'p',
  'team-notification': 'div',
  'booking-date-error': 'input',
  'booking-confirmation-status': 'p',
  'accessibility-video-title': 'iframe',
};

interface CriterionText {
  anchor: string;
  text: string;
  exceptions?: { handle: string; text: string }[];
  notes?: { handle: string; text: string }[];
}

// Excerpts from the WCAG 2.2 snapshot in docs/accessibility-first-ai-guidelines.
const textById: Record<string, CriterionText> = criterionTexts;
const criteriaById = new Map(criteria.map((criterion) => [criterion.id, criterion]));

export const IssueCard = ({
  resolved,
  number,
  highlighted,
  onHighlightChange,
}: {
  resolved: ResolvedInstance;
  number: number;
  highlighted: boolean;
  onHighlightChange: (checked: boolean) => void;
}) => {
  const { instance, definition } = resolved;
  const { isAccessible } = useA11yMode();
  const { getElement } = useElementRegistry();
  const tag =
    instance.id === 'team-delete-dialog'
      ? isAccessible
        ? 'dialog'
        : 'div'
      : instance.id === 'team-delete-button'
        ? isAccessible
          ? 'button'
          : 'div'
        : instance.id === 'contact-form-labels' && !isAccessible
          ? undefined
          : elementTags[instance.id];

  const handleHighlight = (checked: boolean) => {
    onHighlightChange(checked);
    if (!checked) return;

    const target = Array.from(document.querySelectorAll('[data-a11y-name]')).find(
      (element) => element.getAttribute('data-a11y-name') === instance.label,
    );
    if (target) {
      target.scrollIntoView({ block: 'center' });
      return;
    }
    const registered = getElement(instance.id);
    registered?.ref.current?.scrollIntoView({ block: 'center' });
  };

  return (
    <article
      id={instance.id}
      className="scroll-mt-32 rounded-xl border border-gray-300 bg-white p-4 space-y-3"
    >
      <h3 className="font-semibold text-teal-800">
        {formatExampleTitle(number, instance.label, tag)}
      </h3>
      <p className="text-sm text-gray-700">
        {instance.id === pageLanguageExampleId
          ? 'The document identifies its default language with the lang attribute.'
          : isAccessible
            ? (instance.solutionDescription ?? definition.description)
            : instance.description}
      </p>
      <div>
        <p className="text-sm font-medium">People who may benefit</p>
        <ul className="mt-1 flex flex-wrap gap-1">
          {definition.impactedUsers.map((user) => (
            <li key={user} className="rounded-full bg-teal-100 px-2 py-1 text-xs text-teal-900">
              {user}
            </li>
          ))}
        </ul>
      </div>
      {instance.id === pageLanguageExampleId ? (
        <p className="text-sm">Inspect the language attribute on the document’s root element.</p>
      ) : (
        <label className="flex w-fit min-h-8 items-center gap-2 text-sm font-semibold text-teal-800">
          <input
            type="checkbox"
            aria-label={`Highlight ${instance.label}`}
            checked={highlighted}
            onChange={(event) => handleHighlight(event.target.checked)}
            className="size-4 accent-teal-800"
          />
          Highlight
        </label>
      )}
      {definition.wcagCriteria.map((criterion) => {
        const metadata = criteriaById.get(criterion.id);
        const text = textById[criterion.id];
        return (
          <details key={criterion.id} className="border-t border-gray-200 pt-3 text-sm">
            <summary className="cursor-pointer font-semibold text-teal-800">
              {metadata &&
                `${criterion.id.split('.')[0]}. ${metadata.principle} · ${metadata.guideline} · `}
              {criterion.id} {metadata?.title ?? criterion.title} (Level{' '}
              {metadata?.level ?? criterion.level})
            </summary>
            <div className="mt-3 space-y-3 text-gray-700">
              {text && (
                <>
                  <p>{text.text}</p>
                  {text.exceptions && (
                    <dl className="space-y-2">
                      {text.exceptions.map(({ handle, text: exception }) => (
                        <div key={handle}>
                          <dt className="font-semibold">{handle}</dt>
                          <dd>{exception}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {text.notes?.map(({ handle, text: note }) => (
                    <p key={handle}>
                      <strong>{handle}</strong> {note}
                    </p>
                  ))}
                </>
              )}
              <a
                className="text-teal-800 underline"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  text
                    ? `https://www.w3.org/TR/WCAG22/#${text.anchor}`
                    : 'https://www.w3.org/TR/WCAG22/'
                }
              >
                WCAG 2.2 criterion {criterion.id} (W3C, opens in a new tab)
              </a>
              {text && (
                <p>
                  <a
                    className="text-teal-800 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`https://www.w3.org/WAI/WCAG22/Understanding/${text.anchor}`}
                  >
                    Understanding {criterion.id} {metadata?.title ?? criterion.title} (W3C, opens in
                    a new tab)
                  </a>
                </p>
              )}
            </div>
          </details>
        );
      })}
    </article>
  );
};
