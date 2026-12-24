import { Alert, AlertDescription, AlertTitle } from '@mate-ui/react';
import { InfoIcon } from '@phosphor-icons/react';
import { Link } from 'react-router';
import { CodeBlock } from '../site/code-block';
import { useSite } from '../site/site-locale';
import { SITE_URL } from '../site/site-url';

const initCode = `npx shadcn@latest init ${SITE_URL}/r/theme.json`;

const registryCode = `npx shadcn@latest registry add "@mate=${SITE_URL}/r/{name}.json"`;

const addCode = `npx shadcn@latest add @mate/button @mate/locale-pt-br`;

const stylesheetCode = `
@import 'tailwindcss';
@import './styles/mate/index.css';

/* Portaled popups always sit above the app. */
#root {
  isolation: isolate;
}`;

const providerCode = `
import { Button } from '@/components/ui/button';
import { MateProvider } from '@/lib/locale/provider';
import { ptBR } from '@/lib/locale/pt-br';

export function App() {
  return (
    <MateProvider locale={ptBR}>
      <Button>Criar link</Button>
    </MateProvider>
  );
}`;

const fontPackagesCode = `pnpm add @fontsource-variable/mona-sans @fontsource-variable/geist-mono`;

const fontImportsCode = `
import '@fontsource-variable/mona-sans/wdth.css';
import '@fontsource-variable/geist-mono';
import './app.css';`;

const diffCode = `
npx shadcn@latest add @mate/button --diff src/components/ui/button.tsx
npx shadcn@latest add @mate/button --overwrite`;

const nextCode = `
import { ThemeScript } from '@/lib/theme/provider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <ThemeScript defaultBrand="blue" />
      </head>
      <body>{children}</body>
    </html>
  );
}`;

const viteCode = `
import { getThemeScript } from './src/lib/theme/theme.ts';

const themeScript = () => ({
  name: 'mate-theme-script',
  transformIndexHtml: () => [
    { tag: 'script', children: getThemeScript({ defaultBrand: 'blue' }), injectTo: 'head-prepend' },
  ],
});`;

const steps = {
  init: <CodeBlock plain code={initCode} />,
  registry: <CodeBlock plain code={registryCode} />,
  add: <CodeBlock plain code={addCode} />,
  stylesheet: <CodeBlock title="app.css" code={stylesheetCode} />,
  provider: <CodeBlock title="app.tsx" code={providerCode} />,
  fonts: (
    <>
      <CodeBlock plain code={fontPackagesCode} />
      <CodeBlock title="main.tsx" code={fontImportsCode} />
    </>
  ),
  diff: <CodeBlock plain code={diffCode} />,
  next: <CodeBlock title="app/layout.tsx" code={nextCode} />,
  vite: <CodeBlock title="vite.config.ts" code={viteCode} />,
};

const nonceCode = <code>&lt;ThemeScript nonce=&#123;nonce&#125; /&gt;</code>;

export function Installation() {
  const { tx } = useSite();

  return tx({
    pt: (
      <>
        <p>
          O projeto precisa de React 19, Tailwind CSS 4 e um alias de importação <code>@/*</code>. Os passos são os
          mesmos no Vite, no Next.js ou em qualquer setup que já rode Tailwind.
        </p>

        <h2>1. Inicialize com o tema do Mate</h2>
        <p>
          O <code>init</code> cria o <code>components.json</code>, copia os tokens CSS para <code>styles/mate/</code>{' '}
          (<code>index.css</code>, <code>tokens.css</code>, <code>palettes.css</code>, <code>theme.css</code> e{' '}
          <code>base.css</code>) e o helper <code>cn</code> para <code>lib/utils.ts</code>.
        </p>
        {steps.init}

        <h2>2. Registre o registry</h2>
        <p>
          Isso adiciona o namespace <code>@mate</code> ao <code>components.json</code>, para que a CLI saiba de onde
          baixar os itens.
        </p>
        {steps.registry}

        <h2>3. Adicione componentes</h2>
        <p>
          Cada <code>add</code> copia o arquivo para <code>components/ui</code>, instala os pacotes npm que ele usa e
          traz os itens do Mate de que ele depende. O Button, por exemplo, traz junto o Spinner e{' '}
          <code>lib/styles.ts</code>.
        </p>
        {steps.add}
        <p>
          Todos os componentes estão no registry, com o nome que aparece no topo de cada página. As telas de{' '}
          <Link to="/docs/blocks">Blocos</Link> usam o prefixo <code>block-</code>, como{' '}
          <code>@mate/block-dashboard</code>, e trazem os componentes de que precisam.
        </p>

        <h2>4. Importe o CSS</h2>
        <p>
          Este passo é manual: importe os tokens uma vez, depois do Tailwind. Como os componentes ficam dentro do
          projeto, o Tailwind já encontra as classes deles sem configuração extra.
        </p>
        {steps.stylesheet}

        <h2>5. Defina o idioma</h2>
        <p>
          Sem provider, os componentes usam inglês. Para outro idioma, instale o locale (<code>@mate/locale-pt-br</code>{' '}
          ou <code>@mate/locale-es</code>) e envolva o app com <code>MateProvider</code>.
        </p>
        {steps.provider}

        <h2>6. Carregue as fontes</h2>
        <p>
          O padrão é Mona Sans na interface e Geist Mono no código, as duas no Fontsource. Importe o arquivo{' '}
          <code>wdth.css</code>: é ele que traz o eixo de largura usado nos títulos.
        </p>
        {steps.fonts}
        <p>
          As fontes são opcionais. Sem elas, tudo continua funcionando com as do sistema. Para usar as suas, veja{' '}
          <Link to="/docs/typography">Tipografia</Link>.
        </p>

        <h2>Atualizando um componente</h2>
        <p>
          O arquivo copiado é do projeto, e a CLI não mexe nele sozinha. Para ver o que mudou no Mate, use{' '}
          <code>--diff</code> e decida o que trazer. Se você não alterou o arquivo, <code>--overwrite</code> substitui
          pela versão atual.
        </p>
        {steps.diff}

        <h2>Tema sem piscar no carregamento</h2>
        <p>
          Instale o <code>@mate/theme-provider</code>. O tema salvo precisa ser aplicado antes da
          primeira pintura. O script define a classe <code>light</code> ou <code>dark</code> e os atributos{' '}
          <code>data-base</code> e <code>data-brand</code> no <code>&lt;html&gt;</code>. No Next.js, renderize{' '}
          <code>ThemeScript</code> no head e adicione <code>suppressHydrationWarning</code> ao{' '}
          <code>&lt;html&gt;</code>. Num app Vite, injete o mesmo script no build com <code>getThemeScript</code>.
        </p>
        {steps.next}
        {steps.vite}
        <p>
          Os dois aceitam <code>storageKey</code>, <code>defaultMode</code>, <code>defaultBase</code>,{' '}
          <code>defaultBrand</code>, <code>bases</code> e <code>brands</code>. Passe as mesmas opções que você usa no{' '}
          <code>ThemeProvider</code>.
        </p>

        <Alert variant="info" className="not-prose mt-8">
          <InfoIcon />
          <AlertTitle>Usa Content Security Policy?</AlertTitle>
          <AlertDescription>
            O script do tema é inline. Passe o seu nonce com {nonceCode} ou libere o hash dele.
          </AlertDescription>
        </Alert>
      </>
    ),
    en: (
      <>
        <p>
          The project needs React 19, Tailwind CSS 4 and an <code>@/*</code> import alias. The steps are the same for
          Vite, Next.js and any other setup that already runs Tailwind.
        </p>

        <h2>1. Initialize with the Mate theme</h2>
        <p>
          <code>init</code> creates <code>components.json</code>, copies the CSS tokens to <code>styles/mate/</code>{' '}
          (<code>index.css</code>, <code>tokens.css</code>, <code>palettes.css</code>, <code>theme.css</code> and{' '}
          <code>base.css</code>) and the <code>cn</code> helper to <code>lib/utils.ts</code>.
        </p>
        {steps.init}

        <h2>2. Register the registry</h2>
        <p>
          This adds the <code>@mate</code> namespace to <code>components.json</code>, so the CLI knows where to fetch
          items from.
        </p>
        {steps.registry}

        <h2>3. Add components</h2>
        <p>
          Each <code>add</code> copies the file into <code>components/ui</code>, installs the npm packages it uses and
          brings in the Mate items it depends on. Button, for example, also brings Spinner and{' '}
          <code>lib/styles.ts</code>.
        </p>
        {steps.add}
        <p>
          Every component is in the registry, under the name shown at the top of its page. The screens in{' '}
          <Link to="/docs/blocks">Blocks</Link> use the <code>block-</code> prefix, as in{' '}
          <code>@mate/block-dashboard</code>, and bring the components they need.
        </p>

        <h2>4. Import the stylesheet</h2>
        <p>
          This step is manual: import the tokens once, after Tailwind. Since the components live inside the project,
          Tailwind finds their classes with no extra configuration.
        </p>
        {steps.stylesheet}

        <h2>5. Set the language</h2>
        <p>
          Without a provider, components render in English. For another language, install its locale (
          <code>@mate/locale-pt-br</code> or <code>@mate/locale-es</code>) and wrap the app in{' '}
          <code>MateProvider</code>.
        </p>
        {steps.provider}

        <h2>6. Load the fonts</h2>
        <p>
          The defaults are Mona Sans for the interface and Geist Mono for code, both on Fontsource. Import{' '}
          <code>wdth.css</code>: it carries the width axis that titles use.
        </p>
        {steps.fonts}
        <p>
          Fonts are optional. Without them, everything still works with the system ones. To use your own, see{' '}
          <Link to="/docs/typography">Typography</Link>.
        </p>

        <h2>Updating a component</h2>
        <p>
          The copied file belongs to the project, and the CLI does not touch it on its own. To see what changed in
          Mate, use <code>--diff</code> and decide what to take. If you have not edited the file,{' '}
          <code>--overwrite</code> replaces it with the current version.
        </p>
        {steps.diff}

        <h2>No theme flash on load</h2>
        <p>
          Install <code>@mate/theme-provider</code>. A stored theme should apply before the
          first paint. The script sets the <code>light</code> or <code>dark</code> class and the{' '}
          <code>data-base</code> and <code>data-brand</code> attributes on <code>&lt;html&gt;</code>. In Next.js,
          render <code>ThemeScript</code> in the head and add <code>suppressHydrationWarning</code> to{' '}
          <code>&lt;html&gt;</code>. In a Vite app, inject the same script at build time with{' '}
          <code>getThemeScript</code>.
        </p>
        {steps.next}
        {steps.vite}
        <p>
          Both accept <code>storageKey</code>, <code>defaultMode</code>, <code>defaultBase</code>,{' '}
          <code>defaultBrand</code>, <code>bases</code> and <code>brands</code>. Pass the same options you give{' '}
          <code>ThemeProvider</code>.
        </p>

        <Alert variant="info" className="not-prose mt-8">
          <InfoIcon />
          <AlertTitle>Using a Content Security Policy?</AlertTitle>
          <AlertDescription>
            The theme script is inline. Pass your nonce with {nonceCode}, or allow its hash.
          </AlertDescription>
        </Alert>
      </>
    ),
    es: (
      <>
        <p>
          El proyecto necesita React 19, Tailwind CSS 4 y un alias de importación <code>@/*</code>. Los pasos son los
          mismos en Vite, Next.js o cualquier configuración que ya use Tailwind.
        </p>

        <h2>1. Inicializa con el tema de Mate</h2>
        <p>
          <code>init</code> crea <code>components.json</code>, copia los tokens CSS en <code>styles/mate/</code> (
          <code>index.css</code>, <code>tokens.css</code>, <code>palettes.css</code>, <code>theme.css</code> y{' '}
          <code>base.css</code>) y el helper <code>cn</code> en <code>lib/utils.ts</code>.
        </p>
        {steps.init}

        <h2>2. Registra el registry</h2>
        <p>
          Esto agrega el namespace <code>@mate</code> a <code>components.json</code>, para que la CLI sepa de dónde
          descargar los ítems.
        </p>
        {steps.registry}

        <h2>3. Agrega componentes</h2>
        <p>
          Cada <code>add</code> copia el archivo en <code>components/ui</code>, instala los paquetes npm que usa y trae
          los ítems de Mate de los que depende. Button, por ejemplo, también trae Spinner y <code>lib/styles.ts</code>.
        </p>
        {steps.add}
        <p>
          Todos los componentes están en el registry, con el nombre que aparece arriba de cada página. Las pantallas de{' '}
          <Link to="/docs/blocks">Bloques</Link> usan el prefijo <code>block-</code>, como{' '}
          <code>@mate/block-dashboard</code>, y traen los componentes que necesitan.
        </p>

        <h2>4. Importa el CSS</h2>
        <p>
          Este paso es manual: importa los tokens una vez, después de Tailwind. Como los componentes están dentro del
          proyecto, Tailwind encuentra sus clases sin configuración adicional.
        </p>
        {steps.stylesheet}

        <h2>5. Define el idioma</h2>
        <p>
          Sin provider, los componentes se muestran en inglés. Para otro idioma, instala su locale (
          <code>@mate/locale-es</code> o <code>@mate/locale-pt-br</code>) y envuelve la app con{' '}
          <code>MateProvider</code>.
        </p>
        {steps.provider}

        <h2>6. Carga las fuentes</h2>
        <p>
          Por defecto se usan Mona Sans en la interfaz y Geist Mono en el código, ambas en Fontsource. Importa{' '}
          <code>wdth.css</code>: trae el eje de ancho que usan los títulos.
        </p>
        {steps.fonts}
        <p>
          Las fuentes son opcionales. Sin ellas, todo sigue funcionando con las del sistema. Para usar las tuyas, mira{' '}
          <Link to="/docs/typography">Tipografía</Link>.
        </p>

        <h2>Actualizar un componente</h2>
        <p>
          El archivo copiado es del proyecto y la CLI no lo modifica por su cuenta. Para ver qué cambió en Mate, usa{' '}
          <code>--diff</code> y decide qué incorporar. Si no editaste el archivo, <code>--overwrite</code> lo reemplaza
          por la versión actual.
        </p>
        {steps.diff}

        <h2>Tema sin parpadeo al cargar</h2>
        <p>
          Instala <code>@mate/theme-provider</code>. El tema guardado debe aplicarse antes del
          primer pintado. El script pone la clase <code>light</code> o <code>dark</code> y los atributos{' '}
          <code>data-base</code> y <code>data-brand</code> en <code>&lt;html&gt;</code>. En Next.js, renderiza{' '}
          <code>ThemeScript</code> en el head y agrega <code>suppressHydrationWarning</code> a{' '}
          <code>&lt;html&gt;</code>. En una app con Vite, inyecta el mismo script en el build con{' '}
          <code>getThemeScript</code>.
        </p>
        {steps.next}
        {steps.vite}
        <p>
          Ambos aceptan <code>storageKey</code>, <code>defaultMode</code>, <code>defaultBase</code>,{' '}
          <code>defaultBrand</code>, <code>bases</code> y <code>brands</code>. Pasa las mismas opciones que le das a{' '}
          <code>ThemeProvider</code>.
        </p>

        <Alert variant="info" className="not-prose mt-8">
          <InfoIcon />
          <AlertTitle>¿Usas Content Security Policy?</AlertTitle>
          <AlertDescription>
            El script del tema es inline. Pasa tu nonce con {nonceCode} o permite su hash.
          </AlertDescription>
        </Alert>
      </>
    ),
  });
}
