import { CodeBlock } from '../site/code-block';
import { Prose } from '../site/prose';
import { components } from '../site/registry';
import { useSite } from '../site/site-locale';

const addCode = `npx shadcn@latest add @mate/button`;

const usageCode = `
import { Button } from '@/components/ui/button';

export function SaveButton({ saving }: { saving: boolean }) {
  return (
    <Button type="submit" loading={saving}>
      Save
    </Button>
  );
}`;

const slots = {
  add: <CodeBlock plain code={addCode} />,
  use: <CodeBlock title="save-button.tsx" code={usageCode} />,
};

export function Introduction() {
  const { tx } = useSite();
  const count = components.length;
  return (
    <Prose slots={slots}>
      {tx({
        pt: `
O Mate tem ${count} componentes para React 19 e Tailwind CSS v4. Ele não é um pacote: um comando copia o arquivo do
componente para o seu projeto, junto com o que ele precisa.

{{add}}

O arquivo passa a ser seu. Importe, use e edite.

{{use}}

## Por que copiar

Em um pacote, mudar algo que o autor não previu exige um truque. Em um arquivo seu, é só mudar. Quando o Mate for
atualizado, \`add --diff\` mostra o que mudou e você escolhe o que trazer. Veja [Instalação](/docs/installation).

## O que você vai encontrar no código

- **Base UI** cuida do foco, do teclado e do que o leitor de tela anuncia.
- **Tailwind** cuida do visual. As cores são variáveis, então \`bg-primary\` também funciona nas suas telas.
- **Phosphor** traz os ícones e **date-fns** cuida das datas.

## Por onde seguir

- [Instalação](/docs/installation), se já quer usar.
- [Estilos](/docs/looks), para deixar com a cara do seu projeto.
- [Exemplos](/examples), para ver sites inteiros feitos com ele.
`,
        en: `
Mate has ${count} components for React 19 and Tailwind CSS v4. It is not a package: one command copies the component
file into your project, along with what it needs.

{{add}}

The file is now yours. Import it, use it and edit it.

{{use}}

## Why copy

In a package, changing something the author did not plan for takes a workaround. In your own file, you just change it.
When Mate is updated, \`add --diff\` shows what changed and you choose what to bring in. See
[Installation](/docs/installation).

## What you will find in the code

- **Base UI** handles focus, the keyboard and what a screen reader announces.
- **Tailwind** handles the visuals. Colors are variables, so \`bg-primary\` works in your screens too.
- **Phosphor** brings the icons and **date-fns** handles dates.

## Where to go next

- [Installation](/docs/installation), if you want to use it now.
- [Looks](/docs/looks), to make it look like your project.
- [Examples](/examples), to see whole sites built with it.
`,
        es: `
Mate tiene ${count} componentes para React 19 y Tailwind CSS v4. No es un paquete: un comando copia el archivo del
componente en tu proyecto, junto con lo que necesita.

{{add}}

El archivo pasa a ser tuyo. Impórtalo, úsalo y edítalo.

{{use}}

## Por qué copiar

En un paquete, cambiar algo que el autor no previó exige un truco. En un archivo tuyo, solo lo cambias. Cuando Mate se
actualice, \`add --diff\` muestra qué cambió y tú eliges qué traer. Mira [Instalación](/docs/installation).

## Qué vas a encontrar en el código

- **Base UI** se ocupa del foco, del teclado y de lo que anuncia el lector de pantalla.
- **Tailwind** se ocupa de lo visual. Los colores son variables, así que \`bg-primary\` también funciona en tus pantallas.
- **Phosphor** trae los íconos y **date-fns** se ocupa de las fechas.

## Cómo seguir

- [Instalación](/docs/installation), si ya quieres usarlo.
- [Estilos](/docs/looks), para darle la cara de tu proyecto.
- [Ejemplos](/examples), para ver sitios enteros hechos con él.
`,
      })}
    </Prose>
  );
}
