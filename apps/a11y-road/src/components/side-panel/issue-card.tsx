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
  'contact-form-labels': 'div',
  'contact-focus-indicator': 'select',
  'contact-error-announcement': 'p',
  'booking-edit-names': 'dl',
  'booking-cancel-focus': 'h2',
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

// Excerpts from the W3C snapshot in src/data/sources/wcag2-2.json.
const textById: Record<string, CriterionText> = criterionTexts;
const criteriaById = new Map(criteria.map((criterion) => [criterion.id, criterion]));

export const IssueCard = ({
  resolved,
  number,
  hasPageTarget,
  highlighted,
  onHighlightChange,
}: {
  resolved: ResolvedInstance;
  number: number;
  hasPageTarget: boolean;
  highlighted: boolean;
  onHighlightChange: (checked: boolean) => void;
}) => {
  const { instance, definition } = resolved;
  const { isAccessible } = useA11yMode();
  const { getElement } = useElementRegistry();
  const tag = elementTags[instance.id];

  const scrollToExample = () => {
    const elements = document.getElementById('main-content')?.querySelectorAll('[data-a11y-name]');
    const target = Array.from(elements ?? []).find(
      (element) => element.getAttribute('data-a11y-name') === instance.label,
    );
    if (target) {
      target.scrollIntoView({ block: 'center' });
      return;
    }
    const registered = getElement(instance.id);
    registered?.ref.current?.scrollIntoView({ block: 'center' });
  };

  const handleHighlight = (checked: boolean) => {
    onHighlightChange(checked);
    if (checked) scrollToExample();
  };

  return (
    <article
      id={instance.id}
      className="scroll-mt-32 rounded-xl border border-gray-300 dark:border-gray-500 bg-white dark:bg-gray-900 p-4 space-y-3"
    >
      <h3 className="font-semibold text-teal-800 dark:text-teal-200">
        {formatExampleTitle(number, instance.label, tag)}
      </h3>
      <p className="text-sm text-gray-700 dark:text-gray-200">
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
            <li
              key={user}
              className="rounded-full bg-teal-100 dark:bg-teal-900 px-2 py-1 text-xs text-teal-900 dark:text-teal-100"
            >
              {user}
            </li>
          ))}
        </ul>
      </div>
      {instance.id === pageLanguageExampleId ? (
        <p className="text-sm">Inspect the language attribute on the document’s root element.</p>
      ) : (
        <label className="flex w-fit min-h-8 items-center gap-2 text-sm font-semibold text-teal-800 dark:text-teal-200">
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
      {hasPageTarget && (
        <button
          type="button"
          aria-label={`Scroll to example: ${instance.label}`}
          onClick={scrollToExample}
          className="min-h-8 rounded text-sm font-semibold text-teal-800 underline dark:text-teal-200"
        >
          Scroll to example
        </button>
      )}
      {definition.wcagCriteria.map((criterion) => {
        const metadata = criteriaById.get(criterion.id);
        const text = textById[criterion.id];
        return (
          <details
            key={criterion.id}
            className="border-t border-gray-200 dark:border-gray-700 pt-3 text-sm"
          >
            <summary className="cursor-pointer font-semibold text-teal-800 dark:text-teal-200">
              {metadata &&
                `${criterion.id.split('.')[0]}. ${metadata.principle} · ${metadata.guideline} · `}
              {criterion.id} {metadata?.title ?? criterion.title} (Level{' '}
              {metadata?.level ?? criterion.level})
            </summary>
            <div className="mt-3 space-y-3 text-gray-700 dark:text-gray-200">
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
                className="text-teal-800 dark:text-teal-200 underline"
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
                    className="text-teal-800 dark:text-teal-200 underline"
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
