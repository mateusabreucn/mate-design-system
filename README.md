# Mate - Design System

![Mate logo](docs/brand/png/mate-readme-banner.png)

Mate is the design system I use to keep my personal projects looking related. It is
open source, simple to customize, and you can use it the same way.

It has 48 components and 8 ready-made screens for React 19 and Tailwind CSS 4, built on
[Base UI](https://base-ui.com). Light and dark mode, accessibility and texts in English,
Portuguese and Spanish are included. Change a few tokens, such as color, corners and
font, and every component follows.

Mate is not a package you import. The [shadcn](https://ui.shadcn.com) CLI copies each
component into your project, and the copy is yours to edit.

## Install

Your project needs React 19, Tailwind CSS 4 and an `@/*` import alias.

1. Add the theme and a first component:

   ```sh
   npx shadcn@latest init https://mateds.mateusdev.io/r/theme.json
   npx shadcn@latest registry add "@mate=https://mateds.mateusdev.io/r/{name}.json"
   npx shadcn@latest add @mate/button
   ```

   If the project already has a `components.json`, skip `init` and run
   `npx shadcn@latest add @mate/theme` after `registry add`.

2. Import the tokens in your global CSS, after Tailwind. Adjust the path to where
   `styles/mate` was created:

   ```css
   @import 'tailwindcss';
   @import './styles/mate/index.css';
   ```

3. Use it:

   ```tsx
   import { Button } from '@/components/ui/button';

   <Button>Save</Button>;
   ```

Add anything else by name, such as `@mate/dialog` or `@mate/block-dashboard`. The full
list, with examples, is at [mateds.mateusdev.io](https://mateds.mateusdev.io).

If that address does not answer, serve the same files from this repository and use
the address `pnpm dev` prints (usually `http://localhost:5173`) in the commands above:

```sh
git clone https://github.com/mateusabreucn/mate-design-system.git
cd mate-design-system
pnpm install
pnpm dev
```

## Install the skills

Skills teach your AI assistant to use Mate. One command, run in your project, installs
them for Claude Code, Cursor, Codex and others:

```sh
npx skills add mateusabreucn/mate-design-system
```

| Skill | What it helps with |
| --- | --- |
| `mate-setup` | Installing Mate or fixing an installation |
| `mate-components` | Choosing components and building screens |
| `mate-theming` | Changing colors, dark mode, corners, density and fonts |
| `mate-review` | Checking a finished screen |

They are plain text, with no scripts. You can read them in
[`packages/ui/skills`](packages/ui/skills).

## If you are an AI agent

- Follow the install steps above in order, and check `components.json` first.
- The component list is in [`packages/ui/registry.json`](packages/ui/registry.json) and
  the source in [`packages/ui/src`](packages/ui/src). Use the names you find there.
- The site also serves its documentation as text, at `/llms.txt` and `/llms-full.txt`.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to run, extend and publish this
repository.

## License

[MIT](LICENSE). Anyone can use it.
