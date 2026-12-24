import { Code, Heading, Kbd, Lead, Text } from '@mate-ui/react';
import { CodeBlock } from '../site/code-block';
import { Prose } from '../site/prose';
import { useSite, type Localized } from '../site/site-locale';

const sizes = ['display', 'h1', 'h2', 'h3', 'h4'] as const;

const specimens: Localized<{ display: string; sans: string; mono: string }> = {
  pt: {
    display: 'Encurte um link',
    sans: 'A rápida raposa marrom pula sobre o cão preguiçoso. 0123456789',
    mono: "const shortLink = 'mate.example/launch';",
  },
  en: {
    display: 'Shorten a link',
    sans: 'The quick brown fox jumps over the lazy dog. 0123456789',
    mono: "const shortLink = 'mate.example/launch';",
  },
  es: {
    display: 'Acorta un enlace',
    sans: 'El veloz zorro marrón salta sobre el perro perezoso. 0123456789',
    mono: "const shortLink = 'mate.example/launch';",
  },
};

function Specimens() {
  const { tx } = useSite();
  const text = tx(specimens);
  return (
    <div className="not-prose my-8 flex flex-col gap-6 rounded-lg border border-border p-6">
      <div>
        <p className="mb-1 font-mono text-xs text-muted-foreground">type-display</p>
        <p className="type-display text-5xl">{text.display}</p>
      </div>
      <div>
        <p className="mb-1 font-mono text-xs text-muted-foreground">font-sans</p>
        <p className="text-lg">{text.sans}</p>
      </div>
      <div>
        <p className="mb-1 font-mono text-xs text-muted-foreground">font-mono</p>
        <p className="font-mono">{text.mono}</p>
      </div>
    </div>
  );
}

const scaleText: Localized = {
  pt: 'Título de exemplo',
  en: 'Sample heading',
  es: 'Título de ejemplo',
};

function Scale() {
  const { tx } = useSite();
  return (
    <div className="not-prose my-6 flex flex-col gap-5 rounded-lg border border-border p-6">
      {sizes.map((size) => (
        <div key={size} className="flex items-baseline gap-6">
          <span className="w-16 shrink-0 font-mono text-xs text-muted-foreground">{size}</span>
          <Heading level={2} size={size} className="truncate">
            {tx(scaleText)}
          </Heading>
        </div>
      ))}
    </div>
  );
}

const componentText: Localized<{
  heading: string;
  lead: string;
  body: string;
  muted: string;
  press: string;
  search: string;
  run: string;
}> = {
  pt: {
    heading: 'Seus links',
    lead: 'Um parágrafo de abertura, um pouco maior que o texto.',
    body: 'Texto corrido no corpo da página.',
    muted: 'Texto secundário, para legendas e dicas.',
    press: 'Pressione',
    search: 'para buscar. Para rodar o projeto, use',
    run: 'pnpm dev',
  },
  en: {
    heading: 'Your links',
    lead: 'An opening paragraph, a little larger than body text.',
    body: 'Running text in the body of the page.',
    muted: 'Secondary text, for captions and hints.',
    press: 'Press',
    search: 'to search. To run the project, use',
    run: 'pnpm dev',
  },
  es: {
    heading: 'Tus enlaces',
    lead: 'Un párrafo de apertura, un poco más grande que el texto.',
    body: 'Texto corrido en el cuerpo de la página.',
    muted: 'Texto secundario, para leyendas y sugerencias.',
    press: 'Presiona',
    search: 'para buscar. Para ejecutar el proyecto, usa',
    run: 'pnpm dev',
  },
};

function ComponentsSample() {
  const { tx } = useSite();
  const text = tx(componentText);
  return (
    <div className="not-prose my-6 flex flex-col gap-3 rounded-lg border border-border p-6">
      <Heading level={3}>{text.heading}</Heading>
      <Lead>{text.lead}</Lead>
      <Text>{text.body}</Text>
      <Text size="sm" tone="muted">
        {text.muted}
      </Text>
      <Text>
        {text.press} <Kbd>⌘</Kbd> <Kbd>K</Kbd> {text.search} <Code>{text.run}</Code>.
      </Text>
    </div>
  );
}

const componentsCode = `
import { Code, Heading, Kbd, Lead, Text } from '@/components/ui/typography';

<Heading level={3}>Your links</Heading>
<Lead>An opening paragraph.</Lead>
<Text>Running text.</Text>
<Text size="sm" tone="muted">Secondary text.</Text>
<Text>Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search. Run <Code>pnpm dev</Code>.</Text>`;

const headingCode = `
{/* level picks the element, size picks the look */}
<Heading level={2} size="h4">A small h2</Heading>
<Heading level={1} size="display">A display h1</Heading>`;

const tokensCode = `
:root {
  --typeface-sans: 'Mona Sans Variable', system-ui, sans-serif;
  --typeface-display: var(--typeface-sans);
  --typeface-mono: 'Geist Mono Variable', ui-monospace, monospace;

  /* Titles only. Each face needs its own setting. */
  --display-weight: 600;
  --display-width: 112%;
  --display-tracking: -0.018em;
  --display-word-spacing: 0.06em;
}`;

const serifCode = `
/* after the Mate import */
:root {
  --typeface-display: 'Source Serif 4 Variable', Georgia, serif;
  --display-weight: 500;
  --display-width: 100%;
  --display-tracking: -0.012em;
  --display-word-spacing: 0em;
}`;

const utilityCode = `
<p className="type-display text-3xl">R$ 2.703</p>`;

const slots = {
  specimens: <Specimens />,
  scale: <Scale />,
  sample: <ComponentsSample />,
  components: <CodeBlock code={componentsCode} />,
  heading: <CodeBlock code={headingCode} />,
  tokens: <CodeBlock title="tokens.css" code={tokensCode} />,
  serif: <CodeBlock title="app.css" code={serifCode} />,
  utility: <CodeBlock code={utilityCode} />,
};

export function TypographyGuide() {
  const { tx } = useSite();
  return (
    <Prose slots={slots}>
      {tx({
        pt: `
O padrão é uma família só, a Mona Sans, com dois comportamentos: normal no texto e mais larga e firme nos títulos. A
Geist Mono fica para código. Uma família variável mantém a página coesa e carrega um arquivo.

{{specimens}}

## Títulos

{{scale}}

\`level\` escolhe o elemento e a estrutura do documento. \`size\` escolhe a aparência. Sem \`size\`, vale o do nível.

{{heading}}

Elementos \`h1\` a \`h4\` comuns já seguem os mesmos tokens. Para dar essa aparência a algo que não é título, como um
número grande, use a classe \`type-display\`.

{{utility}}

## Texto

{{sample}}

{{components}}

- \`Text\` tem \`size\` (\`lg\`, \`base\`, \`sm\`, \`xs\`) e \`tone\` (\`default\`, \`muted\`, \`destructive\`, \`success\`).
- Mantenha o texto corrido entre 65 e 75 caracteres por linha.
- Botões, campos e tabelas usam sempre a fonte do texto.

## Trocar a fonte

São estes os tokens:

{{tokens}}

Fontes diferentes pedem peso, largura e espaçamento diferentes, por isso os títulos têm tokens próprios. Uma serifa, por
exemplo:

{{serif}}

Para ver outras combinações funcionando, abra [Estilos](/docs/looks). Para carregar as fontes, veja
[Instalação](/docs/installation).
`,
        en: `
The default is a single family, Mona Sans, with two behaviors: regular in text, wider and firmer in titles. Geist Mono is
for code. One variable family keeps the page together and loads one file.

{{specimens}}

## Titles

{{scale}}

\`level\` picks the element and the document outline. \`size\` picks the look. Without \`size\`, the level decides.

{{heading}}

Plain \`h1\` to \`h4\` elements already follow the same tokens. To give that look to something that is not a title, such as
a large figure, use the \`type-display\` class.

{{utility}}

## Text

{{sample}}

{{components}}

- \`Text\` has \`size\` (\`lg\`, \`base\`, \`sm\`, \`xs\`) and \`tone\` (\`default\`, \`muted\`, \`destructive\`, \`success\`).
- Keep running text between 65 and 75 characters per line.
- Buttons, fields and tables always use the text face.

## Changing the font

These are the tokens:

{{tokens}}

Different faces need different weight, width and tracking, so titles have tokens of their own. A serif, for example:

{{serif}}

To see other combinations at work, open [Looks](/docs/looks). To load the fonts, see
[Installation](/docs/installation).
`,
        es: `
El valor predeterminado es una sola familia, Mona Sans, con dos comportamientos: normal en el texto, más ancha y firme en
los títulos. Geist Mono es para código. Una familia variable mantiene unida la página y carga un solo archivo.

{{specimens}}

## Títulos

{{scale}}

\`level\` elige el elemento y la estructura del documento. \`size\` elige la apariencia. Sin \`size\`, decide el nivel.

{{heading}}

Los elementos \`h1\` a \`h4\` comunes ya siguen los mismos tokens. Para dar esa apariencia a algo que no es un título, como
una cifra grande, usa la clase \`type-display\`.

{{utility}}

## Texto

{{sample}}

{{components}}

- \`Text\` tiene \`size\` (\`lg\`, \`base\`, \`sm\`, \`xs\`) y \`tone\` (\`default\`, \`muted\`, \`destructive\`, \`success\`).
- Mantén el texto corrido entre 65 y 75 caracteres por línea.
- Botones, campos y tablas usan siempre la fuente del texto.

## Cambiar la fuente

Estos son los tokens:

{{tokens}}

Cada fuente pide su peso, ancho y espaciado, por eso los títulos tienen tokens propios. Una serifa, por ejemplo:

{{serif}}

Para ver otras combinaciones, abre [Estilos](/docs/looks). Para cargar las fuentes, mira
[Instalación](/docs/installation).
`,
      })}
    </Prose>
  );
}
