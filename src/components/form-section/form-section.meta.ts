import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'FormSection',
  slug: 'form-section',
  category: 'app-structure',
  status: 'stable',
  description:
    'A titled group of fields on a create or settings page, with FormActions as the sticky footer of a create page.',
  whenToUse: [
    'A create page split into sections: General, Schedule, Notifications.',
    'A Settings tab where each section saves on its own: pass `footer` with a Save button.',
    'FormActions closes a create page with Cancel and one primary button, always in view.',
  ],
  whenNotToUse: [
    { text: 'A form of up to three fields: a dialog is enough.', use: 'dialog' },
    { text: 'Grouping related inputs, such as a set of radios, inside one field.', use: 'field' },
    { text: 'A titled block of read-only content.', use: 'card' },
  ],
  exports: ['FormSection', 'FormActions'],
  examples: [
    { file: 'default', title: 'Default' },
    {
      file: 'create-page',
      title: 'Create page',
      description:
        'Sections, then a sticky FormActions bar with Cancel and the one primary button.',
    },
    { file: 'settings', title: 'Settings section that saves on its own' },
    { file: 'worst-case', title: 'Long titles and descriptions' },
  ],
  accessibility: [
    'Each section is a group named by its h2, so fields are announced with their section, and the h2s let screen reader users jump between sections. It is not a landmark, so a long form does not add a dozen landmarks.',
    'The title, description and fields are one column in reading order at every width, so the visual order and the source order always match.',
    'FormActions is a labelled group. Keep it last in the form so Tab reaches Cancel then the primary button after the fields.',
  ],
  content: [
    'The title names what the fields decide: "Schedule", not "Section 2".',
    'The description is one or two sentences about why, not a restatement of the labels.',
    'The footer button repeats the action: "Save schedule", not "Save".',
  ],
  related: ['page-header', 'field', 'input', 'button', 'dialog'],
  since: '1.0.0',
});
