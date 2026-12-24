import { cn } from '@mate-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../site/code-block';
import { useSite, type Localized } from '../site/site-locale';

interface Token {
  name: string;
  use: Localized;
  swatch: string;
}

interface Group {
  title: Localized;
  note: Localized;
  tokens: Token[];
}

const groups: Group[] = [
  {
    title: { pt: 'Superfícies e texto', en: 'Surfaces and text', es: 'Superficies y texto' },
    note: {
      pt: 'Fundo, texto e bordas. Tingidos pela cor da marca, ou em cinza quando não há uma.',
      en: 'Background, text and edges. Tinted by the brand color, or gray when there is none.',
      es: 'Fondo, texto y bordes. Teñidos por el color de la marca, o en gris cuando no hay una.',
    },
    tokens: [
      {
        name: 'background',
        use: { pt: 'A página', en: 'The page', es: 'La página' },
        swatch: 'bg-background',
      },
      {
        name: 'foreground',
        use: { pt: 'Texto padrão', en: 'Default text', es: 'Texto por defecto' },
        swatch: 'bg-foreground',
      },
      {
        name: 'surface',
        use: { pt: 'Cards e painéis', en: 'Cards and panels', es: 'Tarjetas y paneles' },
        swatch: 'bg-surface',
      },
      {
        name: 'popover',
        use: { pt: 'Menus, popovers e toasts', en: 'Menus, popovers, toasts', es: 'Menús, popovers y toasts' },
        swatch: 'bg-popover',
      },
      {
        name: 'muted',
        use: {
          pt: 'Preenchimentos discretos: trilhas, skeletons',
          en: 'Quiet fills: tracks, skeletons',
          es: 'Rellenos discretos: pistas, skeletons',
        },
        swatch: 'bg-muted',
      },
      {
        name: 'muted-foreground',
        use: { pt: 'Texto secundário', en: 'Secondary text', es: 'Texto secundario' },
        swatch: 'bg-muted-foreground',
      },
      {
        name: 'accent',
        use: {
          pt: 'Hover e linhas de lista destacadas',
          en: 'Hover surfaces and highlighted list rows',
          es: 'Hover y filas de lista resaltadas',
        },
        swatch: 'bg-accent',
      },
      {
        name: 'secondary',
        use: {
          pt: 'Botões secundários e badges neutros',
          en: 'Secondary buttons, neutral badges',
          es: 'Botones secundarios y badges neutros',
        },
        swatch: 'bg-secondary',
      },
      {
        name: 'border',
        use: { pt: 'Divisores e contornos', en: 'Dividers and outlines', es: 'Divisores y contornos' },
        swatch: 'bg-border',
      },
      {
        name: 'input',
        use: { pt: 'Borda dos campos de formulário', en: 'Borders of form controls', es: 'Borde de los campos de formulario' },
        swatch: 'bg-input',
      },
      {
        name: 'overlay',
        use: { pt: 'Fundo atrás de diálogos', en: 'Backdrop behind dialogs', es: 'Fondo detrás de los diálogos' },
        swatch: 'bg-overlay',
      },
    ],
  },
  {
    title: { pt: 'Marca', en: 'Brand', es: 'Marca' },
    note: {
      pt: 'A cor da marca com toda a força. Sem marca, é a cor do texto.',
      en: 'The brand color at full strength. Without a brand, it is the text color.',
      es: 'El color de la marca con toda su fuerza. Sin marca, es el color del texto.',
    },
    tokens: [
      {
        name: 'primary',
        use: {
          pt: 'Ações principais e estados marcados',
          en: 'Main actions, selected states',
          es: 'Acciones principales y estados marcados',
        },
        swatch: 'bg-primary',
      },
      {
        name: 'primary-foreground',
        use: { pt: 'Texto sobre o primário', en: 'Text on primary', es: 'Texto sobre el primario' },
        swatch: 'bg-primary-foreground',
      },
      {
        name: 'brand',
        use: { pt: 'Texto e links na cor da marca', en: 'Text and links in the brand color', es: 'Texto y enlaces en el color de la marca' },
        swatch: 'bg-brand',
      },
      {
        name: 'ring',
        use: { pt: 'Contorno de foco', en: 'Focus outlines', es: 'Contorno de foco' },
        swatch: 'bg-ring',
      },
    ],
  },
  {
    title: { pt: 'Status', en: 'Status', es: 'Estado' },
    note: {
      pt: 'Iguais em qualquer base e destaque. Legíveis como texto sobre o fundo e como preenchimento com o foreground correspondente.',
      en: 'Identical in every base and brand. Readable as text on the background, and as fills with their foreground.',
      es: 'Iguales en cualquier base y marca. Legibles como texto sobre el fondo y como relleno con su foreground.',
    },
    tokens: [
      {
        name: 'success',
        use: { pt: 'Concluído, saudável, ativo', en: 'Done, healthy, active', es: 'Completado, saludable, activo' },
        swatch: 'bg-success',
      },
      {
        name: 'warning',
        use: { pt: 'Pede atenção em breve', en: 'Needs attention soon', es: 'Requiere atención pronto' },
        swatch: 'bg-warning',
      },
      {
        name: 'destructive',
        use: {
          pt: 'Erros e ações perigosas',
          en: 'Errors and dangerous actions',
          es: 'Errores y acciones peligrosas',
        },
        swatch: 'bg-destructive',
      },
      {
        name: 'info',
        use: { pt: 'Informação neutra', en: 'Neutral information', es: 'Información neutra' },
        swatch: 'bg-info',
      },
    ],
  },
];

const usageCode = `
<div className="rounded-xl bg-surface p-5">
  <p className="text-muted-foreground">Clicks this month</p>
  <p className="type-display text-4xl">1,284</p>
  <button className="mt-4 rounded-md bg-primary px-3 py-1.5 text-primary-foreground">Open report</button>
</div>`;

function TokenGroups() {
  const { tx } = useSite();
  return (
    <>
      {groups.map((group) => (
        <section key={tx(group.title)}>
          <h2>{tx(group.title)}</h2>
          <p>{tx(group.note)}</p>
          <ul className="not-prose mt-4 grid list-none gap-x-8 pl-0 sm:grid-cols-2">
            {group.tokens.map((token) => (
              <li key={token.name} className="flex items-center gap-3 border-t border-border py-3">
                <span aria-hidden className={cn('size-9 shrink-0 rounded-md border border-border', token.swatch)} />
                <span className="flex min-w-0 flex-col">
                  <span className="font-mono text-[0.8125rem]">{token.name}</span>
                  <span className="text-sm text-muted-foreground">{tx(token.use)}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

export function Colors() {
  const { tx } = useSite();

  return tx({
    pt: (
      <>
        <p>
          Os tokens de cor ficam em <code>tokens.css</code>, <code>palettes.css</code> e <code>theme.css</code>. Todo
          token é um par <code>light-dark()</code> escrito em OKLCH. Sem classe, o modo segue o sistema operacional;{' '}
          <code>.light</code> e <code>.dark</code> forçam um modo na página ou em qualquer elemento.
        </p>
        <p>
          As amostras abaixo mudam com a cor escolhida em Aparência. Para trocar os valores, veja{' '}
          <Link to="/docs/theming">Temas</Link>.
        </p>

        <TokenGroups />

        <h2>Foregrounds</h2>
        <p>
          Cada superfície e cor de status tem um token <code>-foreground</code> para o texto por cima:{' '}
          <code>primary-foreground</code>, <code>destructive-foreground</code>, <code>success-foreground</code>,{' '}
          <code>warning-foreground</code> e <code>info-foreground</code>. Em <code>surface</code>, <code>popover</code>,{' '}
          <code>accent</code> e <code>secondary</code>, o foreground é o próprio <code>foreground</code>.
        </p>

        <h2>Usando os tokens</h2>
        <p>
          Todo token é uma cor do Tailwind: <code>bg-primary</code>, <code>text-muted-foreground</code>,{' '}
          <code>border-border</code> e assim por diante. Use-os no seu markup como os componentes usam, e as telas
          acompanham o modo, a base e o destaque.
        </p>
        <CodeBlock code={usageCode} />

        <h2>Contraste</h2>
        <ul>
          <li>
            O texto padrão, o texto secundário, as cores de status e o texto sobre a marca passam de 4,5:1 (WCAG AA) em
            todas as bases e nos dois modos. Um teste confere isso a cada mudança.
          </li>
          <li>
            <code>border</code> é para estrutura que se lê. <code>input</code> é para o que se opera, como campos e
            caixas de seleção, e passa de 3:1.
          </li>
          <li>
            Para texto na cor da marca, use <code>text-brand</code>. O <code>text-primary</code> some no fundo quando a
            marca é clara, como amarelo.
          </li>
        </ul>
      </>
    ),
    en: (
      <>
        <p>
          The color tokens live in <code>tokens.css</code>, <code>palettes.css</code> and <code>theme.css</code>. Every
          token is a <code>light-dark()</code> pair written in OKLCH. With no class, the mode follows the operating
          system; <code>.light</code> and <code>.dark</code> force a mode on the page or on any element.
        </p>
        <p>
          The swatches below change with the color picked in Appearance. To change the values, see{' '}
          <Link to="/docs/theming">Theming</Link>.
        </p>

        <TokenGroups />

        <h2>Foregrounds</h2>
        <p>
          Each surface and status color has a <code>-foreground</code> token for the text on top of it:{' '}
          <code>primary-foreground</code>, <code>destructive-foreground</code>, <code>success-foreground</code>,{' '}
          <code>warning-foreground</code> and <code>info-foreground</code>. On <code>surface</code>,{' '}
          <code>popover</code>, <code>accent</code> and <code>secondary</code>, the foreground is{' '}
          <code>foreground</code> itself.
        </p>

        <h2>Using tokens</h2>
        <p>
          Every token is a Tailwind color: <code>bg-primary</code>, <code>text-muted-foreground</code>,{' '}
          <code>border-border</code> and so on. Use them in your own markup the way the components do, and your screens
          follow the mode, base and brand.
        </p>
        <CodeBlock code={usageCode} />

        <h2>Contrast</h2>
        <ul>
          <li>
            Default text, muted text, status colors and text on the brand pass 4.5:1 (WCAG AA) on every base in both
            modes. A test checks this on every change.
          </li>
          <li>
            <code>border</code> is for structure you read. <code>input</code> is for things you operate, such as fields
            and checkboxes, and passes 3:1.
          </li>
          <li>
            For text in the brand color, use <code>text-brand</code>. <code>text-primary</code> fades into the background
            when the brand is pale, like yellow.
          </li>
        </ul>
      </>
    ),
    es: (
      <>
        <p>
          Los tokens de color están en <code>tokens.css</code>, <code>palettes.css</code> y <code>theme.css</code>.
          Cada token es un par <code>light-dark()</code> escrito en OKLCH. Sin clase, el modo sigue al sistema operativo;{' '}
          <code>.light</code> y <code>.dark</code> fuerzan un modo en la página o en cualquier elemento.
        </p>
        <p>
          Las muestras de abajo cambian con el color elegido en Apariencia. Para cambiar los valores, mira{' '}
          <Link to="/docs/theming">Temas</Link>.
        </p>

        <TokenGroups />

        <h2>Foregrounds</h2>
        <p>
          Cada superficie y color de estado tiene un token <code>-foreground</code> para el texto encima:{' '}
          <code>primary-foreground</code>, <code>destructive-foreground</code>, <code>success-foreground</code>,{' '}
          <code>warning-foreground</code> e <code>info-foreground</code>. En <code>surface</code>, <code>popover</code>,{' '}
          <code>accent</code> y <code>secondary</code>, el foreground es el propio <code>foreground</code>.
        </p>

        <h2>Usar los tokens</h2>
        <p>
          Cada token es un color de Tailwind: <code>bg-primary</code>, <code>text-muted-foreground</code>,{' '}
          <code>border-border</code> y así sucesivamente. Úsalos en tu markup como lo hacen los componentes, y tus
          pantallas siguen el modo, la base y la marca.
        </p>
        <CodeBlock code={usageCode} />

        <h2>Contraste</h2>
        <ul>
          <li>
            El texto por defecto, el secundario, los colores de estado y el texto sobre la marca superan 4,5:1 (WCAG AA)
            en todas las bases y en ambos modos. Una prueba lo comprueba en cada cambio.
          </li>
          <li>
            <code>border</code> es para estructura que se lee. <code>input</code> es para lo que se opera, como campos y
            casillas, y supera 3:1.
          </li>
          <li>
            Para texto en el color de la marca, usa <code>text-brand</code>. <code>text-primary</code> se pierde en el fondo
            cuando la marca es clara, como el amarillo.
          </li>
        </ul>
      </>
    ),
  });
}
