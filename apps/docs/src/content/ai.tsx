import { CodeBlock } from '../site/code-block';
import { Prose } from '../site/prose';
import { useSite } from '../site/site-locale';
import { SITE_URL } from '../site/site-url';

const allCode = `npx skills add ${SITE_URL}`;
const claudeCode = `npx skills add ${SITE_URL} -s '*' -a claude-code -a universal -y`;
const removeCode = `npx skills remove mate-setup mate-components mate-theming mate-review`;

const slots = {
  all: <CodeBlock plain code={allCode} />,
  claude: <CodeBlock plain code={claudeCode} />,
  remove: <CodeBlock plain code={removeCode} />,
};

export function AiGuide() {
  const { tx } = useSite();
  return (
    <Prose slots={slots}>
      {tx({
        pt: `
O Mate tem quatro skills para assistentes de código. Uma skill é um arquivo de texto que o assistente lê quando a
tarefa pede, para usar os componentes certos sem inventar props.

## Instalar

Um comando, com a CLI do [skills.sh](https://skills.sh). Ela pergunta em quais assistentes instalar e se é só neste
projeto ou na sua máquina inteira:

{{all}}

Para ir direto, sem perguntas, com o Claude Code e os assistentes que leem \`.agents/skills/\` (Codex, Cursor,
Gemini CLI, OpenCode e outros):

{{claude}}

Os arquivos ficam em \`.agents/skills/\`, e o Claude Code recebe um symlink em \`.claude/skills/\`. É uma cópia só:
atualizar ou editar vale para todos.

## O que cada uma faz

- **mate-setup:** instala o tema e o registry, e resolve componente sem estilo.
- **mate-components:** escolhe o componente e segue as convenções. Vem com a lista completa.
- **mate-theming:** muda cor, contraste, cantos, densidade e fonte.
- **mate-review:** confere consistência, acessibilidade e segurança de uma tela.

## Sem instalar

Aponte o assistente para [llms-full.txt](/llms-full.txt), com todos os componentes, props e exemplos, ou para
[llms.txt](/llms.txt), o índice.

## Segurança

As skills são só texto. Não têm scripts, não pedem permissões, não executam nada sozinhas e não mandam o assistente
buscar instruções na internet. Um teste do Mate confere isso a cada mudança. Mesmo assim, trate skill como código:
leia os arquivos antes de usar, instale só de um endereço em que você confia e revise o que mudou ao atualizar.
Para remover:

{{remove}}
`,
        en: `
Mate ships four skills for coding assistants. A skill is a text file the assistant reads when the task calls for it, so
it uses the right components without inventing props.

## Install

One command, with the [skills.sh](https://skills.sh) CLI. It asks which assistants to install into and whether this is
for the project or your whole machine:

{{all}}

To skip the questions, with Claude Code and the assistants that read \`.agents/skills/\` (Codex, Cursor, Gemini CLI,
OpenCode and others):

{{claude}}

The files live in \`.agents/skills/\`, and Claude Code gets a symlink in \`.claude/skills/\`. There is one copy:
updating or editing it applies to all of them.

## What each one does

- **mate-setup:** installs the theme and registry, and fixes unstyled components.
- **mate-components:** picks the component and follows the conventions. Includes the full list.
- **mate-theming:** changes color, contrast, corners, density and typeface.
- **mate-review:** checks a screen for consistency, accessibility and safety.

## Without installing

Point the assistant at [llms-full.txt](/llms-full.txt), with every component, prop and example, or at
[llms.txt](/llms.txt), the index.

## Safety

The skills are text only. They have no scripts, ask for no permissions, run nothing on their own and never tell the
assistant to fetch instructions from the internet. A Mate test checks this on every change. Still, treat a skill like
code: read the files before using them, install only from an address you trust and review what changed when you update.
To remove them:

{{remove}}
`,
        es: `
Mate trae cuatro skills para asistentes de código. Una skill es un archivo de texto que el asistente lee cuando la
tarea lo pide, para usar los componentes correctos sin inventar props.

## Instalar

Un comando, con la CLI de [skills.sh](https://skills.sh). Pregunta en qué asistentes instalar y si es solo en este
proyecto o en toda tu máquina:

{{all}}

Para ir directo, sin preguntas, con Claude Code y los asistentes que leen \`.agents/skills/\` (Codex, Cursor, Gemini
CLI, OpenCode y otros):

{{claude}}

Los archivos quedan en \`.agents/skills/\`, y Claude Code recibe un symlink en \`.claude/skills/\`. Es una sola
copia: actualizar o editar vale para todos.

## Qué hace cada una

- **mate-setup:** instala el tema y el registry, y arregla componentes sin estilo.
- **mate-components:** elige el componente y sigue las convenciones. Incluye la lista completa.
- **mate-theming:** cambia color, contraste, esquinas, densidad y tipografía.
- **mate-review:** revisa la consistencia, la accesibilidad y la seguridad de una pantalla.

## Sin instalar

Apunta el asistente a [llms-full.txt](/llms-full.txt), con todos los componentes, props y ejemplos, o a
[llms.txt](/llms.txt), el índice.

## Seguridad

Las skills son solo texto. No tienen scripts, no piden permisos, no ejecutan nada solas y no mandan al asistente a
buscar instrucciones en internet. Una prueba de Mate lo revisa en cada cambio. Aun así, trata una skill como código:
lee los archivos antes de usarlos, instala solo desde una dirección en la que confías y revisa qué cambió al actualizar.
Para quitarlas:

{{remove}}
`,
      })}
    </Prose>
  );
}
