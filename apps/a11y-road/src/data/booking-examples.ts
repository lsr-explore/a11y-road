export const editSections = {
  provider: 'Provider',
  'date-and-time': 'Date and time',
  'contact-details': 'Contact details',
} as const;

export type EditSection = keyof typeof editSections;

export const isEditSection = (section: string): section is EditSection =>
  Object.hasOwn(editSections, section);

export const reviewExamples = {
  names: 'Edit link names',
  focus: 'Return focus after Cancel',
};

export const contactExamples = {
  label: 'Sample contact field group',
  focus: 'Sample contact input',
  error: 'Sample contact error message',
};
