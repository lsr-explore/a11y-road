import type { A11yIssueDefinition, A11yIssueInstance } from '@a11y-road/a11y-kit';
import criteria from './wcag-criteria.json';

export const mediaSidebarExamples = {
  'prerecorded-audio': {
    label: 'Prerecorded audio only',
    criteriaIds: ['1.2.1', '1.4.7'],
    prompt:
      'Play the clip and compare it with the transcript. Check that every spoken instruction is present in the text and that background audio does not compete with the narration.',
    barrier:
      'The spoken instructions have no transcript. The clip contains speech only in both modes, so use it as a reference for 1.4.7.',
    beneficiaries: [
      'Deaf and hard-of-hearing people',
      'People with auditory processing disabilities',
    ],
  },
  'prerecorded-video': {
    label: 'Prerecorded video only',
    criteriaIds: ['1.2.1', '1.2.8'],
    prompt:
      'Play the silent clip and read the text alternative. Check that it describes both signs and the direction each sign points.',
    barrier: 'The silent video has no text alternative conveying the signs and directions.',
    beneficiaries: ['Blind and low-vision people'],
  },
  'prerecorded-captions': {
    label: 'Prerecorded video with captions',
    criteriaIds: ['1.2.2'],
    prompt:
      'Turn on English captions and compare them with the narration. Check that each instruction is accurate and appears when it is spoken.',
    barrier: 'The spoken directions play without a captions track.',
    beneficiaries: ['Deaf and hard-of-hearing people'],
  },
  'audio-description': {
    label: 'Prerecorded video with audio description',
    criteriaIds: ['1.2.3', '1.2.5'],
    prompt:
      'Listen to the described clip. Check whether the narration explains both signs and whether descriptions fit between the spoken directions.',
    barrier:
      'The narrator gives general instructions but does not describe either sign or its direction.',
    beneficiaries: ['Blind and low-vision people'],
  },
  'complete-media-alternative': {
    label: 'Complete media alternative',
    criteriaIds: ['1.2.3', '1.2.8'],
    prompt:
      'Read the text, then compare it with the captioned clinic video. Check that the text includes both the spoken instructions and the signs.',
    barrier:
      'The transcript includes spoken directions but omits the signs and which way they point.',
    beneficiaries: ['Blind and low-vision people', 'Deafblind people'],
  },
  'extended-description': {
    label: 'Extended audio description storyboard',
    criteriaIds: ['1.2.7'],
    prompt:
      'Use the storyboard to identify where playback can pause to make room for description when a natural break is too short. This storyboard is the same in both modes.',
    beneficiaries: ['Blind and low-vision people'],
  },
  'simulated-live-captions': {
    label: 'Simulated live captions',
    criteriaIds: ['1.2.4'],
    prompt:
      'Step through the simulated broadcast. Play each update and compare the spoken words with the caption shown for that update.',
    barrier:
      'The visuals and speech are available, but captions are missing from each scripted update.',
    beneficiaries: ['Deaf and hard-of-hearing people'],
  },
  'simulated-live-audio': {
    label: 'Simulated live audio only',
    criteriaIds: ['1.2.9'],
    prompt:
      'Step through the simulated audio briefing. Check that the matching text appears for each update and conveys the same information as its audio.',
    barrier: 'The simulated briefing delivers each update only as audio.',
    beneficiaries: ['Deaf and hard-of-hearing people'],
  },
  'MRy2-eheMGw': {
    label: 'Sign-language interpretation review',
    criteriaIds: ['1.2.6'],
    prompt:
      'Identify the sign language used and review whether interpretation covers the spoken material. The same externally hosted video plays in both modes; its coverage has not been verified.',
    beneficiaries: ['People who use sign language'],
  },
};

export type MediaSidebarExampleId = keyof typeof mediaSidebarExamples;

export const mediaIssueDefinitions: A11yIssueDefinition[] = Object.entries(
  mediaSidebarExamples,
).map(([id, { label, criteriaIds, prompt, beneficiaries }]) => ({
  id: `media-${id}`,
  title: label,
  description: prompt,
  wcagCriteria: criteria
    .filter(({ id }) => criteriaIds.includes(id))
    .map(({ id, title, level }) => ({ id, title, level: level as 'A' | 'AA' | 'AAA' })),
  impactedUsers: beneficiaries,
  tags: ['media'],
  testingMethods: ['semi-automated'],
}));

export const mediaIssueInstances: A11yIssueInstance[] = Object.entries(mediaSidebarExamples).map(
  ([id, example]) => ({
    id: `accessibility-${id}`,
    issueId: `media-${id}`,
    pageId: 'accessibility',
    label: example.label,
    description: 'barrier' in example ? example.barrier : example.prompt,
    solutionDescription: example.prompt,
  }),
);
