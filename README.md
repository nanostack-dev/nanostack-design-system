# @nanostackorg/design-system

**Field**, the Nanostack design system: React components on [Base UI](https://base-ui.com), styled by design tokens, with a closed, typed API. It has warm stone neutrals, a plum accent, Instrument Sans and Geist Mono, light and dark themes with higher-contrast variants, and comfortable and compact densities.

Documentation: the `website/` folder (`pnpm website`). Agents read `dist/llms/llms.txt` in the installed package.

## Install

```bash
pnpm add @nanostackorg/design-system
```

React 19 is a peer dependency. The package ships compiled CSS: no Tailwind or PostCSS setup is needed.

```tsx
// main.tsx
import '@nanostackorg/design-system/fonts.css';
import '@nanostackorg/design-system/styles.css';

import { DesignSystemProvider } from '@nanostackorg/design-system';
import { Link } from 'react-router';

createRoot(root).render(
  <DesignSystemProvider theme="system" linkComponent={Link}>
    <App />
  </DesignSystemProvider>,
);
```

The provider:

- sets the theme (`light`, `dark`, `system`), contrast (`standard`, `more`) and density (`comfortable`, `compact`);
- renders popups and toasts inside the themed root;
- renders every link through your router.

## Use

```tsx
import { Button, Dialog, DialogClose, Field, Input, Stack } from '@nanostackorg/design-system';

<Dialog
  trigger={
    <Button variant="solid" tone="accent">
      Create API key
    </Button>
  }
  title="Create API key"
  footer={
    <>
      <DialogClose />
      <Button type="submit" variant="solid" tone="accent">
        Create key
      </Button>
    </>
  }
  onSubmit={createKey}
>
  <Stack gap={5}>
    <Field label="Name">
      <Input required />
    </Field>
  </Stack>
</Dialog>;
```

Components take typed props only; `className` and `style` are refused. Lay out with `Stack`, `Inline`, `Grid` and `Box`. Keep products on the API with the ESLint plugin:

```js
// eslint.config.js
import nanostack from '@nanostackorg/design-system/eslint';

export default [nanostack.configs.recommended];
```

## Exports

| Path                          | What                                                                                                     |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| `@nanostackorg/design-system` | Components, `DesignSystemProvider`, `useToast`, prop types                                               |
| `/styles.css`                 | Tokens, base styles and every component's CSS, in cascade layers `ns.tokens`, `ns.base`, `ns.components` |
| `/fonts.css`                  | Instrument Sans and Geist Mono (Fontsource, variable)                                                    |
| `/tailwind.css`               | Optional Tailwind v4 theme mapped to the tokens, for product code that uses Tailwind                     |
| `/tokens.json`                | Every token with its value per theme                                                                     |
| `/eslint`                     | The ESLint plugin                                                                                        |
| `/llms/*`                     | Docs for agents: `llms.txt`, `llms-full.txt`, one Markdown file per component and guide                  |

## Develop

See [AGENTS.md](AGENTS.md) for the rules, the [component contract](docs/technical/component-contract.md), and [setup](docs/development/setup.md). `pnpm check` runs every gate.

Upgrading from 0.4: [migration guide](docs/migration/1.0.md).
