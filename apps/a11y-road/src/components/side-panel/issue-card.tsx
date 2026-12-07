'use client';

import { type ResolvedInstance, useElementRegistry } from '@a11y-road/a11y-kit';
import Link from 'next/link';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import { useRef } from 'react';
import maps from '@/data/criterion-maps.json';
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

const mapIdByCriterion = new Map(
  maps.flatMap((map) => map.criteria.map(({ id }) => [id, map.id] as const)),
);

const tasks: Record<string, string> = {
  'landing-hero-img-alt': 'Inspect the image’s text alternative in both modes.',
  'landing-provider-directory':
    'Check whether a provider portrait adds information beyond the visible name.',
  'booking-date-error': 'Leave the date blank and activate Continue.',
  'test-results-hemoglobin-chart':
    'Find the trend summary and look up a value for a specific date.',
};

export const IssueCard = ({
  resolved,
  number,
  selected,
  hasPageTarget,
  highlighted,
  onHighlightChange,
}: {
  resolved: ResolvedInstance;
  number: number;
  selected: boolean;
  hasPageTarget: boolean;
  highlighted: boolean;
  onHighlightChange: (checked: boolean) => void;
}) => {
  const { instance, definition } = resolved;
  const { isAccessible } = useA11yMode();
  const { getElement } = useElementRegistry();
  const tag = elementTags[instance.id];

  const jumpButton = useRef<HTMLButtonElement>(null);

  const jumpToExample = () => {
    const elements = document
      .getElementById('main-content')
      ?.querySelectorAll<HTMLElement>('[data-a11y-name]');
    const target =
      Array.from(elements ?? []).find(
        (element) => element.getAttribute('data-a11y-name') === instance.label,
      ) ?? getElement(instance.id)?.ref.current;
    if (!target) return;

    onHighlightChange(true);
    const addTabIndex = !target.hasAttribute('tabindex') && target.tabIndex < 0;
    if (addTabIndex) target.tabIndex = -1;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      jumpButton.current?.focus();
    };
    target.addEventListener('keydown', onEscape);
    target.addEventListener(
      'blur',
      () => {
        target.removeEventListener('keydown', onEscape);
        if (addTabIndex) target.removeAttribute('tabindex');
      },
      { once: true },
    );
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'center' });
  };

  return (
    <article
      id={instance.id}
      tabIndex={-1}
      aria-labelledby={`${instance.id}-title`}
      className={`scroll-mt-32 rounded-xl border p-4 space-y-3 ${selected ? 'border-teal-700 bg-teal-50 dark:border-teal-300 dark:bg-teal-950' : 'border-gray-300 bg-white dark:border-gray-500 dark:bg-gray-900'}`}
    >
      <h3 id={`${instance.id}-title`} className="font-semibold text-teal-800 dark:text-teal-200">
        {formatExampleTitle(number, instance.label, tag)}
      </h3>
      {selected && <p className="text-sm font-medium">Linked example</p>}
      <p className="text-sm">
        {tasks[instance.id] ?? `Compare ${instance.label.toLowerCase()} in both modes.`}
      </p>
      {hasPageTarget && (
        <>
          <button
            type="button"
            ref={jumpButton}
            aria-label={`Jump to example: ${instance.label}`}
            onClick={jumpToExample}
            className="min-h-8 rounded text-sm font-semibold text-teal-800 underline dark:text-teal-200"
          >
            Jump to example
          </button>
          <p className="text-xs">Press Escape while focused on the example to return here.</p>
        </>
      )}
      <details className="text-sm">
        <summary className="cursor-pointer font-semibold underline">
          Reveal what changes and who benefits
        </summary>
        <p className="mt-2">
          {instance.id === pageLanguageExampleId
            ? 'The document identifies its default language with the lang attribute.'
            : isAccessible
              ? (instance.solutionDescription ?? definition.description)
              : instance.description}
        </p>
        <p className="mt-2">
          <strong>People who may benefit</strong>
        </p>
        <ul className="mt-1 list-disc pl-5">
          {definition.impactedUsers.map((user) => (
            <li key={user}>{user}</li>
          ))}
        </ul>
      </details>
      {instance.id === pageLanguageExampleId ? (
        <p className="text-sm">Inspect the language attribute on the document’s root element.</p>
      ) : (
        <label className="flex w-fit min-h-8 items-center gap-2 text-sm font-semibold text-teal-800 dark:text-teal-200">
          <input
            type="checkbox"
            aria-label={`Highlight ${instance.label}`}
            checked={highlighted}
            onChange={(event) => onHighlightChange(event.target.checked)}
            className="size-4 accent-teal-800"
          />
          Highlight
        </label>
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
              {criterion.id} {metadata?.title ?? criterion.title} (Level{' '}
              {metadata?.level ?? criterion.level})
            </summary>
            <div className="mt-3 space-y-3 text-gray-700 dark:text-gray-200">
              {metadata && (
                <p>
                  {metadata.principle} · {metadata.guideline}
                </p>
              )}
              {mapIdByCriterion.has(criterion.id) && (
                <Link
                  href={`/criteria-map/${mapIdByCriterion.get(criterion.id)}#sc-${criterion.id}`}
                  {...newTabLinkProps}
                  className="underline"
                >
                  Read criterion guidance for {criterion.id}
                </Link>
              )}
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
