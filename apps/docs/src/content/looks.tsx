import {
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  Input,
  Progress,
  RadioCard,
  RadioGroup,
  Switch,
  useTheme,
} from '@mate-ui/react';
import * as React from 'react';
import { CodeBlock } from '../site/code-block';
import {
  BrandColorSwatches,
  ColorDetails,
  CustomColor,
  DensityToggle,
  LookPicker,
  RadiusToggle,
  Row,
} from '../site/customizer';
import { useLook } from '../site/look-provider';
import { Prose } from '../site/prose';
import { useSite, type Localized } from '../site/site-locale';

const text: Localized<{
  title: string;
  lead: string;
  name: string;
  notify: string;
  pickup: string;
  pickupHint: string;
  courier: string;
  courierHint: string;
  save: string;
  cancel: string;
  status: string;
  stock: string;
}> = {
  pt: {
    title: 'Loja do centro',
    lead: 'Abre às 9h, de segunda a sábado.',
    name: 'Nome',
    notify: 'Avisar sobre pedidos novos',
    pickup: 'Retirada',
    pickupHint: 'Pronto em uma hora.',
    courier: 'Entrega',
    courierHint: 'Até o fim do dia.',
    save: 'Salvar',
    cancel: 'Cancelar',
    status: 'Aberta',
    stock: 'Estoque',
  },
  en: {
    title: 'Downtown store',
    lead: 'Opens at 9 am, Monday to Saturday.',
    name: 'Name',
    notify: 'Tell me about new orders',
    pickup: 'Pickup',
    pickupHint: 'Ready in an hour.',
    courier: 'Delivery',
    courierHint: 'By the end of the day.',
    save: 'Save',
    cancel: 'Cancel',
    status: 'Open',
    stock: 'Stock',
  },
  es: {
    title: 'Tienda del centro',
    lead: 'Abre a las 9, de lunes a sábado.',
    name: 'Nombre',
    notify: 'Avisar de pedidos nuevos',
    pickup: 'Retiro',
    pickupHint: 'Listo en una hora.',
    courier: 'Envío',
    courierHint: 'Antes de que termine el día.',
    save: 'Guardar',
    cancel: 'Cancelar',
    status: 'Abierta',
    stock: 'Existencias',
  },
};

function Specimen() {
  const { tx } = useSite();
  const copy = tx(text);
  const id = React.useId();
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">{copy.title}</CardTitle>
        <CardDescription>{copy.lead}</CardDescription>
        <CardAction>
          <Badge variant="success" marker>
            {copy.status}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <Field label={copy.name}>
          <Input key={copy.title} defaultValue={copy.title} />
        </Field>
        <RadioGroup defaultValue="pickup" aria-label={copy.courier} className="grid gap-3 sm:grid-cols-2">
          <RadioCard value="pickup" title={copy.pickup} description={copy.pickupHint} />
          <RadioCard value="courier" title={copy.courier} description={copy.courierHint} />
        </RadioGroup>
        <div className="flex items-center justify-between gap-4 text-sm">
          <label htmlFor={id}>{copy.notify}</label>
          <Switch id={id} defaultChecked />
        </div>
        <Progress value={64} aria-label={copy.stock} />
        <div className="flex gap-2">
          <Button>{copy.save}</Button>
          <Button variant="outline">{copy.cancel}</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function Builder() {
  const { t, tx } = useSite();
  const { look } = useLook();
  return (
    <div className="not-prose my-6">
      <div className="mb-6 flex flex-col gap-2">
        <div className="overflow-x-auto py-1">
          <LookPicker />
        </div>
        <p className="text-sm text-muted-foreground">{tx(look.description)}</p>
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-[17rem_1fr]">
        <div className="flex flex-col gap-5">
          <Row label={t.customizer.brandColor}>
            <div className="flex flex-col gap-3">
              <BrandColorSwatches />
              <CustomColor />
            </div>
          </Row>
          <ColorDetails />
          <Row label={t.customizer.corners}>
            <RadiusToggle />
          </Row>
          <Row label={t.customizer.density}>
            <DensityToggle />
          </Row>
        </div>
        <Specimen />
      </div>
    </div>
  );
}

/** What the current choice looks like in a project. */
function ExportCode() {
  const { look, radius, density, brandColor, reach } = useLook();
  const { base, brand } = useTheme();
  const custom = brand === 'custom' && brandColor;
  const declarations = [
    custom && `--brand: ${brandColor};`,
    `--radius: ${radius};`,
    ...Object.entries(look.tokens).map(([name, value]) => `${name}: ${value};`),
  ].filter(Boolean);
  const css = `/* after the Mate import */
:root {
  ${declarations.join('\n  ')}
}`;
  const soft = look.contrast === 'less' ? ' data-contrast="less"' : '';
  const html = `<html data-base="${base}" data-brand="${brand}" data-density="${density}"${soft}${reach === 'accents' ? ' data-tint="none"' : ''}>`;

  return (
    <div className="not-prose my-6 flex flex-col gap-3">
      <CodeBlock title="app.css" code={css} />
      <CodeBlock title="index.html" code={html} />
      <CodeBlock title="main.tsx" code={look.fonts.map((font) => `import '${font}';`).join('\n')} />
    </div>
  );
}

const providerCode = `
<ThemeProvider
  defaultBrand="custom"
  brands={[...BRAND_COLORS, 'custom']}
>`;

const slots = {
  builder: <Builder />,
  code: <ExportCode />,
  provider: <CodeBlock title="app.tsx" code={providerCode} />,
};

export function Looks() {
  const { tx } = useSite();
  return (
    <Prose slots={slots}>
      {tx({
        pt: `
Escolha um ponto de partida, ajuste o que quiser e copie o código do fim da página. O site inteiro muda junto, então
navegue pelos [exemplos](/examples) antes de decidir.

{{builder}}

## Leve para o projeto

Este código é a escolha acima. Instale também os pacotes de fonte que ele importa.

{{code}}

Se o projeto usa \`ThemeProvider\`, é ele quem escreve \`data-base\` e \`data-brand\` no \`<html>\`. Passe os
valores para ele:

{{provider}}

## Como escolher

- **Cor.** Use a da sua marca. Ela aparece nos botões e tinge fundo, bordas e texto. Se ficar demais, escolha "Só nos
  destaques".
- **Cantos.** Um número muda botões, campos, cartões e avatares juntos.
- **Densidade.** Compacta para telas com muitas linhas, confortável para celular e público amplo.
- **Fonte.** É o que mais muda a cara do projeto. Comece pela dos títulos.
`,
        en: `
Pick a starting point, adjust what you want and copy the code at the end of the page. The whole site changes with it, so
walk through the [examples](/examples) before you decide.

{{builder}}

## Take it to your project

This code is the choice above. Install the font packages it imports too.

{{code}}

If the project uses \`ThemeProvider\`, it is the one that writes \`data-base\` and \`data-brand\` on
\`<html>\`. Pass the values to it:

{{provider}}

## How to choose

- **Color.** Use your brand's. It fills the buttons and tints the background, edges and text. If that is too much, pick
  "Accents only".
- **Corners.** One number changes buttons, fields, cards and avatars together.
- **Density.** Compact for screens with many rows, comfortable for phones and wide audiences.
- **Typeface.** This changes the character of a project the most. Start with the one for titles.
`,
        es: `
Elige un punto de partida, ajusta lo que quieras y copia el código del final de la página. Todo el sitio cambia junto,
así que recorre los [ejemplos](/examples) antes de decidir.

{{builder}}

## Llévalo al proyecto

Este código es la elección de arriba. Instala también los paquetes de fuentes que importa.

{{code}}

Si el proyecto usa \`ThemeProvider\`, es él quien escribe \`data-base\` y \`data-brand\` en \`<html>\`. Pásale
los valores:

{{provider}}

## Cómo elegir

- **Color.** Usa el de tu marca. Aparece en los botones y tiñe el fondo, los bordes y el texto. Si es demasiado, elige
  "Solo en los acentos".
- **Esquinas.** Un número cambia botones, campos, tarjetas y avatares a la vez.
- **Densidad.** Compacta para pantallas con muchas filas, cómoda para móvil y públicos amplios.
- **Tipografía.** Es lo que más cambia la cara de un proyecto. Empieza por la de los títulos.
`,
      })}
    </Prose>
  );
}
