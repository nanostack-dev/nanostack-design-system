// ESLint plugin for products that use the design system. Flat config:
//
//   import nanostack from '@nanostackorg/design-system/eslint';
//   export default [nanostack.configs.recommended];
//
// It keeps products on the closed API: no restyling components, no internal classes,
// no deep imports.
import type { ESLint, Linter, Rule } from 'eslint';

const PACKAGE = '@nanostackorg/design-system';
const OPEN = new Set(['Box']);

const noStyleProps: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow className and style on design-system components (Box is the exception).',
    },
    messages: {
      closed:
        '{{component}} does not take `{{prop}}`: the design system owns its look. Use a prop, a layout primitive, or ask for a variant.',
    },
    schema: [],
  },
  create(context) {
    const imported = new Set<string>();
    return {
      ImportDeclaration(node) {
        if (node.source.value !== PACKAGE) return;
        for (const specifier of node.specifiers) {
          if (
            specifier.type === 'ImportSpecifier' &&
            specifier.imported.type === 'Identifier' &&
            !OPEN.has(specifier.imported.name)
          ) {
            imported.add(specifier.local.name);
          }
        }
      },
      // JSX nodes are not in the base ESTree types; read them structurally.
      JSXOpeningElement(node: Rule.Node) {
        const element = node as unknown as {
          name: { type: string; name?: string };
          attributes: Array<{ type: string; name?: { name?: string } }>;
        };
        if (
          element.name.type !== 'JSXIdentifier' ||
          !element.name.name ||
          !imported.has(element.name.name)
        )
          return;
        for (const attribute of element.attributes) {
          const prop = attribute.type === 'JSXAttribute' ? attribute.name?.name : undefined;
          if (prop === 'className' || prop === 'style') {
            context.report({
              node: attribute as unknown as Rule.Node,
              messageId: 'closed',
              data: { component: element.name.name, prop },
            });
          }
        }
      },
    };
  },
};

const noInternalClasses: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow the internal ns- class names and --_ private properties in product code.',
    },
    messages: {
      internal:
        '`{{name}}` is internal to the design system and changes without notice. Use the component instead.',
    },
    schema: [],
  },
  create(context) {
    const check = (node: Rule.Node, value: string) => {
      const match = /(?:^|[\s.'"])(ns-[a-z][\w-]*|--_[\w-]+)/.exec(value);
      if (match) context.report({ node, messageId: 'internal', data: { name: match[1]! } });
    };
    return {
      Literal(node) {
        if (typeof node.value === 'string') check(node, node.value);
      },
      TemplateElement(node) {
        check(node, node.value.raw);
      },
    };
  },
};

const noDeepImports: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: { description: 'Disallow imports from inside the design-system package.' },
    messages: {
      deep: 'Import from `{{pkg}}`; `{{path}}` is not public and breaks on upgrade.',
    },
    schema: [],
  },
  create(context) {
    const allowed = new Set(['styles.css', 'fonts.css', 'tailwind.css', 'tokens.json', 'eslint']);
    return {
      ImportDeclaration(node) {
        const path = String(node.source.value);
        if (!path.startsWith(`${PACKAGE}/`)) return;
        const rest = path.slice(PACKAGE.length + 1);
        if (allowed.has(rest) || rest.startsWith('llms/')) return;
        context.report({ node, messageId: 'deep', data: { pkg: PACKAGE, path } });
      },
    };
  },
};

const plugin = {
  meta: { name: '@nanostackorg/design-system', version: '1.0.0-beta.0' },
  rules: {
    'no-style-props': noStyleProps,
    'no-internal-classes': noInternalClasses,
    'no-deep-imports': noDeepImports,
  },
  configs: {} as Record<string, Linter.Config>,
} satisfies ESLint.Plugin & { configs: Record<string, Linter.Config> };

plugin.configs.recommended = {
  name: '@nanostackorg/design-system/recommended',
  plugins: { nanostack: plugin },
  rules: {
    'nanostack/no-style-props': 'error',
    'nanostack/no-internal-classes': 'error',
    'nanostack/no-deep-imports': 'error',
  },
};

export default plugin;
