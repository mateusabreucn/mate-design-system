# Mate - Design System

A simple design system with many things already working together, open to customizing,
that keeps my personal projects looking related. Use it the same way if you like.

An open-source design system for React 19 and Tailwind CSS v4. Built on Base UI
with built-in strings in English, Brazilian Portuguese and Spanish. A few tokens
(brand color, neutrals, radius, density, title face) change the character of
every component at once, so the same parts fit different projects.

- `packages/ui` is the source of a [shadcn registry](https://ui.shadcn.com/docs/registry):
  48 components on top of Base UI and 8 whole screens (blocks), laid out the way
  they land in a project.
- `apps/docs` is the documentation site, with live examples for every component.
  Its build also serves the registry under `/r`. Four example sites and four apps
  made with the library live at `/examples`.

Components are copied into each project with the shadcn CLI, one at a time,
together with only what they depend on. The copy belongs to the project: edit it
freely, and pull upstream changes with `add --diff` when you want them.

## Run it

Requires Node 20 or newer and pnpm 10.

```sh
pnpm install
pnpm dev             # registry JSON, then the docs site on http://localhost:5173
pnpm build           # registry JSON, then the docs site, into apps/docs/dist
pnpm registry:build  # regenerates registry.json and the JSON in apps/docs/public/r
pnpm typecheck
pnpm test            # unit and contrast tests for the library
pnpm check           # everything above, before publishing
```

## Use it in a project

The project needs React 19, Tailwind CSS 4 and an `@/*` import alias.

```sh
npx shadcn@latest init https://mateds.mateusdev.io/r/theme.json
npx shadcn@latest registry add "@mate=https://mateds.mateusdev.io/r/{name}.json"
npx shadcn@latest add @mate/button @mate/locale-pt-br
```

`init` copies the tokens to `styles/mate/` and the `cn` helper to `lib/utils.ts`.
Import the tokens once, after Tailwind:

```css
@import 'tailwindcss';
@import './styles/mate/index.css';
```

```tsx
import { Button } from '@/components/ui/button';
import { MateProvider } from '@/lib/locale/provider';
import { ptBR } from '@/lib/locale/pt-br';

<MateProvider locale={ptBR}>
  <Button>Criar link</Button>
</MateProvider>;
```

To see what changed upstream before updating a component you edited:

```sh
npx shadcn@latest add @mate/button --diff src/components/ui/button.tsx
```

Every component is in the registry under the name on its docs page. Blocks use the
`block-` prefix: `npx shadcn@latest add @mate/block-dashboard`. Theme switching is
`@mate/theme-provider`.

The default fonts are Mona Sans and Geist Mono, both on Fontsource and both
optional:

```sh
pnpm add @fontsource-variable/mona-sans @fontsource-variable/geist-mono
```

```ts
import '@fontsource-variable/mona-sans/wdth.css';
import '@fontsource-variable/geist-mono';
```

In Next.js, add `suppressHydrationWarning` to `<html>` and render `<ThemeScript />`
in the head.

## Theming

| What | How |
| --- | --- |
| Mode | No class follows the system. `.light` or `.dark` forces a mode on the page or any subtree. |
| Brand | `data-brand="green \| blue \| plum \| clay \| ochre"`, or any color with `data-brand="custom"` and `--brand: #hex`. It colors backgrounds, text, lines and buttons, and text always passes 4.5:1. `neutral`, the default, is black and white. |
| Brand on accents only | `data-tint="none"`. Backgrounds and text go back to gray. |
| Grays | `data-base="neutral \| zinc \| stone"`, or your own with `--base-hue` and `--base-chroma`. Used without a brand, or with `data-tint="none"`. |
| Contrast | Follows the system. `data-contrast="less \| standard \| more"` picks one. |
| Lines | `--line` (default `1px`) is the thickness of every border. |
| Radius | `--radius` (default `0.5rem`). Every corner derives from it. |
| Density | `data-density="compact \| default \| comfortable"` on `<html>`. |
| Fonts | `--typeface-sans`, `--typeface-display`, `--typeface-mono`, and `--display-*` for titles. |
| Any token | Redefine it after the import, using `light-dark(light, dark)`. |

The Looks page in the docs builds this visually and prints the CSS to copy.

Tokens live in `packages/ui/src/styles/tokens.css`, base and brand colors in `palettes.css`.

## Extend it

- **A color:** one `[data-base='name']` (hue and chroma) or `[data-brand='name']`
  (one color) block, then add the name to `bases` or `brands` on `ThemeProvider`.
- **A language:** one `LocaleDefinition` object. Copy `packages/ui/src/lib/locale/en-us.ts`.
- **A component:** one file in `packages/ui/src/components/ui`, importing through
  `@/` only, and an export in `src/index.ts`. Then a demo in `apps/docs/src/demos`
  and an entry in `apps/docs/src/site/registry.ts`.
- **An example:** a page in `apps/docs/src/examples` wrapped in `ExampleFrame`, plus
  its entry in `data.ts` and `index.ts`. It gets a route at `/examples/<slug>`.
- **A block:** one file in `packages/ui/src/blocks`, and an entry in
  `apps/docs/src/site/blocks.ts`.

`pnpm registry:build` writes `registry.json` from the imports in the code. Do not
edit that file by hand.

The conventions every component follows are in the docs under Architecture.

## For AI agents

```sh
npx skills add https://mateds.mateusdev.io
```

The [skills.sh](https://skills.sh) CLI keeps one copy in `.agents/skills/` and links it
into Claude Code and other assistants. The four skills (setup, components, theming,
review) are text only and live in `packages/ui/skills`. The site also serves
`/llms.txt` and `/llms-full.txt`. `pnpm registry:build` writes all of it from the
docs catalog.

## Publishing

`pnpm build` writes a static site to `apps/docs/dist`. The server needs to:

- answer unknown paths with `index.html`, so links into the docs work;
- serve `/.well-known/`, which some configurations block along with other dot files;
- use HTTPS, since whoever can change these files changes what people install.

With nginx (adjust the paths):

```nginx
server {
    server_name mateds.mateusdev.io;
    root /var/www/mateds;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    add_header X-Frame-Options SAMEORIGIN always;
    server_tokens off;

    location / { try_files $uri $uri/ /index.html; }
    location /r/ { try_files $uri =404; }
    location /.well-known/agent-skills/ { try_files $uri =404; }
}
```

To move to another domain, change `apps/docs/src/site/site-url.ts` and the address in
this file, rebuild, and keep the old address redirecting. Projects that installed Mate
have it saved in `components.json`. If the old domain is ever given up, whoever
registers it can answer those requests with their own code.

## Dependencies and supply chain

`pnpm-workspace.yaml` waits three days before accepting a new release
(`minimumReleaseAge`) and only lets `esbuild` run install scripts. Run
`pnpm audit` before publishing a new version.

## License

[MIT](LICENSE). Anyone can use it.
