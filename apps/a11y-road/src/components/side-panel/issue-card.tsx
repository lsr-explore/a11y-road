'use client';

import {
  highlightElementByRef,
  type ResolvedInstance,
  useElementRegistry,
} from '@a11y-road/a11y-kit';
import { useA11yMode } from '../providers/a11y-mode-provider';
import { useA11yNames } from '../providers/a11y-names-provider';

const elementTags: Record<string, string> = {
  'landing-hero-img-alt': 'img',
  'landing-cta-contrast': 'a',
  'landing-page-language': 'html',
  'contact-focus-indicator': 'input',
  'booking-date-error': 'input',
  'booking-confirmation-status': 'p',
  'accessibility-video-title': 'iframe',
};

export const IssueCard = ({ resolved, number }: { resolved: ResolvedInstance; number: number }) => {
  const { instance, definition } = resolved;
  const { isAccessible } = useA11yMode();
  const { getElement } = useElementRegistry();
  const { selected, select } = useA11yNames();
  const active = selected?.id === instance.id;
  const tag = elementTags[instance.id];

  const handleHighlight = () => {
    const target = Array.from(document.querySelectorAll('[data-a11y-name]')).find(
      (element) => element.getAttribute('data-a11y-name') === instance.label,
    );
    select({ id: instance.id, name: instance.label, number });
    if (target) {
      target.scrollIntoView({ block: 'center' });
      return;
    }
    const registered = getElement(instance.id);
    if (registered) highlightElementByRef(registered.ref);
  };

  return (
    <article
      id={instance.id}
      className={`scroll-mt-32 rounded-xl border p-4 space-y-3 ${active ? 'border-teal-700 bg-teal-50' : 'border-gray-300 bg-white'}`}
    >
      <h3 className="flex items-start gap-2 font-semibold">
        <span className="rounded-full bg-teal-700 px-2 text-white">{number}</span>
        <span>
          {definition.wcagCriteria.map((criterion) => (
            <span key={criterion.id} className="block">
              {criterion.id} {criterion.title}{' '}
              <span className="rounded bg-indigo-100 px-1.5 text-sm text-indigo-900">
                {criterion.level}
              </span>
            </span>
          ))}
        </span>
      </h3>
      <p className="text-sm font-semibold text-teal-800">
        {tag && (
          <>
            <code>{tag}</code>
            {' · '}
          </>
        )}
        {instance.label}
      </p>
      <p className="text-sm text-gray-700">
        {instance.id === 'landing-page-language'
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
      {instance.id === 'landing-page-language' ? (
        <p className="text-sm">Inspect the language attribute on the document’s root element.</p>
      ) : (
        <button
          type="button"
          aria-label={`Highlight ${instance.label}`}
          aria-pressed={active}
          onClick={handleHighlight}
          className="min-h-8 text-sm font-semibold text-teal-800 underline"
        >
          Highlight
        </button>
      )}
    </article>
  );
};
