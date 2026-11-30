'use client';

import { useA11yNames } from '../providers/a11y-names-provider';
import { useSidePanel } from '../providers/side-panel-provider';
import { registry } from '../../data/issues-registry';

export const AnnotationMarker = ({ instanceId }: { instanceId: string }) => {
  const { isOpen } = useSidePanel();
  const { selected, select } = useA11yNames();
  const examples = registry.getResolvedByPage('landing');
  const index = examples.findIndex(({ instance }) => instance.id === instanceId);
  const example = examples[index];
  if (!isOpen || !example) return null;

  const number = index + 1;
  const name = example.instance.label;

  return (
    <button
      type="button"
      aria-label={`Example ${number}, ${name}`}
      aria-controls={instanceId}
      aria-pressed={selected?.id === instanceId}
      onClick={() => {
        select({ id: instanceId, name, number });
        document.getElementById(instanceId)?.scrollIntoView({ block: 'nearest' });
      }}
      className="absolute right-2 top-2 z-10 grid size-9 place-items-center rounded-full border-2 border-white bg-teal-800 font-bold text-white ring-2 ring-teal-800 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black"
    >
      {number}
    </button>
  );
};
