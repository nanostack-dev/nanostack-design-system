import { defineMeta } from '../../lib/meta.ts';

export default defineMeta({
  name: 'CodeBlock',
  slug: 'code-block',
  category: 'data-display',
  status: 'stable',
  description:
    'A multi-line code sample in plain monospace text, with an optional title, language label and copy button.',
  whenToUse: [
    'A request or response body, a flow definition, a cURL command or a log excerpt people read or copy.',
    'A file with a name, such as `checkout.flow.yaml`.',
  ],
  whenNotToUse: [
    { text: 'A single identifier or value inside a sentence.', use: 'code' },
    { text: 'An editable code field: it only displays text.' },
    { text: 'Copying one short value with no surrounding sample.', use: 'copy-button' },
  ],
  exports: ['CodeBlock'],
  examples: [
    { file: 'default', title: 'Default' },
    { file: 'titled', title: 'Title and language' },
    { file: 'scrolling', title: 'Limited height' },
    { file: 'worst-case', title: 'Long lines and a long file' },
  ],
  accessibility: [
    'The code is real text in a pre element, so it can be selected, searched and read by screen readers.',
    'When it scrolls in either direction, the block is a labelled region in the Tab order; arrow keys, Page Up and Page Down scroll it.',
    'The copy button is named after the title ("Copy checkout.flow.yaml") and announces "Copied".',
    'There is no syntax colour, so nothing depends on colour perception.',
  ],
  content: [
    'Show a runnable sample: real endpoints, real field names, no placeholder values that break when pasted.',
    'Name the file or the format, so people know what they are copying.',
  ],
  related: ['code', 'copy-button', 'scroll-area'],
  since: '1.0.0',
});
