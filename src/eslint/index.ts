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
    const namespaces = new Set<string>();
    type Attribute = {
      type: string;
      name?: { name?: string };
      argument?: { type: string; properties?: Array<ObjectMember> };
    };
    type ObjectMember = {
      type: string;
      computed?: boolean;
      key?: { type: string; name?: string; value?: unknown };
    };
    const keyName = (member: ObjectMember): string | undefined => {
      if (member.type !== 'Property' || member.computed || !member.key) return undefined;
      if (member.key.type === 'Identifier') return member.key.name;
      if (member.key.type === 'Literal' && typeof member.key.value === 'string')
        return member.key.value;
      return undefined;
    };
    return {
      ImportDeclaration(node) {
        if (node.source.value !== PACKAGE) return;
        for (const specifier of node.specifiers) {
          if (specifier.type === 'ImportNamespaceSpecifier') {
            namespaces.add(specifier.local.name);
          } else if (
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
          name: {
            type: string;
            name?: string;
            object?: { type: string; name?: string };
            property?: { name?: string };
          };
          attributes: Attribute[];
        };
        let component: string | undefined;
        if (element.name.type === 'JSXIdentifier' && element.name.name) {
          if (imported.has(element.name.name)) component = element.name.name;
        } else if (
          element.name.type === 'JSXMemberExpression' &&
          element.name.object?.type === 'JSXIdentifier' &&
          namespaces.has(element.name.object.name ?? '') &&
          element.name.property?.name &&
          !OPEN.has(element.name.property.name)
        ) {
          component = `${element.name.object.name}.${element.name.property.name}`;
        }
        if (!component) return;
        const report = (attribute: Attribute, prop: string) =>
          context.report({
            node: attribute as unknown as Rule.Node,
            messageId: 'closed',
            data: { component: component!, prop },
          });
        for (const attribute of element.attributes) {
          if (attribute.type === 'JSXAttribute') {
            const prop = attribute.name?.name;
            if (prop === 'className' || prop === 'style') report(attribute, prop);
          } else if (
            attribute.type === 'JSXSpreadAttribute' &&
            attribute.argument?.type === 'ObjectExpression'
          ) {
            for (const member of attribute.argument.properties ?? []) {
              const prop = keyName(member);
              if (prop === 'className' || prop === 'style') report(attribute, prop);
            }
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
    const CLASS_HELPERS = new Set(['cx', 'clsx', 'classnames', 'classNames']);
    const SELECTORS = new Set(['querySelector', 'querySelectorAll', 'closest', 'matches']);
    type Parent = {
      type: string;
      name?: { name?: string };
      callee?: { type: string; name?: string; property?: { name?: string } };
      arguments?: unknown[];
    };
    // Where a string can name an internal class: a class attribute, a class-joining helper or a
    // DOM selector. Anywhere else (a DNS name, a test id) `ns-` is only text.
    const where = (node: Rule.Node): 'class' | 'style' | 'selector' | undefined => {
      let child: unknown = node;
      for (const ancestor of context.sourceCode.getAncestors(node).reverse()) {
        const parent = ancestor as unknown as Parent;
        if (parent.type === 'JSXAttribute') {
          const name = parent.name?.name;
          if (name === 'className' || name === 'class') return 'class';
          if (name === 'style') return 'style';
          return undefined;
        }
        if (parent.type === 'CallExpression' && parent.callee) {
          const { callee } = parent;
          if (
            callee.type === 'Identifier' &&
            CLASS_HELPERS.has(callee.name ?? '') &&
            parent.arguments?.includes(child)
          )
            return 'class';
          if (
            callee.type === 'MemberExpression' &&
            SELECTORS.has(callee.property?.name ?? '') &&
            parent.arguments?.[0] === child
          )
            return 'selector';
        }
        if (/Function|Statement|Declaration|Program/.test(parent.type)) return undefined;
        child = ancestor;
      }
      return undefined;
    };
    const check = (node: Rule.Node, value: string) => {
      const place = where(node);
      if (!place) return;
      // Private custom properties are set through `style`; the classes through the other places.
      const pattern =
        place === 'style' ? /(?:^|[\s.'"])(--_[\w-]+)/ : /(?:^|[\s.'"])(ns-[a-z][\w-]*|--_[\w-]+)/;
      const match = pattern.exec(value);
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
    const allowed = new Set([
      'styles.css',
      'layers.css',
      'fonts.css',
      'tailwind.css',
      'tokens.json',
      'eslint',
      'package.json',
    ]);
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
