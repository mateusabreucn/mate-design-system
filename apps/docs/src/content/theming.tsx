import { Badge, Button, Progress, Switch, useTheme } from '@mate-ui/react';
import { CodeBlock } from '../site/code-block';
import { BrandColorSwatches, ColorDetails, CustomColor, DensityToggle, ModeToggle } from '../site/customizer';
import { Prose } from '../site/prose';
import { useSite, type Localized } from '../site/site-locale';

const sampleText: Localized<{
  primary: string;
  secondary: string;
  outline: string;
  badge: string;
  switchLabel: string;
  progressLabel: string;
}> = {
  pt: {
    primary: 'Primário',
    secondary: 'Secundário',
    outline: 'Contorno',
    badge: 'Novo',
    switchLabel: 'Interruptor de exemplo',
    progressLabel: 'Progresso de exemplo',
  },
  en: {
    primary: 'Primary',
    secondary: 'Secondary',
    outline: 'Outline',
    badge: 'New',
    switchLabel: 'Sample switch',
    progressLabel: 'Sample progress',
  },
  es: {
    primary: 'Primario',
    secondary: 'Secundario',
    outline: 'Contorno',
    badge: 'Nuevo',
    switchLabel: 'Interruptor de ejemplo',
    progressLabel: 'Progreso de ejemplo',
  },
};

/** A few components that read the current tokens. */
function Sample() {
  const { tx } = useSite();
  const text = tx(sampleText);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">{text.primary}</Button>
      <Button size="sm" variant="secondary">
        {text.secondary}
      </Button>
      <Button size="sm" variant="outline">
        {text.outline}
      </Button>
      <Badge variant="primary">{text.badge}</Badge>
      <Switch defaultChecked aria-label={text.switchLabel} />
      <Progress value={64} className="w-28" aria-label={text.progressLabel} />
    </div>
  );
}

function ControlRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </div>
  );
}

/** The same controls as the Appearance panel, next to a preview of what they change. */
function ThemeControls() {
  const { t } = useSite();
  const { resolvedMode, base, brand } = useTheme();
  return (
    <div className="not-prose my-6 flex flex-col gap-5 rounded-lg border border-border p-5">
      <ControlRow label={t.customizer.mode}>
        <ModeToggle />
      </ControlRow>
      <ControlRow label={t.customizer.brandColor}>
        <div className="flex flex-wrap items-center gap-4">
          <BrandColorSwatches />
          <CustomColor />
        </div>
      </ControlRow>
      <ColorDetails />
      <ControlRow label={t.customizer.density}>
        <DensityToggle />
      </ControlRow>
      <div className="flex flex-col gap-4 border-t border-border pt-5">
        <Sample />
        <p className="font-mono text-xs text-muted-foreground">
          class="{resolvedMode}" data-base="{base}" data-brand="{brand}"
        </p>
      </div>
    </div>
  );
}

interface ScopeProps {
  label: string;
  className?: string;
  attributes: Record<string, string>;
}

/** A subtree with its own mode, base or brand. It paints itself with the page tokens. */
function Scope({ label, className, attributes }: ScopeProps) {
  return (
    <div
      className={`${className ?? ''} flex flex-col gap-3 rounded-lg border border-border bg-background p-5 text-foreground`}
      {...attributes}
    >
      <p className="font-mono text-xs text-muted-foreground">{label}</p>
      <Sample />
    </div>
  );
}

function ScopedExamples() {
  return (
    <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">
      <Scope className="light" label={'class="light" data-brand="green"'} attributes={{ 'data-brand': 'green' }} />
      <Scope
        className="dark"
        label={'class="dark" data-brand="plum"'}
        attributes={{ 'data-brand': 'plum' }}
      />
    </div>
  );
}

const modeCode = `
<html class="dark">    <!-- the whole page -->
<aside class="dark">   <!-- only this sidebar -->
<div class="light">    <!-- a light card on a dark page -->`;

const attributesCode = `
<html data-brand="blue">

<section data-brand="green">
<aside class="dark" data-brand="plum">`;

const useThemeCode = `
import { useTheme } from '@/lib/theme/provider';

function ThemeControls() {
  const { mode, resolvedMode, setMode, base, setBase, bases, brand, setBrand, brands } = useTheme();
  // mode: 'light' | 'dark' | 'system'   resolvedMode: 'light' | 'dark'
  // The choice is saved in localStorage and kept in sync across tabs.
}`;

const providerCode = `
import { ThemeProvider } from '@/lib/theme/provider';

<ThemeProvider defaultMode="system" defaultBrand="blue" storageKey="my-app-theme">
  <App />
</ThemeProvider>`;

const customCode = `
<html data-brand="custom" style="--brand: #ff5a1f">`;

const tintCode = `
<html data-brand="blue" data-tint="none" data-base="zinc">`;

const baseCode = `
/* after the Mate import */
[data-base='sand'] {
  --base-hue: 85;
  --base-chroma: 0.018;
}`;

const brandCode = `
[data-brand='coral'] {
  --brand: #e2553d;
}`;

const registerCode = `
import { ThemeProvider } from '@/lib/theme/provider';
import { BASE_COLORS, BRAND_COLORS } from '@/lib/theme/theme';

<ThemeProvider
  bases={[...BASE_COLORS, 'sand']}
  brands={[...BRAND_COLORS, 'coral']}
  defaultBrand="coral"
>`;

const radiusCode = `
:root {
  --radius: 0.75rem; /* default is 0.5rem */
}`;

const densityCode = `
<html data-density="compact">`;

const overrideCode = `
/* after the Mate import */
:root {
  --destructive: light-dark(oklch(0.5 0.22 25), oklch(0.72 0.17 24));
}`;

const slots = {
  controls: <ThemeControls />,
  mode: <CodeBlock code={modeCode} />,
  custom: <CodeBlock code={customCode} />,
  attributes: <CodeBlock code={attributesCode} />,
  scopes: <ScopedExamples />,
  tint: <CodeBlock code={tintCode} />,
  base: <CodeBlock title="app.css" code={baseCode} />,
  brand: <CodeBlock title="app.css" code={brandCode} />,
  register: <CodeBlock title="app.tsx" code={registerCode} />,
  radius: <CodeBlock title="app.css" code={radiusCode} />,
  density: <CodeBlock code={densityCode} />,
  hook: <CodeBlock code={useThemeCode} />,
  provider: <CodeBlock title="app.tsx" code={providerCode} />,
  override: <CodeBlock title="app.css" code={overrideCode} />,
};

export function Theming() {
  const { tx } = useSite();
  return (
    <Prose slots={slots}>
      {tx({
        pt: `
Cada escolha é uma classe, um atributo ou uma variável CSS no \`<html>\`. Para partir de um conjunto pronto, veja
[Estilos](/docs/looks).

{{controls}}

## Modo

Cada token guarda os dois valores com a função CSS \`light-dark()\`. Sem classe, o Mate segue o sistema. \`.light\` e
\`.dark\` forçam um modo na página ou em qualquer elemento.

{{mode}}

Os componentes não usam a variante \`dark:\`. Se você usar no seu código, ela reage só à classe \`.dark\`, nunca ao sistema.

## Cor

Você dá uma cor e o Mate calcula o resto: botões e estados marcados com ela inteira, fundo, bordas e texto tingidos por
ela, a versão do modo escuro e o texto legível por cima.

{{custom}}

Também há cores prontas: \`green\`, \`blue\`, \`plum\`, \`clay\` e \`ochre\`. Para dar um nome à sua:

{{brand}}

## Cor só nos destaques

Com \`data-tint="none"\`, a cor fica nos botões, nos estados marcados e no foco. O resto usa um cinza:
\`neutral\`, \`zinc\` (frio) ou \`stone\` (quente). Esse cinza também vale quando não há marca.

{{tint}}

Para criar outro cinza, defina matiz e croma. Acima de 0.02 de croma, ele deixa de parecer cinza.

{{base}}

Inclua os nomes novos no provider, que só aceita valores conhecidos:

{{register}}

## Cantos

\`--radius\` é o único valor. Botões, campos, cartões, chaves, sliders e avatares derivam dele.

{{radius}}

## Densidade

\`data-density\` muda a altura de controles, linhas de lista e células de tabela: \`compact\`, \`default\` ou
\`comfortable\`. Coloque no \`<html>\`, porque menus e diálogos são renderizados no fim do \`<body>\`.

{{density}}

## Um trecho da página

Modo e cor valem em qualquer elemento.

{{attributes}}

{{scopes}}

## Pelo código

O \`ThemeProvider\` aplica a escolha no \`<html>\`, guarda no \`localStorage\` e sincroniza entre abas. Instale com
\`npx shadcn@latest add @mate/theme-provider\`.

{{provider}}

{{hook}}

- \`defaultMode\`: \`'system'\` por padrão.
- \`defaultBase\` e \`defaultBrand\`: \`'neutral'\` por padrão.
- \`storageKey\`: \`'mate-theme'\` por padrão. Com \`null\`, nada é salvo.
- \`bases\` e \`brands\`: os nomes aceitos. Um valor salvo fora da lista volta ao padrão.

Para aplicar o tema salvo antes da primeira pintura, veja \`ThemeScript\` em [Instalação](/docs/installation).

## Qualquer outro token

Redefina depois do import. A lista está em [Cores](/docs/colors).

{{override}}
`,
        en: `
Each choice is a class, an attribute or a CSS variable on \`<html>\`. To start from a ready-made set, see
[Looks](/docs/looks).

{{controls}}

## Mode

Each token holds both values with the CSS \`light-dark()\` function. With no class, Mate follows the system. \`.light\` and
\`.dark\` force a mode on the page or on any element.

{{mode}}

Components do not use the \`dark:\` variant. If you use it in your code, it reacts only to the \`.dark\` class, never to the
system.

## Color

You give one color and Mate works out the rest: buttons and marked states at full strength, the background, edges and
text tinted with it, the dark mode version and readable text on top.

{{custom}}

There are ready-made colors too: \`green\`, \`blue\`, \`plum\`, \`clay\` and \`ochre\`. To name your own:

{{brand}}

## Color on accents only

With \`data-tint="none"\`, the color stays on buttons, marked states and focus. Everything else uses a gray:
\`neutral\`, \`zinc\` (cool) or \`stone\` (warm). That gray also applies when there is no brand.

{{tint}}

To create another gray, set a hue and a chroma. Above 0.02 of chroma it stops looking gray.

{{base}}

Add new names to the provider, which only accepts values it knows:

{{register}}

## Corners

\`--radius\` is the only value. Buttons, fields, cards, switches, sliders and avatars derive from it.

{{radius}}

## Density

\`data-density\` changes the height of controls, list rows and table cells: \`compact\`, \`default\` or
\`comfortable\`. Put it on \`<html>\`, because menus and dialogs render at the end of \`<body>\`.

{{density}}

## Part of a page

Mode and color work on any element.

{{attributes}}

{{scopes}}

## From code

\`ThemeProvider\` applies the choice to \`<html>\`, saves it in \`localStorage\` and keeps tabs in sync. Install it with
\`npx shadcn@latest add @mate/theme-provider\`.

{{provider}}

{{hook}}

- \`defaultMode\`: \`'system'\` by default.
- \`defaultBase\` and \`defaultBrand\`: \`'neutral'\` by default.
- \`storageKey\`: \`'mate-theme'\` by default. With \`null\`, nothing is saved.
- \`bases\` and \`brands\`: the accepted names. A saved value outside the list falls back to the default.

To apply the saved theme before the first paint, see \`ThemeScript\` in [Installation](/docs/installation).

## Any other token

Redefine it after the import. The list is in [Colors](/docs/colors).

{{override}}
`,
        es: `
Cada opción es una clase, un atributo o una variable CSS en \`<html>\`. Para partir de un conjunto listo, mira
[Estilos](/docs/looks).

{{controls}}

## Modo

Cada token guarda los dos valores con la función CSS \`light-dark()\`. Sin clase, Mate sigue al sistema. \`.light\` y
\`.dark\` fuerzan un modo en la página o en cualquier elemento.

{{mode}}

Los componentes no usan la variante \`dark:\`. Si la usas en tu código, reacciona solo a la clase \`.dark\`, nunca al
sistema.

## Color

Tú das un color y Mate calcula el resto: botones y estados marcados con toda su fuerza, el fondo, los bordes y el texto
teñidos con él, la versión del modo oscuro y el texto legible encima.

{{custom}}

También hay colores listos: \`green\`, \`blue\`, \`plum\`, \`clay\` y \`ochre\`. Para dar un nombre al tuyo:

{{brand}}

## Color solo en los acentos

Con \`data-tint="none"\`, el color queda en los botones, los estados marcados y el foco. El resto usa un gris:
\`neutral\`, \`zinc\` (frío) o \`stone\` (cálido). Ese gris también vale cuando no hay marca.

{{tint}}

Para crear otro gris, define matiz y croma. Con más de 0.02 de croma, deja de parecer gris.

{{base}}

Agrega los nombres nuevos al provider, que solo acepta valores conocidos:

{{register}}

## Esquinas

\`--radius\` es el único valor. Botones, campos, tarjetas, interruptores, sliders y avatares derivan de él.

{{radius}}

## Densidad

\`data-density\` cambia la altura de controles, filas de lista y celdas de tabla: \`compact\`, \`default\` o
\`comfortable\`. Ponlo en \`<html>\`, porque los menús y diálogos se renderizan al final del \`<body>\`.

{{density}}

## Una parte de la página

Modo y color funcionan en cualquier elemento.

{{attributes}}

{{scopes}}

## Desde el código

\`ThemeProvider\` aplica la elección en \`<html>\`, la guarda en \`localStorage\` y sincroniza entre pestañas. Instálalo con
\`npx shadcn@latest add @mate/theme-provider\`.

{{provider}}

{{hook}}

- \`defaultMode\`: \`'system'\` por defecto.
- \`defaultBase\` y \`defaultBrand\`: \`'neutral'\` por defecto.
- \`storageKey\`: \`'mate-theme'\` por defecto. Con \`null\`, no se guarda nada.
- \`bases\` y \`brands\`: los nombres aceptados. Un valor guardado fuera de la lista vuelve al predeterminado.

Para aplicar el tema guardado antes del primer pintado, mira \`ThemeScript\` en [Instalación](/docs/installation).

## Cualquier otro token

Redefínelo después del import. La lista está en [Colores](/docs/colors).

{{override}}
`,
      })}
    </Prose>
  );
}
