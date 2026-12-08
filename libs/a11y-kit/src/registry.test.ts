import { expect, it } from 'vitest';
import { A11yRegistry, testingMethodLabels, type A11yIssueDefinition } from './index';

// @trace flow=clinic.examples category=functionality
it('resolves known issues by page and counts every registered instance', () => {
  const definition: A11yIssueDefinition = {
    id: 'missing-label',
    title: 'Missing label',
    description: 'The control has no label.',
    wcagCriteria: [],
    impactedUsers: [],
    tags: [],
    testingMethods: ['screen-reader'],
  };
  const first = {
    id: 'search',
    issueId: definition.id,
    pageId: 'home',
    label: 'Search',
    description: 'The search field has no label.',
  };
  const second = { ...first, id: 'filter', pageId: 'catalog' };
  const unknown = { ...first, id: 'unknown', issueId: 'unknown' };
  const registry = new A11yRegistry([definition], [first, second, unknown]);

  expect(registry.getDefinitions()).toEqual([definition]);
  expect(registry.getInstances()).toEqual([first, second, unknown]);
  expect(registry.resolve(unknown)).toBeNull();
  expect(registry.getAllResolved()).toEqual([
    { instance: first, definition },
    { instance: second, definition },
  ]);
  expect(registry.getResolvedByPage('home')).toEqual([{ instance: first, definition }]);
  expect(registry.getResolvedByPage('unknown')).toEqual([]);
  expect(registry.getInstanceCountByDefinition()).toEqual(
    new Map([
      [definition.id, 2],
      ['unknown', 1],
    ]),
  );
  expect(testingMethodLabels['screen-reader'].label).toBe('Screen Reader');
});
