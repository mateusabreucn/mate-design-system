import { CodeBlock } from '../site/code-block';
import { ContrastToggle, Row, TextSizeToggle } from '../site/customizer';
import { Prose } from '../site/prose';
import { useSite } from '../site/site-locale';

const contrastCode = `
<html data-contrast="less">     <!-- soft -->
<html data-contrast="standard"> <!-- normal, whatever the system asks -->
<html data-contrast="more">     <!-- high -->`;

const textCode = `
<html style="font-size: 112.5%">`;

function Controls() {
  const { t } = useSite();
  return (
    <div className="not-prose my-6 flex flex-wrap gap-x-10 gap-y-5">
      <Row label={t.customizer.contrast}>
        <ContrastToggle />
      </Row>
      <Row label={t.customizer.textSize}>
        <TextSizeToggle />
      </Row>
    </div>
  );
}

const slots = {
  controls: <Controls />,
  contrast: <CodeBlock code={contrastCode} />,
  text: <CodeBlock code={textCode} />,
};

export function Accessibility() {
  const { tx } = useSite();
  return (
    <Prose slots={slots}>
      {tx({
        pt: `
O Mate resolve o que depende dos componentes e das cores. O que depende do conteúdo ou das preferências de cada pessoa
fica no seu projeto.

{{controls}}

## Já vem no Mate

- **Contraste.** Textos passam de 4,5:1 e bordas de campos passam de 3:1, com qualquer cor de marca.
- **Alto contraste.** Liga sozinho quando o sistema da pessoa pede. O texto secundário sobe para 7:1 e as divisórias
  ficam nítidas.
- **Contraste suave.** Para quem se cansa com preto puro no branco. O texto fica menos intenso e continua acima de 4,5:1.
- **Tamanho do texto.** Todas as medidas de texto usam \`rem\`, então acompanham o tamanho escolhido no navegador.
- **Teclado e leitor de tela.** Foco visível, setas, Esc e nomes anunciados, no idioma escolhido.
- **Daltonismo.** Nenhum estado depende só da cor: há sempre um texto, um ícone ou uma forma. Assim não é preciso um
  modo para cada tipo de daltonismo.
- **Movimento reduzido.** As animações param quando o sistema da pessoa pede.

## Fica no seu projeto

- **Um menu de preferências,** se o seu público precisa. Muitos sites não precisam: o sistema e o navegador já guardam
  essas escolhas. Vale para serviços públicos, educação e saúde.
- **Zoom.** O navegador já faz. O seu papel é não bloquear: nunca use \`user-scalable=no\`, e teste a página em 200%.
- **Tela cheia.** Só onde o conteúdo pede, como vídeo, mapa ou apresentação.
- **O conteúdo.** Texto alternativo nas imagens, títulos em ordem e mensagens de erro que ensinam a corrigir.

## Montar o menu

O contraste é um atributo. Sem ele, vale o que a pessoa pediu no sistema.

{{contrast}}

O tamanho do texto é uma porcentagem no \`<html>\`. Não use pixels, que ignoram a escolha feita no navegador.

{{text}}

Guarde as duas escolhas e aplique antes da primeira pintura, como o \`ThemeScript\` faz com o tema em
[Instalação](/docs/installation).
`,
        en: `
Mate takes care of what depends on components and colors. What depends on the content, or on each person's preferences,
belongs in your project.

{{controls}}

## Included in Mate

- **Contrast.** Text passes 4.5:1 and field edges pass 3:1, on any brand color.
- **High contrast.** It turns on by itself when the person's system asks for it. Secondary text goes up to 7:1 and
  dividers become sharp.
- **Soft contrast.** For people who find pure black on white tiring. Text gets less intense and stays above 4.5:1.
- **Text size.** Every text measure is in \`rem\`, so it follows the size chosen in the browser.
- **Keyboard and screen readers.** Visible focus, arrows, Escape and announced names, in the chosen language.
- **Color blindness.** No state depends on color alone: there is always a text, an icon or a shape. That is why there is
  no need for a mode per type of color blindness.
- **Reduced motion.** Animations stop when the person's system asks for it.

## Belongs in your project

- **A preferences menu,** if your audience needs one. Many sites do not: the system and the browser already keep these
  choices. It is worth it for public services, education and health.
- **Zoom.** The browser does it. Your part is not to block it: never use \`user-scalable=no\`, and test the page at 200%.
- **Full screen.** Only where the content calls for it, such as video, a map or a presentation.
- **The content.** Alternative text on images, headings in order and error messages that explain the fix.

## Building the menu

Contrast is an attribute. Without it, the person's system setting applies.

{{contrast}}

Text size is a percentage on \`<html>\`. Do not use pixels, which ignore the choice made in the browser.

{{text}}

Save both choices and apply them before the first paint, the way \`ThemeScript\` does with the theme in
[Installation](/docs/installation).
`,
        es: `
Mate resuelve lo que depende de los componentes y de los colores. Lo que depende del contenido, o de las preferencias de
cada persona, queda en tu proyecto.

{{controls}}

## Ya viene en Mate

- **Contraste.** Los textos superan 4,5:1 y los bordes de los campos superan 3:1, con cualquier color de marca.
- **Alto contraste.** Se activa solo cuando el sistema de la persona lo pide. El texto secundario sube a 7:1 y las
  divisiones se ven nítidas.
- **Contraste suave.** Para quien se cansa con negro puro sobre blanco. El texto pierde intensidad y sigue por encima de
  4,5:1.
- **Tamaño del texto.** Todas las medidas de texto usan \`rem\`, así que siguen el tamaño elegido en el navegador.
- **Teclado y lector de pantalla.** Foco visible, flechas, Esc y nombres anunciados, en el idioma elegido.
- **Daltonismo.** Ningún estado depende solo del color: siempre hay un texto, un ícono o una forma. Por eso no hace falta
  un modo para cada tipo de daltonismo.
- **Movimiento reducido.** Las animaciones se detienen cuando el sistema de la persona lo pide.

## Queda en tu proyecto

- **Un menú de preferencias,** si tu público lo necesita. Muchos sitios no lo necesitan: el sistema y el navegador ya
  guardan esas elecciones. Vale la pena en servicios públicos, educación y salud.
- **Zoom.** Lo hace el navegador. Tu parte es no bloquearlo: nunca uses \`user-scalable=no\` y prueba la página al 200%.
- **Pantalla completa.** Solo donde el contenido lo pide, como un video, un mapa o una presentación.
- **El contenido.** Texto alternativo en las imágenes, títulos en orden y mensajes de error que enseñan a corregir.

## Armar el menú

El contraste es un atributo. Sin él, vale lo que la persona pidió en el sistema.

{{contrast}}

El tamaño del texto es un porcentaje en \`<html>\`. No uses píxeles, que ignoran la elección hecha en el navegador.

{{text}}

Guarda las dos elecciones y aplícalas antes del primer pintado, como hace \`ThemeScript\` con el tema en
[Instalación](/docs/installation).
`,
      })}
    </Prose>
  );
}
