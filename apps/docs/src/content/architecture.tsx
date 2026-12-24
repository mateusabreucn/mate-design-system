import { CodeBlock } from '../site/code-block';
import { useSite } from '../site/site-locale';

const layoutCode = `
mate-design-system/
  packages/ui/
    registry.json          items the CLI can install, generated
    scripts/               generate-registry.mjs
    skills/                agent skills, text only
    src/
      components/ui/       one file per component
      lib/
        utils.ts           cn
        styles.ts          shared class strings, StyledProps
        date.ts            date masking and parsing
        file.ts            file size and type checks
        locale/            MateProvider, useLocale, types, en-us, pt-br, es
        theme/             ThemeProvider, ThemeScript, theme helpers
      hooks/               use-controlled
      blocks/              whole screens, one file each
      styles/              tokens.css, palettes.css, theme.css, base.css, index.css
      index.ts             everything in one module, for the docs site only
  apps/docs/               this site; its build also serves the registry under /r
    scripts/               generate-ai-docs.mjs: llms.txt and the skills index
  docs/brand/              logo files and how to use them`;

const scriptsCode = `
pnpm dev             # builds the registry JSON, then starts the docs dev server
pnpm build           # registry JSON, then docs build into apps/docs/dist (includes /r/*.json)
pnpm registry:build  # regenerates registry.json and the JSON files
pnpm registry:check  # fails if registry.json is out of date
pnpm typecheck
pnpm test`;

const componentCode = `
'use client';

import { Switch as SwitchPrimitive } from '@base-ui/react/switch';
import { cn } from '@/lib/utils';
import { focusRing } from '@/lib/styles';
import type { StyledProps } from '@/lib/styles';

export function Switch({ className, ...props }: StyledProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'inline-flex h-5.5 w-9.5 items-center rounded-md bg-input p-0.5',
        'data-checked:bg-primary data-disabled:opacity-50',
        focusRing,
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="size-4.5 rounded-sm bg-background data-checked:translate-x-4"
      />
    </SwitchPrimitive.Root>
  );
}`;

const registryItemCode = `
{
  "name": "button",
  "type": "registry:ui",
  "title": "Button",
  "dependencies": ["@base-ui/react@^1", "class-variance-authority@^0.7"],
  "registryDependencies": ["@mate/utils", "@mate/styles", "@mate/spinner"],
  "files": [{ "path": "src/components/ui/button.tsx", "type": "registry:ui" }]
}`;

const layout = <CodeBlock plain code={layoutCode} />;
const scripts = <CodeBlock plain code={scriptsCode} />;
const component = <CodeBlock title="components/ui/switch.tsx" code={componentCode} />;
const registryItem = <CodeBlock title="packages/ui/registry.json" code={registryItemCode} />;

export function Architecture() {
  const { tx } = useSite();

  return tx({
    pt: (
      <>
        <h2>Estrutura do repositório</h2>
        {layout}
        <p>
          O site de documentação gera o registry no próprio build. Publicar a documentação publica também os itens em{' '}
          <code>/r</code>.
        </p>
        {scripts}

        <h2>Os arquivos usam o mesmo layout do projeto</h2>
        <p>
          Os arquivos da biblioteca ficam na mesma estrutura que terão no projeto que os copia e se importam apenas
          por <code>@/</code>, como <code>@/lib/utils</code> e <code>@/components/ui/spinner</code>. Por isso um
          arquivo copiado funciona sem mudanças: a CLI do shadcn reescreve <code>@/</code> para os aliases do projeto.
        </p>
        <p>
          Neste repositório, o <code>paths</code> do tsconfig, o alias do Vite no site e o <code>vitest.config</code>{' '}
          apontam <code>@/</code> para <code>packages/ui/src</code>. Já o <code>src/index.ts</code> reúne tudo em um
          módulo só e existe apenas para o site de documentação.
        </p>

        <h2>Três camadas</h2>
        <ul>
          <li>
            <strong>Tokens.</strong> Variáveis CSS com nomes semânticos. Guardam todas as cores, o raio, as fontes e os
            tempos de animação. Nenhuma outra parte do sistema contém um valor bruto.
          </li>
          <li>
            <strong>Primitivos.</strong> O Base UI fornece comportamento e acessibilidade, sem estilos.
          </li>
          <li>
            <strong>Componentes.</strong> Wrappers finos que juntam os dois com classes do Tailwind.
          </li>
        </ul>
        <p>
          Cada camada muda sem afetar as outras. Uma cor de base ou de destaque nova mexe só nos tokens. Trocar um primitivo mexe em um
          arquivo de componente e mantém as props públicas.
        </p>

        <h2>Convenções</h2>
        <ul>
          <li>Um arquivo por componente, em <code>components/ui</code>. <code>'use client'</code> só onde precisa.</li>
          <li>
            Primitivo do Base UI com classes do Tailwind. Só tokens semânticos, nunca cores brutas.
          </li>
          <li>
            Cada parte define <code>data-slot</code>, para que um componente pai possa estilizá-la sem conhecer as
            classes.
          </li>
          <li>
            Todas as partes aceitam <code>className</code>, mesclado com <code>cn</code> de <code>@/lib/utils</code>{' '}
            para que as suas classes vençam as padrão.
          </li>
          <li>
            Variantes são declaradas com <code>cva</code> e exportadas, então um link pode ter a aparência de um botão
            sem ser um.
          </li>
          <li>
            Classes compartilhadas por vários componentes, como a borda e o foco dos campos, ficam em{' '}
            <code>@/lib/styles</code> e são importadas por nome. <code>StyledProps</code> vem do mesmo arquivo.
          </li>
          <li>
            Textos próprios do componente passam por <code>useLocale()</code>, de <code>@/lib/locale/provider</code>.
          </li>
          <li>
            Todo import entre arquivos da biblioteca usa <code>@/</code>.
          </li>
          <li>
            Animação só com CSS. Os popups animam a partir dos atributos <code>data-starting-style</code> e{' '}
            <code>data-ending-style</code> do Base UI, e tudo respeita o movimento reduzido.
          </li>
        </ul>
        {component}

        <h2>Adicionando um componente</h2>
        <ol>
          <li>
            Crie o arquivo em <code>packages/ui/src/components/ui</code>, seguindo o formato acima e importando apenas
            por <code>@/</code>.
          </li>
          <li>
            Exporte em <code>packages/ui/src/index.ts</code> e rode <code>pnpm registry:build</code>. O script escreve o item
            do registry, com os pacotes npm e os itens <code>@mate/</code> que o arquivo importa.
          </li>
          <li>
            Escreva um demo em <code>apps/docs/src/demos</code>.
          </li>
          <li>
            Adicione uma entrada em <code>apps/docs/src/site/registry.ts</code>, com o texto em pt, en e es. A página
            aparece sozinha.
          </li>
        </ol>
        {registryItem}

        <h2>Segurança</h2>
        <p>
          Uma biblioteca de componentes tem pouca superfície de ataque, mas fica na frente de formulários de login e de
          cofres de senha. Estas são as escolhas feitas com isso em mente.
        </p>
        <ul>
          <li>
            <strong>Configurações salvas não são confiáveis.</strong> Os valores de tema lidos do localStorage são
            conferidos contra listas permitidas antes do uso. Qualquer coisa inesperada volta ao padrão.
          </li>
          <li>
            <strong>O script inline do tema é escapado.</strong> As opções são serializadas em JSON com{' '}
            <code>&lt;</code> codificado, e o script aceita um nonce de CSP.
          </li>
          <li>
            <strong>Sem injeção de HTML.</strong> Os componentes renderizam texto como texto. Nenhum recebe uma string
            de HTML.
          </li>
          <li>
            <strong>Senhas ficam locais.</strong> O PasswordInput desliga correção ortográfica, autocorreção e
            capitalização automática, para o valor não ir a um serviço de ortografia. Ele não tenta estimar a força da
            senha.
          </li>
          <li>
            <strong>Segredos saem da área de transferência.</strong> O CopyButton pode ler o valor só no momento do
            clique e limpar a área de transferência depois de um tempo.
          </li>
          <li>
            <strong>Links externos são isolados.</strong> Ao abrir um link em nova aba, adicione{' '}
            <code>rel="noreferrer noopener"</code>, como este site faz.
          </li>
          <li>
            <strong>Poucas dependências, com versões travadas.</strong> Seis pacotes em runtime e um lockfile. No{' '}
            <code>pnpm-workspace.yaml</code>, <code>minimumReleaseAge</code> exige 3 dias de publicação antes de
            instalar uma versão, e só o esbuild pode rodar scripts de instalação. Rode <code>pnpm audit</code> antes de
            um release.
          </li>
        </ul>
        <p>
          O que a biblioteca não faz por você: validar entrada no servidor, aplicar hash em senhas ou definir os seus
          headers de segurança. Isso continua com o app.
        </p>
      </>
    ),
    en: (
      <>
        <h2>Layout of the repository</h2>
        {layout}
        <p>
          The docs site builds the registry as part of its own build. Deploying the docs also deploys the items under{' '}
          <code>/r</code>.
        </p>
        {scripts}

        <h2>Files use the same layout as the project</h2>
        <p>
          Library files live in the same layout they get in a project, and import each other only through{' '}
          <code>@/</code>, such as <code>@/lib/utils</code> and <code>@/components/ui/spinner</code>. A copied file
          therefore works unchanged: the shadcn CLI rewrites <code>@/</code> to the project's aliases.
        </p>
        <p>
          In this repository, the tsconfig <code>paths</code>, the Vite alias in the docs site and{' '}
          <code>vitest.config</code> map <code>@/</code> to <code>packages/ui/src</code>. <code>src/index.ts</code>{' '}
          gathers everything in one module and exists only for the docs site.
        </p>

        <h2>Three layers</h2>
        <ul>
          <li>
            <strong>Tokens.</strong> CSS variables with semantic names. They hold every color, the radius, the fonts
            and the motion timings. Nothing else in the system contains a raw value.
          </li>
          <li>
            <strong>Primitives.</strong> Base UI provides behavior and accessibility with no styles.
          </li>
          <li>
            <strong>Components.</strong> Thin wrappers that join the two with Tailwind classes.
          </li>
        </ul>
        <p>
          Each layer can change without the others. A new base or brand color touches only tokens. Swapping a primitive touches
          one component file and leaves its public props alone.
        </p>

        <h2>Conventions</h2>
        <ul>
          <li>
            One file per component, in <code>components/ui</code>. <code>'use client'</code> only where needed.
          </li>
          <li>A Base UI primitive with Tailwind classes. Semantic tokens only, never raw colors.</li>
          <li>
            Every part sets <code>data-slot</code>, so a parent can style it without knowing its classes.
          </li>
          <li>
            Every part accepts <code>className</code>, merged with <code>cn</code> from <code>@/lib/utils</code> so
            your classes win over the defaults.
          </li>
          <li>
            Variants are declared with <code>cva</code> and exported, so a link can look like a button without being
            one.
          </li>
          <li>
            Classes shared by several components, such as the field border and focus treatment, live in{' '}
            <code>@/lib/styles</code> and are imported by name. <code>StyledProps</code> comes from the same file.
          </li>
          <li>
            Strings a component renders on its own go through <code>useLocale()</code> from{' '}
            <code>@/lib/locale/provider</code>.
          </li>
          <li>
            Every import between library files uses <code>@/</code>.
          </li>
          <li>
            Motion is CSS only. Popups animate from Base UI's <code>data-starting-style</code> and{' '}
            <code>data-ending-style</code> attributes, and everything respects reduced motion.
          </li>
        </ul>
        {component}

        <h2>Adding a component</h2>
        <ol>
          <li>
            Create the file in <code>packages/ui/src/components/ui</code>, following the shape above and importing only
            through <code>@/</code>.
          </li>
          <li>
            Export it in <code>packages/ui/src/index.ts</code> and run <code>pnpm registry:build</code>. The script writes the
            registry item, with the npm packages and <code>@mate/</code> items the file imports.
          </li>
          <li>
            Write a demo in <code>apps/docs/src/demos</code>.
          </li>
          <li>
            Add an entry to <code>apps/docs/src/site/registry.ts</code> with the text in pt, en and es. The page
            appears on its own.
          </li>
        </ol>
        {registryItem}

        <h2>Security</h2>
        <p>
          A component library has a small attack surface, but it sits in front of login forms and password vaults.
          These are the choices made with that in mind.
        </p>
        <ul>
          <li>
            <strong>Stored settings are untrusted.</strong> Theme values read from localStorage are checked against an
            allowlist before use. Anything unexpected falls back to the default.
          </li>
          <li>
            <strong>The inline theme script is escaped.</strong> Options are serialized as JSON with{' '}
            <code>&lt;</code> encoded, and the script accepts a CSP nonce.
          </li>
          <li>
            <strong>No HTML injection.</strong> Components render text as text. None of them takes an HTML string.
          </li>
          <li>
            <strong>Passwords stay local.</strong> PasswordInput turns off spellcheck, autocorrect and autocapitalize,
            so the value is not sent to a spelling service. It does not guess strength.
          </li>
          <li>
            <strong>Secrets leave the clipboard.</strong> CopyButton can read its value at click time and clear the
            clipboard after a delay.
          </li>
          <li>
            <strong>External links are isolated.</strong> When you open a link in a new tab, add{' '}
            <code>rel="noreferrer noopener"</code>, as this site does.
          </li>
          <li>
            <strong>Few dependencies, pinned versions.</strong> Six runtime packages and a lockfile. In{' '}
            <code>pnpm-workspace.yaml</code>, <code>minimumReleaseAge</code> requires a version to be public for 3
            days before it installs, and only esbuild may run install scripts. Run <code>pnpm audit</code> before a
            release.
          </li>
        </ul>
        <p>
          What the library cannot do for you: validate input on the server, hash passwords, or set your security
          headers. Those stay with the app.
        </p>
      </>
    ),
    es: (
      <>
        <h2>Estructura del repositorio</h2>
        {layout}
        <p>
          El sitio de documentación genera el registry en su propio build. Publicar la documentación también publica
          los ítems en <code>/r</code>.
        </p>
        {scripts}

        <h2>Los archivos usan el mismo layout que el proyecto</h2>
        <p>
          Los archivos de la biblioteca están en la misma estructura que tendrán en el proyecto que los copia y se
          importan entre sí solo mediante <code>@/</code>, como <code>@/lib/utils</code> y{' '}
          <code>@/components/ui/spinner</code>. Por eso un archivo copiado funciona sin cambios: la CLI de shadcn
          reescribe <code>@/</code> a los alias del proyecto.
        </p>
        <p>
          En este repositorio, los <code>paths</code> de tsconfig, el alias de Vite en el sitio y{' '}
          <code>vitest.config</code> apuntan <code>@/</code> a <code>packages/ui/src</code>.{' '}
          <code>src/index.ts</code> reúne todo en un solo módulo y existe únicamente para el sitio de documentación.
        </p>

        <h2>Tres capas</h2>
        <ul>
          <li>
            <strong>Tokens.</strong> Variables CSS con nombres semánticos. Guardan todos los colores, el radio, las
            fuentes y los tiempos de animación. Ninguna otra parte del sistema contiene un valor en bruto.
          </li>
          <li>
            <strong>Primitivos.</strong> Base UI aporta comportamiento y accesibilidad, sin estilos.
          </li>
          <li>
            <strong>Componentes.</strong> Wrappers delgados que unen ambos con clases de Tailwind.
          </li>
        </ul>
        <p>
          Cada capa puede cambiar sin afectar a las otras. Un color base o de acento nuevo toca solo los tokens. Cambiar un primitivo
          toca un archivo de componente y deja intactas sus props públicas.
        </p>

        <h2>Convenciones</h2>
        <ul>
          <li>
            Un archivo por componente, en <code>components/ui</code>. <code>'use client'</code> solo donde hace falta.
          </li>
          <li>Un primitivo de Base UI con clases de Tailwind. Solo tokens semánticos, nunca colores en bruto.</li>
          <li>
            Cada parte define <code>data-slot</code>, para que un componente padre pueda darle estilo sin conocer sus
            clases.
          </li>
          <li>
            Todas las partes aceptan <code>className</code>, combinado con <code>cn</code> de{' '}
            <code>@/lib/utils</code> para que tus clases se impongan a las predeterminadas.
          </li>
          <li>
            Las variantes se declaran con <code>cva</code> y se exportan, de modo que un enlace puede verse como un
            botón sin serlo.
          </li>
          <li>
            Las clases compartidas por varios componentes, como el borde y el foco de los campos, están en{' '}
            <code>@/lib/styles</code> y se importan por nombre. <code>StyledProps</code> viene del mismo archivo.
          </li>
          <li>
            Los textos que un componente muestra por sí mismo pasan por <code>useLocale()</code>, de{' '}
            <code>@/lib/locale/provider</code>.
          </li>
          <li>
            Todo import entre archivos de la biblioteca usa <code>@/</code>.
          </li>
          <li>
            La animación es solo CSS. Los popups animan a partir de los atributos <code>data-starting-style</code> y{' '}
            <code>data-ending-style</code> de Base UI, y todo respeta el movimiento reducido.
          </li>
        </ul>
        {component}

        <h2>Agregar un componente</h2>
        <ol>
          <li>
            Crea el archivo en <code>packages/ui/src/components/ui</code>, siguiendo la forma de arriba e importando
            solo mediante <code>@/</code>.
          </li>
          <li>
            Expórtalo en <code>packages/ui/src/index.ts</code> y ejecuta <code>pnpm registry:build</code>. El script escribe el
            ítem del registry, con los paquetes npm y los ítems <code>@mate/</code> que importa el archivo.
          </li>
          <li>
            Escribe un demo en <code>apps/docs/src/demos</code>.
          </li>
          <li>
            Agrega una entrada en <code>apps/docs/src/site/registry.ts</code> con el texto en pt, en y es. La página
            aparece sola.
          </li>
        </ol>
        {registryItem}

        <h2>Seguridad</h2>
        <p>
          Una biblioteca de componentes tiene poca superficie de ataque, pero está delante de formularios de inicio de
          sesión y de gestores de contraseñas. Estas son las decisiones tomadas con eso en mente.
        </p>
        <ul>
          <li>
            <strong>Los ajustes guardados no son de confianza.</strong> Los valores de tema leídos de localStorage se
            comparan con listas permitidas antes de usarse. Cualquier cosa inesperada vuelve al valor por defecto.
          </li>
          <li>
            <strong>El script inline del tema está escapado.</strong> Las opciones se serializan como JSON con{' '}
            <code>&lt;</code> codificado, y el script acepta un nonce de CSP.
          </li>
          <li>
            <strong>Sin inyección de HTML.</strong> Los componentes muestran texto como texto. Ninguno recibe una cadena
            de HTML.
          </li>
          <li>
            <strong>Las contraseñas se quedan en local.</strong> PasswordInput desactiva el corrector ortográfico, la
            autocorrección y la mayúscula automática, para que el valor no llegue a un servicio de ortografía. No
            intenta estimar la fortaleza.
          </li>
          <li>
            <strong>Los secretos salen del portapapeles.</strong> CopyButton puede leer su valor en el momento del clic
            y limpiar el portapapeles después de un tiempo.
          </li>
          <li>
            <strong>Los enlaces externos están aislados.</strong> Al abrir un enlace en una pestaña nueva, agrega{' '}
            <code>rel="noreferrer noopener"</code>, como hace este sitio.
          </li>
          <li>
            <strong>Pocas dependencias, con versiones fijas.</strong> Seis paquetes en runtime y un lockfile. En{' '}
            <code>pnpm-workspace.yaml</code>, <code>minimumReleaseAge</code> exige que una versión lleve 3 días
            publicada antes de instalarla, y solo esbuild puede ejecutar scripts de instalación. Ejecuta{' '}
            <code>pnpm audit</code> antes de un release.
          </li>
        </ul>
        <p>
          Lo que la biblioteca no puede hacer por ti: validar la entrada en el servidor, aplicar hash a las
          contraseñas o definir tus headers de seguridad. Eso sigue en manos de la app.
        </p>
      </>
    ),
  });
}
