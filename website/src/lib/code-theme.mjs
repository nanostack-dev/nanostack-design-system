import { createCssVariablesTheme } from 'shiki';

/**
 * The syntax theme for every code block on the site. It emits CSS variables instead of colours,
 * and `site.css` maps each one to a Field text token, so code follows the page's theme and
 * contrast setting and keeps the token pairs' contrast guarantees. A fixed light/dark pair of
 * editor themes cannot do that: its colours were chosen for its own background.
 */
export const codeTheme = createCssVariablesTheme({
  name: 'field',
  variablePrefix: '--code-',
  variableDefaults: {},
  fontStyle: true,
});
