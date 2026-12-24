# Working on Mate

How to run, extend and publish this repository. To use Mate in a project, see the
[README](README.md).

- `packages/ui`: components, blocks, tokens and skills.
- `apps/docs`: the documentation site and the example sites. Its build also serves
  the registry under `/r`.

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
`README.md`, rebuild, and keep the old address redirecting. Projects that installed Mate
have it saved in `components.json`. If the old domain is ever given up, whoever
registers it can answer those requests with their own code.

## Dependencies and supply chain

`pnpm-workspace.yaml` waits three days before accepting a new release
(`minimumReleaseAge`) and only lets `esbuild` run install scripts. Run
`pnpm audit` before publishing a new version.
