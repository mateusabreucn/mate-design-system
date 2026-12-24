import type { Localized } from './site-locale';

/**
 * The component catalog. A page is generated from each entry, so adding a
 * component to the docs means: write a demo in src/demos, add an entry here.
 * Prose is Localized: every string exists in pt, en and es.
 */
export const CATEGORIES = [
  'Actions',
  'Forms',
  'Selection',
  'Dates',
  'Overlays',
  'Navigation',
  'Feedback',
  'Data display',
] as const;
export type Category = (typeof CATEGORIES)[number];

export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: Localized;
}

export interface DemoRef {
  /** File name in src/demos, without the extension. */
  name: string;
  title?: Localized;
  description?: Localized;
}

export interface ComponentDoc {
  slug: string;
  name: string;
  category: Category;
  description: Localized;
  demos: DemoRef[];
  /** Props Mate adds or changes. Inherited props come from the element or Base UI part. */
  api?: { name: string; extends?: string; props: PropRow[] }[];
  keyboard?: { keys: string[]; action: Localized }[];
  /** Short, practical guidance. */
  notes?: Localized[];
  /** Base UI page with the full list of inherited props. */
  baseUi?: string;
}

const size: PropRow = {
  name: 'size',
  type: "'sm' | 'md' | 'lg'",
  default: "'md'",
  description: {
    pt: 'Altura do controle: 32, 36 ou 44 pixels.',
    en: 'Control height: 32, 36 or 44 pixels.',
    es: 'Altura del control: 32, 36 o 44 píxeles.',
  },
};

const positioning: PropRow[] = [
  {
    name: 'side',
    type: "'top' | 'right' | 'bottom' | 'left'",
    description: {
      pt: 'Lado preferido. Inverte quando não há espaço.',
      en: 'Preferred side. Flips when there is no room.',
      es: 'Lado preferido. Se invierte cuando no hay espacio.',
    },
  },
  {
    name: 'align',
    type: "'start' | 'center' | 'end'",
    description: {
      pt: 'Alinhamento em relação ao gatilho.',
      en: 'Alignment against the trigger.',
      es: 'Alineación respecto al disparador.',
    },
  },
  {
    name: 'sideOffset',
    type: 'number',
    description: {
      pt: 'Distância entre o gatilho e o popup, em pixels.',
      en: 'Gap between trigger and popup, in pixels.',
      es: 'Distancia entre el disparador y el popup, en píxeles.',
    },
  },
];

export const components: ComponentDoc[] = [
  {
    slug: 'button',
    name: 'Button',
    category: 'Actions',
    description: {
      pt: 'Inicia uma ação. Um botão primário por tela, todo o resto mais discreto.',
      en: 'Starts an action. One primary button per view, everything else quieter.',
      es: 'Inicia una acción. Un botón primario por vista, todo lo demás más discreto.',
    },
    demos: [
      { name: 'button' },
      {
        name: 'button-sizes',
        title: { pt: 'Tamanhos e ícones', en: 'Sizes and icons', es: 'Tamaños e íconos' },
        description: {
          pt: 'Botões só com ícone precisam de aria-label.',
          en: 'Icon-only buttons need an aria-label.',
          es: 'Los botones solo con ícono necesitan un aria-label.',
        },
      },
      {
        name: 'button-loading',
        title: { pt: 'Carregamento e links', en: 'Loading and links', es: 'Carga y enlaces' },
        description: {
          pt: 'Um botão em carregamento mantém a largura e ignora cliques. Use render para gerar um link.',
          en: 'A loading button keeps its width and ignores clicks. Use render to output a link.',
          es: 'Un botón en carga mantiene su ancho e ignora los clics. Usa render para generar un enlace.',
        },
      },
    ],
    api: [
      {
        name: 'Button',
        extends: 'button',
        props: [
          {
            name: 'variant',
            type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'",
            default: "'primary'",
            description: {
              pt: 'Peso visual. Mantenha um botão primário por tela.',
              en: 'Visual weight. Keep one primary button per view.',
              es: 'Peso visual. Mantén un botón primario por vista.',
            },
          },
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg' | 'icon-sm' | 'icon' | 'icon-lg'",
            default: "'md'",
            description: {
              pt: 'Altura e padding. Os tamanhos de ícone são quadrados.',
              en: 'Height and padding. Icon sizes are square.',
              es: 'Altura y padding. Los tamaños de ícono son cuadrados.',
            },
          },
          {
            name: 'loading',
            type: 'boolean',
            default: 'false',
            description: {
              pt: 'Mostra um spinner e bloqueia cliques.',
              en: 'Shows a spinner and blocks clicks.',
              es: 'Muestra un spinner y bloquea los clics.',
            },
          },
          {
            name: 'render',
            type: 'ReactElement | function',
            description: {
              pt: 'Renderiza como outro elemento, como um link do router.',
              en: 'Render as another element, such as a router link.',
              es: 'Renderiza como otro elemento, como un enlace del router.',
            },
          },
        ],
      },
    ],
    notes: [
      {
        pt: 'Rotule botões com um verbo e o objeto da ação: "Criar link", não "Enviar".',
        en: 'Label buttons with a verb and what it acts on: "Create link", not "Submit".',
        es: 'Etiqueta los botones con un verbo y aquello sobre lo que actúan: "Crear enlace", no "Enviar".',
      },
      {
        pt: 'Botões usam type="button" por padrão, então nunca enviam um formulário por acidente.',
        en: 'Buttons default to type="button", so they never submit a form by accident.',
        es: 'Los botones usan type="button" por defecto, así que nunca envían un formulario por accidente.',
      },
    ],
  },
  {
    slug: 'copy-button',
    name: 'Copy Button',
    category: 'Actions',
    description: {
      pt: 'Copia texto para a área de transferência e confirma, com a opção de limpar segredos depois.',
      en: 'Copies text to the clipboard and confirms it, with an option to clear secrets afterwards.',
      es: 'Copia texto al portapapeles y lo confirma, con la opción de borrar secretos después.',
    },
    demos: [
      { name: 'copy-button' },
      {
        name: 'copy-button-secret',
        title: { pt: 'Segredos', en: 'Secrets', es: 'Secretos' },
        description: {
          pt: 'Lê o valor sob demanda e limpa a área de transferência após um tempo.',
          en: 'Read the value lazily and clear the clipboard after a delay.',
          es: 'Lee el valor de forma diferida y borra el portapapeles después de un tiempo.',
        },
      },
    ],
    api: [
      {
        name: 'CopyButton',
        extends: 'Button',
        props: [
          {
            name: 'value',
            type: 'string | (() => string | Promise<string>)',
            description: {
              pt: 'Texto a copiar, ou uma função que o retorna no clique.',
              en: 'Text to copy, or a function that returns it on click.',
              es: 'Texto a copiar, o una función que lo devuelve al hacer clic.',
            },
          },
          {
            name: 'clearAfter',
            type: 'number',
            description: {
              pt: 'Limpa a área de transferência após esse número de milissegundos, se a página ainda estiver em foco.',
              en: 'Clear the clipboard after this many milliseconds, if the page still has focus.',
              es: 'Borra el portapapeles después de esta cantidad de milisegundos, si la página aún tiene el foco.',
            },
          },
          {
            name: 'feedbackDuration',
            type: 'number',
            default: '2000',
            description: {
              pt: 'Quanto tempo a confirmação fica visível.',
              en: 'How long the confirmation stays.',
              es: 'Cuánto tiempo permanece la confirmación.',
            },
          },
          {
            name: 'onCopy',
            type: '() => void',
            description: {
              pt: 'Chamado após uma cópia bem-sucedida.',
              en: 'Called after a successful copy.',
              es: 'Se llama después de una copia exitosa.',
            },
          },
          {
            name: 'onError',
            type: '(error: unknown) => void',
            description: {
              pt: 'Chamado quando o navegador recusa.',
              en: 'Called when the browser refuses.',
              es: 'Se llama cuando el navegador lo rechaza.',
            },
          },
        ],
      },
    ],
    notes: [
      {
        pt: 'O resultado é anunciado aos leitores de tela no locale ativo.',
        en: 'The result is announced to screen readers in the active locale.',
        es: 'El resultado se anuncia a los lectores de pantalla en el locale activo.',
      },
      {
        pt: 'O acesso à área de transferência exige HTTPS ou localhost.',
        en: 'Clipboard access needs HTTPS or localhost.',
        es: 'El acceso al portapapeles requiere HTTPS o localhost.',
      },
    ],
  },
  {
    slug: 'toggle-group',
    name: 'Toggle Group',
    category: 'Actions',
    description: {
      pt: 'Um controle segmentado para poucas opções que valem ser vistas todas de uma vez.',
      en: 'A segmented control for a few options that are all worth seeing at once.',
      es: 'Un control segmentado para pocas opciones que vale la pena ver todas a la vez.',
    },
    demos: [{ name: 'toggle-group' }],
    api: [
      {
        name: 'ToggleGroup',
        props: [
          {
            name: 'value',
            type: 'string[]',
            description: {
              pt: 'Valores pressionados. Sempre um array, também para escolha única.',
              en: 'Pressed values. Always an array, also for single choice.',
              es: 'Valores presionados. Siempre un array, también para selección única.',
            },
          },
          {
            name: 'onValueChange',
            type: '(value: string[]) => void',
            description: {
              pt: 'Chamado quando os valores pressionados mudam.',
              en: 'Called when the pressed values change.',
              es: 'Se llama cuando cambian los valores presionados.',
            },
          },
          {
            name: 'multiple',
            type: 'boolean',
            default: 'false',
            description: {
              pt: 'Permite mais de um toggle pressionado.',
              en: 'Allow more than one pressed toggle.',
              es: 'Permite más de un toggle presionado.',
            },
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ['←', '→'],
        action: { pt: 'Mover entre os toggles', en: 'Move between toggles', es: 'Moverse entre los toggles' },
      },
      {
        keys: ['Space', 'Enter'],
        action: { pt: 'Pressionar o toggle em foco', en: 'Press the focused toggle', es: 'Presionar el toggle enfocado' },
      },
    ],
    baseUi: 'toggle-group',
  },
  {
    slug: 'field',
    name: 'Field',
    category: 'Forms',
    description: {
      pt: 'Conecta um label, um texto de ajuda e uma mensagem de erro a qualquer controle.',
      en: 'Connects a label, help text and an error message to any control.',
      es: 'Conecta una etiqueta, un texto de ayuda y un mensaje de error a cualquier control.',
    },
    demos: [
      { name: 'field' },
      {
        name: 'field-validation',
        title: { pt: 'Validação nativa', en: 'Native validation', es: 'Validación nativa' },
        description: {
          pt: 'Envie o formulário vazio para ver a mensagem do navegador estilizada pelo FieldError.',
          en: 'Submit the empty form to see the browser message styled by FieldError.',
          es: 'Envía el formulario vacío para ver el mensaje del navegador con el estilo de FieldError.',
        },
      },
      { name: 'field-form', title: { pt: 'Um formulário inteiro', en: 'A whole form', es: 'Un formulario completo' }, description: { pt: 'Duas colunas a partir de telas médias, uma no celular.', en: 'Two columns from medium screens up, one on phones.', es: 'Dos columnas desde pantallas medianas, una en el móvil.' } },
    ],
    api: [
      {
        name: 'Field',
        props: [
          {
            name: 'label',
            type: 'ReactNode',
            description: { pt: 'Atalho para FieldLabel.', en: 'Shorthand for FieldLabel.', es: 'Atajo para FieldLabel.' },
          },
          {
            name: 'description',
            type: 'ReactNode',
            description: {
              pt: 'Texto de ajuda abaixo do controle.',
              en: 'Help text under the control.',
              es: 'Texto de ayuda debajo del control.',
            },
          },
          {
            name: 'error',
            type: 'ReactNode',
            description: {
              pt: 'Marca o campo como inválido e substitui a descrição.',
              en: 'Marks the field invalid and replaces the description.',
              es: 'Marca el campo como inválido y reemplaza la descripción.',
            },
          },
          {
            name: 'optional',
            type: 'boolean',
            description: {
              pt: 'Adiciona ao label uma indicação "Opcional" traduzida.',
              en: 'Adds a localized "Optional" hint to the label.',
              es: 'Agrega a la etiqueta una indicación "Opcional" traducida.',
            },
          },
          {
            name: 'name',
            type: 'string',
            description: {
              pt: 'Nome do campo no formulário, repassado ao controle.',
              en: 'Form field name, passed to the control.',
              es: 'Nombre del campo en el formulario, que se pasa al control.',
            },
          },
        ],
      },
    ],
    notes: [
      {
        pt: 'Ids, aria-describedby e aria-invalid são conectados para você.',
        en: 'Ids, aria-describedby and aria-invalid are wired for you.',
        es: 'Los ids, aria-describedby y aria-invalid se conectan por ti.',
      },
      {
        pt: 'Escreva erros que digam o que aconteceu e como corrigir.',
        en: 'Write errors that say what happened and how to fix it.',
        es: 'Escribe errores que digan qué pasó y cómo corregirlo.',
      },
    ],
    baseUi: 'field',
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'Forms',
    description: {
      pt: 'Uma linha de texto, com conteúdo opcional dentro do campo em qualquer um dos lados.',
      en: 'A single line of text, with optional content inside the field on either side.',
      es: 'Una sola línea de texto, con contenido opcional dentro del campo a cualquiera de los lados.',
    },
    demos: [{ name: 'input' }, { name: 'input-sizes', title: { pt: 'Tamanhos', en: 'Sizes', es: 'Tamaños' } }],
    api: [
      {
        name: 'Input',
        extends: 'input',
        props: [
          size,
          {
            name: 'start',
            type: 'ReactNode',
            description: {
              pt: 'Conteúdo antes do texto: um ícone ou um prefixo.',
              en: 'Content before the text: an icon or a prefix.',
              es: 'Contenido antes del texto: un ícono o un prefijo.',
            },
          },
          {
            name: 'end',
            type: 'ReactNode',
            description: {
              pt: 'Conteúdo depois do texto: uma unidade, um atalho, um botão.',
              en: 'Content after the text: a unit, a shortcut, a button.',
              es: 'Contenido después del texto: una unidad, un atajo, un botón.',
            },
          },
          {
            name: 'wrapperClassName',
            type: 'string',
            description: {
              pt: 'Classe do wrapper quando start ou end é usado.',
              en: 'Class for the wrapper when start or end is used.',
              es: 'Clase del contenedor cuando se usa start o end.',
            },
          },
        ],
      },
    ],
    notes: [
      {
        pt: 'O texto tem 16px em dispositivos de toque, então o iOS não dá zoom na página ao focar.',
        en: 'Text is 16px on touch devices, so iOS does not zoom the page on focus.',
        es: 'El texto mide 16px en dispositivos táctiles, así que iOS no hace zoom en la página al enfocar.',
      },
    ],
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: 'Forms',
    description: {
      pt: 'Texto em várias linhas que cresce com o conteúdo.',
      en: 'Multi-line text that grows with its content.',
      es: 'Texto de varias líneas que crece con el contenido.',
    },
    demos: [{ name: 'textarea' }],
    api: [
      {
        name: 'Textarea',
        extends: 'textarea',
        props: [
          {
            name: 'autoGrow',
            type: 'boolean',
            default: 'true',
            description: {
              pt: 'Cresce com o conteúdo em vez de rolar.',
              en: 'Grow with the content instead of scrolling.',
              es: 'Crece con el contenido en lugar de desplazarse.',
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'password-input',
    name: 'Password Input',
    category: 'Forms',
    description: {
      pt: 'Um campo de senha com botão de visibilidade, aviso de Caps Lock e medidor de força.',
      en: 'A password field with a visibility toggle, a Caps Lock warning and a strength meter.',
      es: 'Un campo de contraseña con un botón de visibilidad, un aviso de Caps Lock y un medidor de seguridad.',
    },
    demos: [{ name: 'password-input' }],
    api: [
      {
        name: 'PasswordInput',
        extends: 'Input',
        props: [
          {
            name: 'strength',
            type: '0 | 1 | 2 | 3 | 4',
            description: {
              pt: 'Pontuação exibida como medidor. Calcule você mesmo, por exemplo com zxcvbn.',
              en: 'Score shown as a meter. Compute it yourself, for example with zxcvbn.',
              es: 'Puntuación que se muestra como medidor. Calcúlala tú mismo, por ejemplo con zxcvbn.',
            },
          },
          {
            name: 'actions',
            type: 'ReactNode',
            description: {
              pt: 'Controles extras depois do botão de visibilidade, como um CopyButton.',
              en: 'Extra controls after the toggle, such as a CopyButton.',
              es: 'Controles adicionales después del botón de visibilidad, como un CopyButton.',
            },
          },
          {
            name: 'visible',
            type: 'boolean',
            description: { pt: 'Visibilidade controlada.', en: 'Controlled visibility.', es: 'Visibilidad controlada.' },
          },
          {
            name: 'onVisibleChange',
            type: '(visible: boolean) => void',
            description: {
              pt: 'Chamado quando o botão de visibilidade é usado.',
              en: 'Called when the toggle is used.',
              es: 'Se llama cuando se usa el botón de visibilidad.',
            },
          },
        ],
      },
    ],
    notes: [
      {
        pt: 'Corretor ortográfico, autocorreção e capitalização automática ficam desligados, então o valor nunca é enviado a um serviço de ortografia.',
        en: 'Spellcheck, autocorrect and autocapitalize are off, so the value is never sent to a spelling service.',
        es: 'La revisión ortográfica, el autocorrector y las mayúsculas automáticas están desactivados, así que el valor nunca se envía a un servicio de ortografía.',
      },
      {
        pt: 'Defina autoComplete como "current-password" ou "new-password" para que gerenciadores de senha possam ajudar.',
        en: 'Set autoComplete to "current-password" or "new-password" so password managers can help.',
        es: 'Define autoComplete como "current-password" o "new-password" para que los gestores de contraseñas puedan ayudar.',
      },
      {
        pt: 'O Mate não estima a força da senha. Um medidor errado é pior que nenhum.',
        en: 'Mate does not estimate strength. A wrong meter is worse than no meter.',
        es: 'Mate no estima la seguridad. Un medidor equivocado es peor que ninguno.',
      },
    ],
  },
  {
    slug: 'file-upload',
    name: 'File Upload',
    category: 'Forms',
    description: { pt: 'Escolha arquivos pela janela do sistema ou arrastando para a área.', en: 'Pick files with the system dialog or by dropping them on the area.', es: 'Elige archivos con el diálogo del sistema o arrastrándolos al área.' },
    demos: [
      { name: 'file-upload' },
    ],
    api: [
      { name: 'FileUpload', extends: 'input', props: [
        { name: 'files', type: "File[]", description: { pt: 'Arquivos escolhidos. Guarde em um estado.', en: 'The chosen files. Keep them in state.', es: 'Archivos elegidos. Guárdalos en un estado.' } },
        { name: 'onFilesChange', type: "(files: File[]) => void", description: { pt: 'Roda ao adicionar ou remover.', en: 'Runs when files are added or removed.', es: 'Se ejecuta al agregar o quitar.' } },
        { name: 'maxSize', type: "number", description: { pt: 'Tamanho máximo por arquivo, em bytes.', en: 'Largest size per file, in bytes.', es: 'Tamaño máximo por archivo, en bytes.' } },
        { name: 'maxFiles', type: "number", default: "1", description: { pt: 'Quantos arquivos cabem. Sem limite com multiple.', en: 'How many files fit. No limit with multiple.', es: 'Cuántos archivos caben. Sin límite con multiple.' } },
        { name: 'hint', type: "ReactNode", description: { pt: 'Troca a linha de ajuda.', en: 'Replaces the help line.', es: 'Reemplaza la línea de ayuda.' } },
      ] },
    ],
    notes: [
      { pt: 'Estes limites avisam cedo, mas não protegem o servidor. Valide tipo, tamanho e conteúdo de novo no back-end.', en: 'These limits warn early, they do not protect your server. Check type, size and content again in the back end.', es: 'Estos límites avisan pronto, pero no protegen el servidor. Valida tipo, tamaño y contenido otra vez en el back-end.' },
    ],
  },
  {
    slug: 'number-input',
    name: 'Number Input',
    category: 'Forms',
    description: {
      pt: 'Um campo numérico com botões de incremento que formata e interpreta no locale ativo.',
      en: 'A number field with steppers that formats and parses in the active locale.',
      es: 'Un campo numérico con botones de incremento que formatea e interpreta según el locale activo.',
    },
    demos: [{ name: 'number-input' }],
    api: [
      {
        name: 'NumberInput',
        props: [
          size,
          {
            name: 'min / max / step',
            type: 'number',
            description: {
              pt: 'Limites e tamanho do passo.',
              en: 'Bounds and step size.',
              es: 'Límites y tamaño del paso.',
            },
          },
          {
            name: 'format',
            type: 'Intl.NumberFormatOptions',
            description: {
              pt: 'Moeda, porcentagem, unidades e precisão.',
              en: 'Currency, percent, units and precision.',
              es: 'Moneda, porcentaje, unidades y precisión.',
            },
          },
          {
            name: 'onValueChange',
            type: '(value: number | null) => void',
            description: {
              pt: 'Chamado com o número interpretado.',
              en: 'Called with the parsed number.',
              es: 'Se llama con el número interpretado.',
            },
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['↑', '↓'], action: { pt: 'Alterar em 1', en: 'Step by one', es: 'Cambiar en 1' } },
      { keys: ['Shift', '↑'], action: { pt: 'Alterar em 10', en: 'Step by ten', es: 'Cambiar en 10' } },
      {
        keys: ['Home', 'End'],
        action: { pt: 'Ir para o mínimo ou o máximo', en: 'Jump to min or max', es: 'Ir al mínimo o al máximo' },
      },
    ],
    baseUi: 'number-field',
  },
  {
    slug: 'otp-input',
    name: 'OTP Input',
    category: 'Forms',
    description: {
      pt: 'Uma caixa por caractere para códigos de verificação. Colar e o preenchimento automático preenchem todas as caixas.',
      en: 'One box per character for verification codes. Paste and autofill fill every box.',
      es: 'Una casilla por carácter para códigos de verificación. Al pegar o autocompletar se llenan todas las casillas.',
    },
    demos: [{ name: 'otp-input' }],
    api: [
      {
        name: 'OtpInput',
        props: [
          {
            name: 'length',
            type: 'number',
            default: '6',
            description: {
              pt: 'Número de caracteres.',
              en: 'Number of characters.',
              es: 'Número de caracteres.',
            },
          },
          {
            name: 'groupSize',
            type: 'number',
            description: {
              pt: 'Insere um espaço depois dessa quantidade de caixas.',
              en: 'Insert a gap after this many boxes.',
              es: 'Inserta un espacio después de esta cantidad de casillas.',
            },
          },
          {
            name: 'onValueComplete',
            type: '(value: string) => void',
            description: {
              pt: 'Chamado quando todas as caixas estão preenchidas.',
              en: 'Called when every box is filled.',
              es: 'Se llama cuando todas las casillas están completas.',
            },
          },
        ],
      },
    ],
    baseUi: 'otp-field',
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Forms',
    description: {
      pt: 'Liga ou desliga uma opção. Suporta um estado indeterminado para "alguns selecionados".',
      en: 'Turns one option on or off. Supports an indeterminate state for "some selected".',
      es: 'Activa o desactiva una opción. Admite un estado indeterminado para "algunos seleccionados".',
    },
    demos: [{ name: 'checkbox' }],
    keyboard: [{ keys: ['Space'], action: { pt: 'Marcar ou desmarcar', en: 'Toggle', es: 'Marcar o desmarcar' } }],
    notes: [
      {
        pt: 'Envolva o checkbox e o texto em um Label para que a linha inteira seja clicável.',
        en: 'Wrap the checkbox and its text in a Label so the whole row is clickable.',
        es: 'Envuelve el checkbox y su texto en un Label para que toda la fila sea clicable.',
      },
    ],
    baseUi: 'checkbox',
  },
  {
    slug: 'radio-group',
    name: 'Radio Group',
    category: 'Forms',
    description: {
      pt: 'Escolha exatamente uma entre poucas opções que merecem ser lidas lado a lado.',
      en: 'Pick exactly one of a few options that deserve to be read side by side.',
      es: 'Elige exactamente una de unas pocas opciones que merecen leerse una al lado de la otra.',
    },
    demos: [{ name: 'radio-group' }],
    keyboard: [
      { keys: ['↑', '↓'], action: { pt: 'Mover e selecionar', en: 'Move and select', es: 'Moverse y seleccionar' } },
    ],
    baseUi: 'radio',
  },
  {
    slug: 'choice-card',
    name: 'Choice Card',
    category: 'Forms',
    description: { pt: 'Uma opção de rádio ou caixa de seleção em cartão, com espaço para explicar.', en: 'A radio or checkbox as a card, with room to explain the option.', es: 'Una opción de radio o casilla en tarjeta, con espacio para explicarla.' },
    demos: [
      { name: 'choice-card' },
      { name: 'choice-card-checkbox', title: { pt: 'Várias opções', en: 'Several options', es: 'Varias opciones' }, description: { pt: 'CheckboxCard serve quando mais de uma escolha vale.', en: 'Use CheckboxCard when more than one choice is valid.', es: 'CheckboxCard sirve cuando vale más de una elección.' } },
    ],
    api: [
      { name: 'RadioCard', extends: 'Radio', props: [
        { name: 'title', type: "ReactNode", description: { pt: 'Nome da opção.', en: 'Name of the option.', es: 'Nombre de la opción.' } },
        { name: 'description', type: "ReactNode", description: { pt: 'O que muda ao escolher.', en: 'What choosing it changes.', es: 'Qué cambia al elegirla.' } },
        { name: 'aside', type: "ReactNode", description: { pt: 'Conteúdo à direita: preço, selo, ícone.', en: 'Content on the right: a price, a badge, an icon.', es: 'Contenido a la derecha: precio, etiqueta, ícono.' } },
      ] },
      { name: 'CheckboxCard', extends: 'Checkbox', props: [
        { name: 'title, description, aside', type: "ReactNode", description: { pt: 'Iguais aos de RadioCard.', en: 'Same as RadioCard.', es: 'Iguales a los de RadioCard.' } },
      ] },
    ],
    notes: [
      { pt: 'Para opções curtas, sem explicação, um Radio Group simples ocupa menos.', en: 'For short options with nothing to explain, a plain Radio Group takes less room.', es: 'Para opciones cortas, sin explicación, un Radio Group simple ocupa menos.' },
    ],
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Forms',
    description: {
      pt: 'Liga ou desliga uma configuração, com efeito imediato.',
      en: 'Turns a setting on or off, with immediate effect.',
      es: 'Activa o desactiva un ajuste, con efecto inmediato.',
    },
    demos: [{ name: 'switch' }],
    notes: [
      {
        pt: 'Use um switch quando a mudança vale na hora. Use um checkbox quando ela é salva com um formulário.',
        en: 'Use a switch when the change applies at once. Use a checkbox when it is saved with a form.',
        es: 'Usa un switch cuando el cambio se aplica al instante. Usa un checkbox cuando se guarda con un formulario.',
      },
    ],
    baseUi: 'switch',
  },
  {
    slug: 'slider',
    name: 'Slider',
    category: 'Forms',
    description: {
      pt: 'Escolha um número, ou um intervalo, arrastando.',
      en: 'Pick a number, or a range, by dragging.',
      es: 'Elige un número, o un rango, arrastrando.',
    },
    demos: [{ name: 'slider' }],
    api: [
      {
        name: 'Slider',
        props: [
          {
            name: 'value / defaultValue',
            type: 'number | number[]',
            description: {
              pt: 'Um array gera um thumb por item.',
              en: 'An array gives one thumb per entry.',
              es: 'Un array genera un thumb por elemento.',
            },
          },
          {
            name: 'min / max / step',
            type: 'number',
            description: {
              pt: 'Limites e tamanho do passo.',
              en: 'Bounds and step size.',
              es: 'Límites y tamaño del paso.',
            },
          },
          {
            name: 'format',
            type: 'Intl.NumberFormatOptions',
            description: {
              pt: 'Como o SliderValue exibe o número.',
              en: 'How SliderValue prints the number.',
              es: 'Cómo SliderValue muestra el número.',
            },
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['←', '→'], action: { pt: 'Mover um passo', en: 'Step', es: 'Mover un paso' } },
      { keys: ['Shift', '→'], action: { pt: 'Passo grande', en: 'Large step', es: 'Paso grande' } },
      {
        keys: ['Home', 'End'],
        action: { pt: 'Ir para o mínimo ou o máximo', en: 'Jump to min or max', es: 'Ir al mínimo o al máximo' },
      },
    ],
    baseUi: 'slider',
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'Selection',
    description: {
      pt: 'Escolha uma opção de uma lista curta e conhecida. O popup abre abaixo do campo e nunca o cobre.',
      en: 'Pick one option from a short, known list. The popup opens below the field and never covers it.',
      es: 'Elige una opción de una lista corta y conocida. El popup se abre debajo del campo y nunca lo cubre.',
    },
    demos: [
      { name: 'select' },
      {
        name: 'select-groups',
        title: { pt: 'Grupos e placeholder', en: 'Groups and placeholder', es: 'Grupos y placeholder' },
      },
    ],
    api: [
      {
        name: 'Select',
        props: [
          {
            name: 'items',
            type: '{ value, label }[]',
            description: {
              pt: 'Permite que o gatilho mostre o label do valor selecionado.',
              en: 'Lets the trigger show the label of the selected value.',
              es: 'Permite que el disparador muestre la etiqueta del valor seleccionado.',
            },
          },
          {
            name: 'value / defaultValue',
            type: 'Value',
            description: { pt: 'O valor selecionado.', en: 'The selected value.', es: 'El valor seleccionado.' },
          },
          {
            name: 'onValueChange',
            type: '(value: Value) => void',
            description: {
              pt: 'Chamado quando a seleção muda.',
              en: 'Called when the selection changes.',
              es: 'Se llama cuando cambia la selección.',
            },
          },
          {
            name: 'multiple',
            type: 'boolean',
            description: {
              pt: 'Seleciona vários valores.',
              en: 'Select several values.',
              es: 'Selecciona varios valores.',
            },
          },
        ],
      },
      { name: 'SelectTrigger', props: [size] },
      { name: 'SelectContent', props: positioning },
    ],
    keyboard: [
      { keys: ['Space', 'Enter', '↓'], action: { pt: 'Abrir', en: 'Open', es: 'Abrir' } },
      { keys: ['↑', '↓'], action: { pt: 'Mover', en: 'Move', es: 'Moverse' } },
      {
        keys: ['A-Z'],
        action: {
          pt: 'Ir para uma opção digitando',
          en: 'Jump to an option by typing',
          es: 'Saltar a una opción escribiendo',
        },
      },
      { keys: ['Esc'], action: { pt: 'Fechar', en: 'Close', es: 'Cerrar' } },
    ],
    notes: [
      {
        pt: 'Com mais de umas dez opções, ou quando as pessoas sabem o que querem, use Combobox.',
        en: 'Past about ten options, or when people know what they want, use Combobox instead.',
        es: 'Con más de unas diez opciones, o cuando las personas saben lo que buscan, usa Combobox.',
      },
    ],
    baseUi: 'select',
  },
  {
    slug: 'combobox',
    name: 'Combobox',
    category: 'Selection',
    description: {
      pt: 'Um select em que dá para digitar. Filtra enquanto você digita, com seleção única ou múltipla.',
      en: 'A select you can type into. Filters as you type, with single or multiple selection.',
      es: 'Un select en el que puedes escribir. Filtra mientras escribes, con selección única o múltiple.',
    },
    demos: [
      { name: 'combobox' },
      {
        name: 'combobox-multiple',
        title: { pt: 'Múltiplo com chips', en: 'Multiple with chips', es: 'Múltiple con chips' },
        description: {
          pt: 'Os valores selecionados viram chips dentro do campo.',
          en: 'Selected values become chips inside the field.',
          es: 'Los valores seleccionados se convierten en chips dentro del campo.',
        },
      },
    ],
    api: [
      {
        name: 'Combobox',
        props: [
          {
            name: 'items',
            type: 'Item[]',
            description: {
              pt: 'Objetos no formato { value, label } funcionam sem configuração extra.',
              en: 'Objects shaped { value, label } work with no extra setup.',
              es: 'Los objetos con la forma { value, label } funcionan sin configuración adicional.',
            },
          },
          {
            name: 'multiple',
            type: 'boolean',
            description: {
              pt: 'Seleciona vários itens.',
              en: 'Select several items.',
              es: 'Selecciona varios elementos.',
            },
          },
          {
            name: 'value / defaultValue',
            type: 'Item | Item[]',
            description: {
              pt: 'O item ou os itens selecionados.',
              en: 'The selected item or items.',
              es: 'El elemento o los elementos seleccionados.',
            },
          },
          {
            name: 'onValueChange',
            type: '(value) => void',
            description: {
              pt: 'Chamado quando a seleção muda.',
              en: 'Called when the selection changes.',
              es: 'Se llama cuando cambia la selección.',
            },
          },
        ],
      },
      {
        name: 'ComboboxInput',
        props: [
          size,
          {
            name: 'clearable',
            type: 'boolean',
            default: 'true',
            description: {
              pt: 'Mostra um botão que limpa a seleção.',
              en: 'Show a button that clears the selection.',
              es: 'Muestra un botón que borra la selección.',
            },
          },
          {
            name: 'start',
            type: 'ReactNode',
            description: {
              pt: 'Conteúdo antes do texto.',
              en: 'Content before the text.',
              es: 'Contenido antes del texto.',
            },
          },
        ],
      },
      {
        name: 'ComboboxChips',
        props: [
          {
            name: 'getLabel',
            type: '(item: Item) => string',
            description: { pt: 'Label de cada chip.', en: 'Label for each chip.', es: 'Etiqueta de cada chip.' },
          },
          {
            name: 'getKey',
            type: '(item: Item) => Key',
            description: {
              pt: 'Key do React para cada chip. Por padrão, usa o label.',
              en: 'React key for each chip. Defaults to the label.',
              es: 'Key de React para cada chip. Por defecto, usa la etiqueta.',
            },
          },
          {
            name: 'placeholder',
            type: 'string',
            description: {
              pt: 'Exibido enquanto nada está selecionado.',
              en: 'Shown while nothing is selected.',
              es: 'Se muestra mientras no hay nada seleccionado.',
            },
          },
        ],
      },
      {
        name: 'ComboboxContent',
        props: [
          {
            name: 'empty',
            type: 'ReactNode',
            description: {
              pt: 'Exibido quando nada corresponde. Por padrão, uma mensagem traduzida.',
              en: 'Shown when nothing matches. Defaults to a localized message.',
              es: 'Se muestra cuando no hay coincidencias. Por defecto, un mensaje traducido.',
            },
          },
          ...positioning,
        ],
      },
    ],
    keyboard: [
      {
        keys: ['↑', '↓'],
        action: { pt: 'Navegar pelos resultados', en: 'Move through results', es: 'Recorrer los resultados' },
      },
      { keys: ['Enter'], action: { pt: 'Selecionar', en: 'Select', es: 'Seleccionar' } },
      {
        keys: ['Backspace'],
        action: { pt: 'Remover o último chip', en: 'Remove the last chip', es: 'Quitar el último chip' },
      },
      { keys: ['Esc'], action: { pt: 'Fechar e, depois, limpar', en: 'Close, then clear', es: 'Cerrar y luego borrar' } },
    ],
    baseUi: 'combobox',
  },
  {
    slug: 'date-picker',
    name: 'Date Picker',
    category: 'Dates',
    description: {
      pt: 'Um campo de data em que dá para digitar, com calendário e atalhos para as datas mais escolhidas.',
      en: 'A date field you can type into, with a calendar and shortcuts for the dates people pick most.',
      es: 'Un campo de fecha en el que puedes escribir, con un calendario y atajos para las fechas más elegidas.',
    },
    demos: [
      { name: 'date-picker' },
      {
        name: 'date-range-picker',
        title: { pt: 'Intervalo', en: 'Range', es: 'Rango' },
        description: {
          pt: 'Dois meses lado a lado, com presets para períodos de relatório comuns.',
          en: 'Two months side by side, with presets for common reporting periods.',
          es: 'Dos meses uno al lado del otro, con presets para periodos de reporte comunes.',
        },
      },
    ],
    api: [
      {
        name: 'DatePicker',
        props: [
          {
            name: 'value / defaultValue',
            type: 'Date | null',
            description: { pt: 'O dia selecionado.', en: 'The selected day.', es: 'El día seleccionado.' },
          },
          {
            name: 'onValueChange',
            type: '(date: Date | null) => void',
            description: {
              pt: 'Chamado com uma data válida, ou null ao limpar.',
              en: 'Called with a valid date, or null when cleared.',
              es: 'Se llama con una fecha válida, o null al borrar.',
            },
          },
          {
            name: 'min / max',
            type: 'Date',
            description: {
              pt: 'Primeiro e último dia selecionáveis.',
              en: 'Earliest and latest selectable day.',
              es: 'Primer y último día seleccionables.',
            },
          },
          {
            name: 'isDateDisabled',
            type: '(date: Date) => boolean',
            description: {
              pt: 'Bloqueia dias específicos.',
              en: 'Block specific days.',
              es: 'Bloquea días específicos.',
            },
          },
          {
            name: 'presets',
            type: 'boolean | DatePreset[]',
            description: {
              pt: 'true mostra Hoje, Amanhã e Em uma semana.',
              en: 'true gives Today, Tomorrow and In a week.',
              es: 'true muestra Hoy, Mañana y En una semana.',
            },
          },
          {
            name: 'clearable',
            type: 'boolean',
            default: 'true',
            description: {
              pt: 'Mostra um botão de limpar quando há uma data.',
              en: 'Show a clear button when a date is set.',
              es: 'Muestra un botón para borrar cuando hay una fecha.',
            },
          },
          {
            name: 'name',
            type: 'string',
            description: {
              pt: 'Envia a data como yyyy-MM-dd em um formulário.',
              en: 'Submits the date as yyyy-MM-dd in a form.',
              es: 'Envía la fecha como yyyy-MM-dd en un formulario.',
            },
          },
          size,
        ],
      },
      {
        name: 'DateRangePicker',
        props: [
          {
            name: 'value / defaultValue',
            type: '{ from: Date; to: Date } | null',
            description: { pt: 'O intervalo selecionado.', en: 'The selected range.', es: 'El rango seleccionado.' },
          },
          {
            name: 'onValueChange',
            type: '(range: DateRange | null) => void',
            description: {
              pt: 'Chamado quando as duas pontas estão definidas.',
              en: 'Called when both ends are set.',
              es: 'Se llama cuando ambos extremos están definidos.',
            },
          },
          {
            name: 'presets',
            type: 'boolean | DateRangePreset[]',
            description: {
              pt: 'true mostra Últimos 7 dias, Últimos 30 dias, Este mês e Mês passado.',
              en: 'true gives Last 7 days, Last 30 days, This month and Last month.',
              es: 'true muestra Últimos 7 días, Últimos 30 días, Este mes y Mes pasado.',
            },
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ['0-9'],
        action: {
          pt: 'Digitar a data. Os separadores são adicionados automaticamente',
          en: 'Type the date. Separators are added for you',
          es: 'Escribir la fecha. Los separadores se agregan automáticamente',
        },
      },
      {
        keys: ['↓'],
        action: {
          pt: 'Abrir o calendário a partir do campo',
          en: 'Open the calendar from the field',
          es: 'Abrir el calendario desde el campo',
        },
      },
      {
        keys: ['Enter'],
        action: { pt: 'Confirmar a data digitada', en: 'Accept the typed date', es: 'Confirmar la fecha escrita' },
      },
      {
        keys: ['Esc'],
        action: { pt: 'Fechar o calendário', en: 'Close the calendar', es: 'Cerrar el calendario' },
      },
    ],
    notes: [
      {
        pt: 'O padrão de digitação segue o locale: mm/dd/yyyy em en-US, dd/mm/yyyy em pt-BR e es.',
        en: 'The typing pattern follows the locale: mm/dd/yyyy in en-US, dd/mm/yyyy in pt-BR and es.',
        es: 'El patrón de escritura sigue el locale: mm/dd/yyyy en en-US, dd/mm/yyyy en pt-BR y es.',
      },
      {
        pt: 'Uma data inválida ou fora do intervalo nunca é emitida. O campo restaura o último valor válido ao perder o foco.',
        en: 'An invalid or out-of-range date is never emitted. The field restores the last valid value on blur.',
        es: 'Una fecha inválida o fuera de rango nunca se emite. El campo restaura el último valor válido al perder el foco.',
      },
    ],
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    category: 'Dates',
    description: {
      pt: 'Uma grade mensal para escolher um dia ou um intervalo, com saltos de mês e ano.',
      en: 'A month grid for picking a day or a range, with month and year jumps.',
      es: 'Una cuadrícula mensual para elegir un día o un rango, con saltos de mes y año.',
    },
    demos: [
      { name: 'calendar' },
      {
        name: 'calendar-range',
        title: {
          pt: 'Intervalo com dias bloqueados',
          en: 'Range with blocked days',
          es: 'Rango con días bloqueados',
        },
        description: {
          pt: 'Dias passados e fins de semana ficam desabilitados.',
          en: 'Past days and weekends are disabled.',
          es: 'Los días pasados y los fines de semana están deshabilitados.',
        },
      },
    ],
    api: [
      {
        name: 'Calendar',
        props: [
          {
            name: 'mode',
            type: "'single' | 'range'",
            default: "'single'",
            description: {
              pt: 'Escolhe um dia ou um intervalo.',
              en: 'Pick one day or a range.',
              es: 'Elige un día o un rango.',
            },
          },
          {
            name: 'value / defaultValue',
            type: 'Date | CalendarRange | null',
            description: { pt: 'A seleção.', en: 'The selection.', es: 'La selección.' },
          },
          {
            name: 'onValueChange',
            type: '(value) => void',
            description: {
              pt: 'Chamado a cada escolha.',
              en: 'Called on every pick.',
              es: 'Se llama en cada selección.',
            },
          },
          {
            name: 'month / onMonthChange',
            type: 'Date',
            description: {
              pt: 'Controla o mês visível.',
              en: 'Control the visible month.',
              es: 'Controla el mes visible.',
            },
          },
          {
            name: 'min / max',
            type: 'Date',
            description: {
              pt: 'Primeiro e último dia selecionáveis.',
              en: 'Earliest and latest selectable day.',
              es: 'Primer y último día seleccionables.',
            },
          },
          {
            name: 'isDateDisabled',
            type: '(date: Date) => boolean',
            description: {
              pt: 'Bloqueia dias específicos.',
              en: 'Block specific days.',
              es: 'Bloquea días específicos.',
            },
          },
          {
            name: 'numberOfMonths',
            type: '1 | 2',
            default: '1',
            description: {
              pt: 'Meses exibidos lado a lado.',
              en: 'Months shown side by side.',
              es: 'Meses que se muestran uno al lado del otro.',
            },
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ['←', '→', '↑', '↓'],
        action: { pt: 'Mover por dia ou semana', en: 'Move by day or week', es: 'Moverse por día o semana' },
      },
      {
        keys: ['PageUp', 'PageDown'],
        action: { pt: 'Mês anterior ou seguinte', en: 'Previous or next month', es: 'Mes anterior o siguiente' },
      },
      { keys: ['Shift', 'PageUp'], action: { pt: 'Ano anterior', en: 'Previous year', es: 'Año anterior' } },
      {
        keys: ['Home', 'End'],
        action: { pt: 'Início ou fim da semana', en: 'Start or end of the week', es: 'Inicio o fin de la semana' },
      },
      {
        keys: ['Enter', 'Space'],
        action: { pt: 'Selecionar o dia em foco', en: 'Select the focused day', es: 'Seleccionar el día enfocado' },
      },
    ],
    notes: [
      {
        pt: 'O primeiro dia da semana e os nomes dos meses vêm do locale.',
        en: 'Week start and month names come from the locale.',
        es: 'El primer día de la semana y los nombres de los meses vienen del locale.',
      },
    ],
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    category: 'Overlays',
    description: {
      pt: 'Uma tarefa focada em uma janela acima da página.',
      en: 'A focused task in a window above the page.',
      es: 'Una tarea enfocada en una ventana sobre la página.',
    },
    demos: [{ name: 'dialog' },
      { name: 'dialog-form', title: { pt: 'Com formulário', en: 'With a form', es: 'Con formulario' }, description: { pt: 'O botão mostra o envio e o diálogo fecha só quando termina.', en: 'The button shows the save in progress and the dialog closes only when it is done.', es: 'El botón muestra el envío y el diálogo se cierra solo al terminar.' } },
    ],
    api: [
      {
        name: 'DialogContent',
        props: [
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg' | 'xl'",
            default: "'md'",
            description: { pt: 'Largura máxima.', en: 'Maximum width.', es: 'Ancho máximo.' },
          },
          {
            name: 'showClose',
            type: 'boolean',
            default: 'true',
            description: {
              pt: 'Mostra o botão de fechar no canto.',
              en: 'Show the corner close button.',
              es: 'Muestra el botón de cerrar en la esquina.',
            },
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['Esc'], action: { pt: 'Fechar', en: 'Close', es: 'Cerrar' } },
      {
        keys: ['Tab'],
        action: {
          pt: 'Alternar o foco dentro do diálogo',
          en: 'Cycle focus inside the dialog',
          es: 'Recorrer el foco dentro del diálogo',
        },
      },
    ],
    notes: [
      {
        pt: 'O foco entra no diálogo ao abrir e volta para o gatilho ao fechar.',
        en: 'Focus moves into the dialog on open and returns to the trigger on close.',
        es: 'El foco pasa al diálogo al abrir y vuelve al disparador al cerrar.',
      },
    ],
    baseUi: 'dialog',
  },
  {
    slug: 'alert-dialog',
    name: 'Alert Dialog',
    category: 'Overlays',
    description: {
      pt: 'Um diálogo que precisa ser respondido. Para ações que não podem ser desfeitas.',
      en: 'A dialog that must be answered. For actions that cannot be undone.',
      es: 'Un diálogo que se debe responder. Para acciones que no se pueden deshacer.',
    },
    demos: [{ name: 'alert-dialog' }],
    notes: [
      { pt: 'Clicar fora não o fecha.', en: 'Clicking outside does not close it.', es: 'Hacer clic afuera no lo cierra.' },
      {
        pt: 'Nomeie os botões pelo que eles fazem: "Excluir link" e "Manter link", não "Sim" e "Não".',
        en: 'Name the buttons after what they do: "Delete link" and "Keep link", not "Yes" and "No".',
        es: 'Nombra los botones según lo que hacen: "Eliminar enlace" y "Conservar enlace", no "Sí" y "No".',
      },
    ],
    baseUi: 'alert-dialog',
  },
  {
    slug: 'sheet',
    name: 'Sheet',
    category: 'Overlays',
    description: {
      pt: 'Um painel que desliza a partir de uma borda. Bom para editar sem sair da página.',
      en: 'A panel that slides in from an edge. Good for editing without leaving the page.',
      es: 'Un panel que se desliza desde un borde. Útil para editar sin salir de la página.',
    },
    demos: [{ name: 'sheet' }],
    api: [
      {
        name: 'SheetContent',
        props: [
          {
            name: 'side',
            type: "'top' | 'right' | 'bottom' | 'left'",
            default: "'right'",
            description: {
              pt: 'A borda de onde ele desliza.',
              en: 'The edge it slides from.',
              es: 'El borde desde el que se desliza.',
            },
          },
          {
            name: 'showClose',
            type: 'boolean',
            default: 'true',
            description: {
              pt: 'Mostra o botão de fechar no canto.',
              en: 'Show the corner close button.',
              es: 'Muestra el botón de cerrar en la esquina.',
            },
          },
        ],
      },
    ],
    baseUi: 'dialog',
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: 'Overlays',
    description: {
      pt: 'Conteúdo flutuante ancorado a um gatilho, para formulários pequenos e detalhes extras.',
      en: 'Floating content anchored to a trigger, for small forms and extra detail.',
      es: 'Contenido flotante anclado a un disparador, para formularios pequeños y detalles adicionales.',
    },
    demos: [{ name: 'popover' }],
    api: [
      {
        name: 'PopoverContent',
        props: [
          ...positioning,
          {
            name: 'anchor',
            type: 'Element | RefObject',
            description: {
              pt: 'Posiciona em relação a outro elemento.',
              en: 'Position against another element.',
              es: 'Posiciona respecto a otro elemento.',
            },
          },
        ],
      },
    ],
    baseUi: 'popover',
  },
  {
    slug: 'command',
    name: 'Command',
    category: 'Overlays',
    description: { pt: 'Uma lista de ações que se filtra digitando, em um painel ou em um diálogo.', en: 'A list of actions you filter by typing, in a panel or in a dialog.', es: 'Una lista de acciones que se filtra al escribir, en un panel o en un diálogo.' },
    demos: [
      { name: 'command' },
      { name: 'command-dialog', title: { pt: 'Em diálogo', en: 'In a dialog', es: 'En un diálogo' }, description: { pt: 'Abre com o atalho de qualquer lugar da página. A busca deste site é um CommandDialog.', en: 'Opens with its shortcut from anywhere on the page. The search on this site is a CommandDialog.', es: 'Se abre con su atajo desde cualquier lugar de la página. La búsqueda de este sitio es un CommandDialog.' } },
    ],
    api: [
      { name: 'Command', props: [
        { name: 'groups', type: "CommandGroup[]", description: { pt: 'Grupos com label e items. Cada item tem value, label e onSelect.', en: 'Groups with a label and items. Each item has a value, a label and onSelect.', es: 'Grupos con label e items. Cada item tiene value, label y onSelect.' } },
        { name: 'placeholder', type: "string", description: { pt: 'Texto do campo.', en: 'Field text.', es: 'Texto del campo.' } },
        { name: 'empty', type: "ReactNode", description: { pt: 'Aparece quando nada corresponde.', en: 'Shown when nothing matches.', es: 'Aparece cuando nada coincide.' } },
      ] },
      { name: 'CommandDialog', extends: 'Command', props: [
        { name: 'open, onOpenChange', type: "boolean, (open: boolean) => void", description: { pt: 'Estado do diálogo.', en: 'State of the dialog.', es: 'Estado del diálogo.' } },
        { name: 'shortcut', type: "string | null", default: "'k'", description: { pt: 'Tecla usada com Ctrl ou ⌘. null desliga.', en: 'Key pressed with Ctrl or ⌘. null turns it off.', es: 'Tecla usada con Ctrl o ⌘. null la desactiva.' } },
      ] },
    ],
    keyboard: [
      { keys: ['↑', '↓'], action: { pt: 'Move entre os itens.', en: 'Moves between items.', es: 'Mueve entre los elementos.' } },
      { keys: ['Enter'], action: { pt: 'Executa o item destacado.', en: 'Runs the highlighted item.', es: 'Ejecuta el elemento resaltado.' } },
      { keys: ['Esc'], action: { pt: 'Fecha o diálogo.', en: 'Closes the dialog.', es: 'Cierra el diálogo.' } },
    ],
    notes: [
      { pt: 'Abre sem animação. Quem usa um menu desses dezenas de vezes por dia não deve esperar por ele.', en: 'It opens without motion. People use a menu like this dozens of times a day and should not wait for it.', es: 'Se abre sin animación. Quien usa un menú así decenas de veces al día no debería esperarlo.' },
    ],
    baseUi: 'autocomplete',
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Overlays',
    description: {
      pt: 'Um label curto exibido no hover e no foco.',
      en: 'A short label shown on hover and focus.',
      es: 'Una etiqueta corta que se muestra al pasar el cursor y al enfocar.',
    },
    demos: [{ name: 'tooltip' }],
    api: [{ name: 'TooltipContent', props: positioning }],
    notes: [
      {
        pt: 'Tooltips não aparecem em telas de toque. Nunca coloque ali informações de que as pessoas precisam.',
        en: 'Tooltips do not appear on touch screens. Never put information there that people need.',
        es: 'Los tooltips no aparecen en pantallas táctiles. Nunca pongas ahí información que las personas necesitan.',
      },
      {
        pt: 'Envolva o app em TooltipProvider para que tooltips vizinhos abram sem atraso.',
        en: 'Wrap your app in TooltipProvider so neighbouring tooltips open without delay.',
        es: 'Envuelve tu app en TooltipProvider para que los tooltips vecinos se abran sin demora.',
      },
    ],
    baseUi: 'tooltip',
  },
  {
    slug: 'dropdown-menu',
    name: 'Dropdown Menu',
    category: 'Overlays',
    description: {
      pt: 'Uma lista de ações atrás de um botão, com itens de checkbox, itens de radio e submenus.',
      en: 'A list of actions behind a button, with checkbox items, radio items and submenus.',
      es: 'Una lista de acciones detrás de un botón, con elementos de checkbox, elementos de radio y submenús.',
    },
    demos: [{ name: 'dropdown-menu' }],
    api: [
      {
        name: 'DropdownMenuItem',
        props: [
          {
            name: 'destructive',
            type: 'boolean',
            description: {
              pt: 'Estiliza como uma ação perigosa.',
              en: 'Style as a dangerous action.',
              es: 'Le da estilo de acción peligrosa.',
            },
          },
        ],
      },
      { name: 'DropdownMenuContent', props: positioning },
    ],
    keyboard: [
      { keys: ['↑', '↓'], action: { pt: 'Mover', en: 'Move', es: 'Moverse' } },
      { keys: ['→'], action: { pt: 'Abrir um submenu', en: 'Open a submenu', es: 'Abrir un submenú' } },
      {
        keys: ['A-Z'],
        action: {
          pt: 'Ir para um item digitando',
          en: 'Jump to an item by typing',
          es: 'Saltar a un elemento escribiendo',
        },
      },
      { keys: ['Esc'], action: { pt: 'Fechar', en: 'Close', es: 'Cerrar' } },
    ],
    notes: [
      {
        pt: 'DropdownMenuLabel precisa ficar dentro de um DropdownMenuGroup, para que o grupo seja anunciado com o nome.',
        en: 'DropdownMenuLabel must sit inside a DropdownMenuGroup, so the group is announced with its name.',
        es: 'DropdownMenuLabel debe ir dentro de un DropdownMenuGroup, para que el grupo se anuncie con su nombre.',
      },
    ],
    baseUi: 'menu',
  },
  {
    slug: 'context-menu',
    name: 'Context Menu',
    category: 'Overlays',
    description: { pt: 'Ações do item sob o cursor, com o botão direito ou um toque longo.', en: 'Actions for the item under the pointer, on right-click or a long press.', es: 'Acciones del elemento bajo el cursor, con clic derecho o toque prolongado.' },
    demos: [
      { name: 'context-menu' },
    ],
    notes: [
      { pt: 'Ninguém descobre um menu desses sozinho. Ofereça as mesmas ações em um lugar visível, como um Dropdown Menu.', en: 'Nobody finds this menu by accident. Offer the same actions somewhere visible, such as a Dropdown Menu.', es: 'Nadie descubre este menú por casualidad. Ofrece las mismas acciones en un lugar visible, como un Dropdown Menu.' },
      { pt: 'Os itens são os mesmos do Dropdown Menu, com outro prefixo.', en: 'Items are the ones from Dropdown Menu under another prefix.', es: 'Los elementos son los de Dropdown Menu, con otro prefijo.' },
    ],
    baseUi: 'context-menu',
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    description: {
      pt: 'Alterna entre visões da mesma coisa. O indicador desliza até a aba ativa.',
      en: 'Switch between views of the same thing. The indicator slides to the active tab.',
      es: 'Alterna entre vistas de lo mismo. El indicador se desliza hasta la pestaña activa.',
    },
    demos: [
      { name: 'tabs' },
      {
        name: 'tabs-pill',
        title: { pt: 'Pill', en: 'Pill', es: 'Pill' },
        description: {
          pt: 'Para trocar uma visão no lugar, como um período de tempo.',
          en: 'For switching a view in place, such as a time range.',
          es: 'Para cambiar una vista en el lugar, como un rango de tiempo.',
        },
      },
    ],
    api: [
      {
        name: 'TabsList',
        props: [
          {
            name: 'variant',
            type: "'line' | 'pill'",
            default: "'line'",
            description: {
              pt: 'Sublinhado para seções de página, pill para troca no lugar.',
              en: 'Underline for page sections, pill for in-place switching.',
              es: 'Subrayado para secciones de página, pill para cambiar en el lugar.',
            },
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['←', '→'], action: { pt: 'Mover entre as abas', en: 'Move between tabs', es: 'Moverse entre pestañas' } },
      {
        keys: ['Home', 'End'],
        action: { pt: 'Primeira ou última aba', en: 'First or last tab', es: 'Primera o última pestaña' },
      },
    ],
    baseUi: 'tabs',
  },
  {
    slug: 'sidebar',
    name: 'Sidebar',
    category: 'Navigation',
    description: { pt: 'Navegação lateral do aplicativo. Em telas pequenas vira um painel que desliza.', en: 'Side navigation for an app. On small screens it becomes a sliding sheet.', es: 'Navegación lateral de la aplicación. En pantallas pequeñas pasa a ser un panel deslizante.' },
    demos: [
      { name: 'sidebar' },
    ],
    api: [
      { name: 'Sidebar', extends: 'aside', props: [
        { name: 'label', type: "string", description: { pt: 'Nome do painel no celular, para leitores de tela.', en: 'Names the sheet on phones for screen readers.', es: 'Nombre del panel en el móvil, para lectores de pantalla.' } },
      ] },
      { name: 'SidebarItem', extends: 'a', props: [
        { name: 'active', type: "boolean", default: "false", description: { pt: 'Marca a página atual com aria-current.', en: 'Marks the current page with aria-current.', es: 'Marca la página actual con aria-current.' } },
        { name: 'icon', type: "ReactNode", description: { pt: 'Ícone à esquerda.', en: 'Icon on the left.', es: 'Ícono a la izquierda.' } },
        { name: 'badge', type: "ReactNode", description: { pt: 'Contagem ou status à direita.', en: 'Count or status on the right.', es: 'Conteo o estado a la derecha.' } },
        { name: 'render', type: "ReactElement", description: { pt: 'O link do seu roteador.', en: 'The link from your router.', es: 'El enlace de tu router.' } },
      ] },
    ],
    notes: [
      { pt: 'SidebarTrigger só aparece quando a lateral está recolhida. Coloque no cabeçalho da página.', en: 'SidebarTrigger only shows while the sidebar is collapsed. Put it in the page header.', es: 'SidebarTrigger solo aparece cuando la barra está plegada. Colócalo en el encabezado de la página.' },
    ],
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'Navigation',
    description: {
      pt: 'Mostra onde uma página fica na hierarquia.',
      en: 'Shows where a page sits in the hierarchy.',
      es: 'Muestra dónde se ubica una página en la jerarquía.',
    },
    demos: [{ name: 'breadcrumb' }],
    notes: [
      {
        pt: 'A página atual é marcada com aria-current e não é um link.',
        en: 'The current page is marked with aria-current and is not a link.',
        es: 'La página actual se marca con aria-current y no es un enlace.',
      },
    ],
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    category: 'Navigation',
    description: {
      pt: 'Números de página que se recolhem em reticências, para o controle manter uma largura estável.',
      en: 'Page numbers that collapse into ellipses, so the control keeps a steady width.',
      es: 'Números de página que se contraen en puntos suspensivos, para que el control mantenga un ancho estable.',
    },
    demos: [{ name: 'pagination' }],
    api: [
      {
        name: 'Pagination',
        extends: 'nav',
        props: [
          {
            name: 'page',
            type: 'number',
            description: {
              pt: 'Página atual, começando em 1.',
              en: 'Current page, starting at 1.',
              es: 'Página actual, empezando en 1.',
            },
          },
          {
            name: 'pageCount',
            type: 'number',
            description: {
              pt: 'Número total de páginas.',
              en: 'Total number of pages.',
              es: 'Número total de páginas.',
            },
          },
          {
            name: 'onPageChange',
            type: '(page: number) => void',
            description: {
              pt: 'Chamado com a página a exibir.',
              en: 'Called with the page to show.',
              es: 'Se llama con la página que se debe mostrar.',
            },
          },
          {
            name: 'siblingCount',
            type: 'number',
            default: '1',
            description: {
              pt: 'Páginas exibidas de cada lado da atual.',
              en: 'Pages shown on each side of the current one.',
              es: 'Páginas que se muestran a cada lado de la actual.',
            },
          },
        ],
      },
    ],
    notes: [
      {
        pt: 'getPaginationRange também é exportado, caso você precise da lista de páginas para o seu próprio markup.',
        en: 'getPaginationRange is exported too, if you need the page list for your own markup.',
        es: 'getPaginationRange también se exporta, por si necesitas la lista de páginas para tu propio markup.',
      },
    ],
  },
  {
    slug: 'stepper',
    name: 'Stepper',
    category: 'Navigation',
    description: { pt: 'Mostra em que ponto a pessoa está de um processo com ordem fixa.', en: 'Shows where someone is in a process with a fixed order.', es: 'Muestra en qué punto está la persona de un proceso con orden fijo.' },
    demos: [
      { name: 'stepper' },
      { name: 'stepper-vertical', title: { pt: 'Vertical', en: 'Vertical', es: 'Vertical' }, description: { pt: 'Bom para histórico e acompanhamento, com um detalhe em cada etapa.', en: 'Good for history and tracking, with a detail on each step.', es: 'Bueno para historial y seguimiento, con un detalle en cada paso.' } },
    ],
    api: [
      { name: 'Stepper', extends: 'ol', props: [
        { name: 'steps', type: "{ title, description? }[]", description: { pt: 'As etapas, em ordem.', en: 'The steps, in order.', es: 'Los pasos, en orden.' } },
        { name: 'current', type: "number", description: { pt: 'Índice da etapa atual. Use steps.length quando tudo terminou.', en: 'Index of the current step. Pass steps.length when all are done.', es: 'Índice del paso actual. Usa steps.length cuando todo terminó.' } },
        { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: { pt: 'Direção.', en: 'Direction.', es: 'Dirección.' } },
      ] },
    ],
    notes: [
      { pt: 'Ele só mostra o progresso. Os botões Voltar e Próximo ficam junto do formulário.', en: 'It only shows progress. Keep Back and Next next to the form.', es: 'Solo muestra el progreso. Los botones Atrás y Siguiente van junto al formulario.' },
    ],
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: 'Navigation',
    description: {
      pt: 'Seções empilhadas que abrem uma por vez, ou várias com multiple.',
      en: 'Stacked sections that open one at a time, or several with multiple.',
      es: 'Secciones apiladas que se abren una a la vez, o varias con multiple.',
    },
    demos: [{ name: 'accordion' }],
    keyboard: [
      { keys: ['Space', 'Enter'], action: { pt: 'Abrir ou fechar', en: 'Open or close', es: 'Abrir o cerrar' } },
      {
        keys: ['↑', '↓'],
        action: { pt: 'Mover entre os cabeçalhos', en: 'Move between headers', es: 'Moverse entre los encabezados' },
      },
    ],
    baseUi: 'accordion',
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: 'Feedback',
    description: {
      pt: 'Uma mensagem breve sobre algo que acabou de acontecer. Chame de qualquer lugar.',
      en: 'A brief message about something that just happened. Call it from anywhere.',
      es: 'Un mensaje breve sobre algo que acaba de pasar. Llámalo desde cualquier lugar.',
    },
    demos: [
      { name: 'toast' },
      {
        name: 'toast-promise',
        title: { pt: 'Acompanhando uma promise', en: 'Following a promise', es: 'Siguiendo una promesa' },
      },
    ],
    api: [
      {
        name: 'toast(title, options)',
        props: [
          {
            name: 'description',
            type: 'ReactNode',
            description: {
              pt: 'Uma segunda linha com detalhes.',
              en: 'A second line with detail.',
              es: 'Una segunda línea con detalles.',
            },
          },
          {
            name: 'timeout',
            type: 'number',
            description: {
              pt: 'Milissegundos até fechar. 0 mantém aberto.',
              en: 'Milliseconds before it closes. 0 keeps it open.',
              es: 'Milisegundos antes de cerrarse. 0 lo mantiene abierto.',
            },
          },
          {
            name: 'type',
            type: "'success' | 'error' | 'warning' | 'info' | 'loading'",
            description: {
              pt: 'Ou use toast.success, toast.error e assim por diante.',
              en: 'Or use toast.success, toast.error and so on.',
              es: 'O usa toast.success, toast.error y así sucesivamente.',
            },
          },
        ],
      },
      {
        name: 'Toaster',
        props: [
          {
            name: 'timeout',
            type: 'number',
            default: '5000',
            description: {
              pt: 'Duração padrão de um toast.',
              en: 'Default lifetime of a toast.',
              es: 'Duración predeterminada de un toast.',
            },
          },
          {
            name: 'limit',
            type: 'number',
            default: '3',
            description: {
              pt: 'Máximo de toasts visíveis ao mesmo tempo.',
              en: 'Most toasts visible at once.',
              es: 'Máximo de toasts visibles a la vez.',
            },
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ['F6'],
        action: {
          pt: 'Mover o foco para a região dos toasts',
          en: 'Move focus to the toast region',
          es: 'Mover el foco a la región de toasts',
        },
      },
    ],
    notes: [
      {
        pt: 'Renderize um único Toaster perto da raiz do app.',
        en: 'Render one Toaster near the root of your app.',
        es: 'Renderiza un solo Toaster cerca de la raíz de tu app.',
      },
      {
        pt: 'Os toasts pausam no hover ou no foco e podem ser dispensados deslizando.',
        en: 'Toasts pause while hovered or focused, and can be swiped away.',
        es: 'Los toasts se pausan al pasar el cursor o al enfocarlos, y se pueden descartar deslizando.',
      },
      {
        pt: 'Não use um toast para erros que o usuário precisa corrigir. Coloque esses erros ao lado do campo.',
        en: 'Do not use a toast for errors the user must fix. Put those next to the field.',
        es: 'No uses un toast para errores que el usuario debe corregir. Ponlos junto al campo.',
      },
    ],
    baseUi: 'toast',
  },
  {
    slug: 'alert',
    name: 'Alert',
    category: 'Feedback',
    description: {
      pt: 'Uma mensagem inline que permanece na página.',
      en: 'An inline message that stays on the page.',
      es: 'Un mensaje en línea que permanece en la página.',
    },
    demos: [{ name: 'alert' }],
    api: [
      {
        name: 'Alert',
        extends: 'div',
        props: [
          {
            name: 'variant',
            type: "'neutral' | 'info' | 'success' | 'warning' | 'destructive'",
            default: "'neutral'",
            description: {
              pt: 'Significado da mensagem.',
              en: 'Meaning of the message.',
              es: 'Significado del mensaje.',
            },
          },
        ],
      },
    ],
    notes: [
      {
        pt: 'Alertas warning e destructive são anunciados na hora pelos leitores de tela. Os outros esperam a vez.',
        en: 'Warning and destructive alerts are announced at once by screen readers. The others wait their turn.',
        es: 'Los lectores de pantalla anuncian de inmediato las alertas warning y destructive. Las demás esperan su turno.',
      },
    ],
  },
  {
    slug: 'progress',
    name: 'Progress',
    category: 'Feedback',
    description: {
      pt: 'Quanto de uma tarefa já foi feito. Passe null para trabalhos sem duração conhecida.',
      en: 'How far along a task is. Pass null for work with no known length.',
      es: 'Cuánto avanzó una tarea. Pasa null para trabajos sin duración conocida.',
    },
    demos: [{ name: 'progress' }],
    api: [
      {
        name: 'Progress',
        props: [
          {
            name: 'value',
            type: 'number | null',
            description: {
              pt: 'De 0 a 100. null anima uma barra indeterminada.',
              en: 'From 0 to 100. null animates an indeterminate bar.',
              es: 'De 0 a 100. null anima una barra indeterminada.',
            },
          },
        ],
      },
    ],
    baseUi: 'progress',
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    category: 'Feedback',
    description: {
      pt: 'Um pequeno sinal de que algo está em andamento.',
      en: 'A small sign that something is in flight.',
      es: 'Una pequeña señal de que algo está en curso.',
    },
    demos: [{ name: 'spinner' }],
    api: [
      {
        name: 'Spinner',
        extends: 'svg',
        props: [
          {
            name: 'label',
            type: 'string',
            description: {
              pt: 'Nome acessível. Por padrão, "Carregando" traduzido.',
              en: 'Accessible name. Defaults to the localized "Loading".',
              es: 'Nombre accesible. Por defecto, "Cargando" traducido.',
            },
          },
        ],
      },
    ],
    notes: [
      {
        pt: 'Para conteúdo que está carregando, prefira um Skeleton com o formato do resultado.',
        en: 'For content that is loading, prefer a Skeleton shaped like the result.',
        es: 'Para contenido que se está cargando, prefiere un Skeleton con la forma del resultado.',
      },
    ],
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: 'Feedback',
    description: {
      pt: 'Um placeholder com o formato do conteúdo que está chegando.',
      en: 'A placeholder shaped like the content that is on its way.',
      es: 'Un placeholder con la forma del contenido que está por llegar.',
    },
    demos: [{ name: 'skeleton' }],
    notes: [
      {
        pt: 'Defina o tamanho com utilitários. O brilho é desativado para quem prefere movimento reduzido.',
        en: 'Size it with utilities. The shimmer stops for people who prefer reduced motion.',
        es: 'Define el tamaño con utilidades. El brillo se detiene para quienes prefieren movimiento reducido.',
      },
    ],
  },
  {
    slug: 'empty-state',
    name: 'Empty State',
    category: 'Feedback',
    description: {
      pt: 'O que uma lista mostra antes de ter qualquer coisa.',
      en: 'What a list shows before it has anything in it.',
      es: 'Lo que muestra una lista antes de tener algo.',
    },
    demos: [{ name: 'empty-state' }],
    api: [
      {
        name: 'EmptyState',
        extends: 'div',
        props: [
          {
            name: 'icon',
            type: 'ReactNode',
            description: { pt: 'Normalmente um ícone.', en: 'Usually an icon.', es: 'Normalmente un ícono.' },
          },
          {
            name: 'title',
            type: 'ReactNode',
            description: { pt: 'O que está faltando.', en: 'What is missing.', es: 'Lo que falta.' },
          },
          {
            name: 'description',
            type: 'ReactNode',
            description: {
              pt: 'O que vai aparecer aqui e como fazer aparecer.',
              en: 'What will appear here and how to make it appear.',
              es: 'Qué aparecerá aquí y cómo hacer que aparezca.',
            },
          },
          {
            name: 'children',
            type: 'ReactNode',
            description: {
              pt: 'A ação que preenche o espaço.',
              en: 'The action that fills the space.',
              es: 'La acción que llena el espacio.',
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'typography',
    name: 'Typography',
    category: 'Data display',
    description: {
      pt: 'Títulos, texto corrido e pequenas peças inline para teclas e código.',
      en: 'Headings, running text, and small inline pieces for keys and code.',
      es: 'Títulos, texto corrido y pequeñas piezas en línea para teclas y código.',
    },
    demos: [
      { name: 'typography' },
      {
        name: 'typography-scale',
        title: { pt: 'Escala de títulos', en: 'Heading scale', es: 'Escala de títulos' },
        description: {
          pt: 'O elemento e a aparência são definidos separadamente.',
          en: 'The element and the look are set separately.',
          es: 'El elemento y la apariencia se definen por separado.',
        },
      },
    ],
    api: [
      {
        name: 'Heading',
        props: [
          {
            name: 'level',
            type: '1 | 2 | 3 | 4',
            default: '2',
            description: {
              pt: 'O elemento, de h1 a h4. Escolha pela estrutura do documento.',
              en: 'The element, h1 to h4. Pick it for document structure.',
              es: 'El elemento, de h1 a h4. Elígelo según la estructura del documento.',
            },
          },
          {
            name: 'size',
            type: "'display' | 'h1' | 'h2' | 'h3' | 'h4'",
            description: {
              pt: 'A aparência. Por padrão, acompanha o level.',
              en: 'The look. Defaults to match the level.',
              es: 'La apariencia. Por defecto, coincide con level.',
            },
          },
        ],
      },
      {
        name: 'Text',
        props: [
          {
            name: 'size',
            type: "'lg' | 'base' | 'sm' | 'xs'",
            default: "'base'",
            description: { pt: 'Tamanho da fonte.', en: 'Font size.', es: 'Tamaño de fuente.' },
          },
          {
            name: 'tone',
            type: "'default' | 'muted' | 'destructive' | 'success'",
            default: "'default'",
            description: { pt: 'Cor do texto.', en: 'Text color.', es: 'Color del texto.' },
          },
          {
            name: 'as',
            type: "'p' | 'span' | 'div'",
            default: "'p'",
            description: { pt: 'O elemento.', en: 'The element.', es: 'El elemento.' },
          },
        ],
      },
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'Data display',
    description: {
      pt: 'Uma superfície que agrupa conteúdo e ações relacionados.',
      en: 'A surface that groups related content and actions.',
      es: 'Una superficie que agrupa contenido y acciones relacionados.',
    },
    demos: [{ name: 'card' },
      { name: 'card-variants', title: { pt: 'Variantes', en: 'Variants', es: 'Variantes' } },
    ],
    api: [{ name: 'Card', extends: 'div', props: [{ name: 'variant', type: "'plane' | 'outline'", default: "'plane'", description: { pt: 'Plano de outro tom ou só contorno.', en: 'A plane in another tone, or an outline.', es: 'Plano de otro tono o solo contorno.' } }] }],
    notes: [
      {
        pt: 'Use um Card quando o grupo precisar se destacar. Muitas vezes, só o espaçamento basta.',
        en: 'Use a card when the group has to stand apart. Plain spacing is often enough.',
        es: 'Usa un Card cuando el grupo deba destacarse. Muchas veces basta con el espaciado.',
      },
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'Data display',
    description: {
      pt: 'Um pequeno rótulo para status, contagens e categorias.',
      en: 'A small label for status, counts and categories.',
      es: 'Una pequeña etiqueta para estados, conteos y categorías.',
    },
    demos: [{ name: 'badge' },
      { name: 'badge-marker', title: { pt: 'Só o marcador', en: 'Marker only', es: 'Solo el marcador' }, description: { pt: 'Em tabelas longas, o marcador pesa menos que uma etiqueta preenchida em cada linha.', en: 'In long tables a marker weighs less than a filled label on every row.', es: 'En tablas largas, el marcador pesa menos que una etiqueta rellena en cada fila.' } },
    ],
    api: [
      {
        name: 'Badge',
        extends: 'span',
        props: [
          { name: 'marker', type: "boolean", default: "false", description: { pt: 'Troca o fundo por um pequeno quadrado de cor ao lado do texto.', en: 'Swaps the fill for a small square of color next to the text.', es: 'Cambia el fondo por un pequeño cuadrado de color junto al texto.' } },

          {
            name: 'variant',
            type: "'neutral' | 'outline' | 'primary' | 'success' | 'warning' | 'destructive' | 'info'",
            default: "'neutral'",
            description: { pt: 'Significado e peso.', en: 'Meaning and weight.', es: 'Significado y peso.' },
          },
        ],
      },
    ],
    notes: [
      {
        pt: 'A cor nunca é o único sinal. Sempre inclua o status em texto.',
        en: 'Color is never the only signal. Always include the status as text.',
        es: 'El color nunca es la única señal. Incluye siempre el estado como texto.',
      },
    ],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'Data display',
    description: {
      pt: 'Uma pessoa ou um time, exibido como imagem, com iniciais como fallback.',
      en: 'A person or a team, shown as an image with initials as the fallback.',
      es: 'Una persona o un equipo, que se muestra como imagen, con iniciales como alternativa.',
    },
    demos: [{ name: 'avatar' },
      { name: 'avatar-shape', title: { pt: 'Formato', en: 'Shape', es: 'Forma' }, description: { pt: 'O quadrado acompanha o raio do tema. O círculo ajuda a separar pessoas de empresas.', en: 'The square follows the theme radius. The circle helps tell people from companies.', es: 'El cuadrado sigue el radio del tema. El círculo ayuda a separar personas de empresas.' } },
    ],
    api: [
      {
        name: 'Avatar',
        props: [
          { name: 'shape', type: "'square' | 'circle'", default: "'square'", description: { pt: 'Formato.', en: 'Shape.', es: 'Forma.' } },

          {
            name: 'size',
            type: "'sm' | 'md' | 'lg'",
            default: "'md'",
            description: { pt: '28, 36 ou 48 pixels.', en: '28, 36 or 48 pixels.', es: '28, 36 o 48 píxeles.' },
          },
        ],
      },
    ],
    baseUi: 'avatar',
  },
  {
    slug: 'table',
    name: 'Table',
    category: 'Data display',
    description: {
      pt: 'Linhas e colunas de dados, com rolagem lateral em telas pequenas.',
      en: 'Rows and columns of data, scrollable sideways on small screens.',
      es: 'Filas y columnas de datos, con desplazamiento lateral en pantallas pequeñas.',
    },
    demos: [{ name: 'table' },
      { name: 'table-sort', title: { pt: 'Ordenação', en: 'Sorting', es: 'Orden' }, description: { pt: 'O TableHead mostra a direção e define aria-sort. Quem ordena as linhas é você.', en: 'TableHead shows the direction and sets aria-sort. You sort the rows.', es: 'TableHead muestra la dirección y define aria-sort. Tú ordenas las filas.' } },
    ],
    api: [{ name: 'TableHead', extends: 'th', props: [{ name: 'sort', type: "'asc' | 'desc' | 'none'", description: { pt: 'Transforma o cabeçalho em botão de ordenação.', en: 'Turns the header into a sort button.', es: 'Convierte el encabezado en botón de orden.' } }, { name: 'onSort', type: "() => void", description: { pt: 'Roda ao clicar no cabeçalho.', en: 'Runs when the header is clicked.', es: 'Se ejecuta al hacer clic en el encabezado.' } }] }],
    notes: [
      {
        pt: 'Alinhe números à direita. Se os dígitos da sua fonte têm larguras diferentes, some tabular-nums.',
        en: 'Right-align numbers. If the digits in your font have different widths, add tabular-nums.',
        es: 'Alinea los números a la derecha. Si los dígitos de tu fuente tienen anchos distintos, suma tabular-nums.',
      },
    ],
  },
  {
    slug: 'description-list',
    name: 'Description List',
    category: 'Data display',
    description: { pt: 'Fatos sobre uma única coisa, em pares de termo e valor.', en: 'Facts about one thing, as pairs of term and value.', es: 'Datos sobre una sola cosa, en pares de término y valor.' },
    demos: [
      { name: 'description-list' },
      { name: 'description-list-stacked', title: { pt: 'Termo em cima', en: 'Term on top', es: 'Término arriba' } },
    ],
    api: [
      { name: 'DescriptionList', extends: 'dl', props: [
        { name: 'layout', type: "'rows' | 'stacked'", default: "'rows'", description: { pt: 'Termo ao lado do valor ou acima dele.', en: 'Term beside its value or on top of it.', es: 'Término al lado del valor o encima.' } },
      ] },
      { name: 'DescriptionItem', extends: 'div', props: [
        { name: 'term', type: "ReactNode", description: { pt: 'O nome do dado.', en: 'The name of the fact.', es: 'El nombre del dato.' } },
        { name: 'action', type: "ReactNode", description: { pt: 'Um controle à direita, como copiar ou editar.', en: 'A control on the right, such as copy or edit.', es: 'Un control a la derecha, como copiar o editar.' } },
      ] },
    ],
    notes: [
      { pt: 'Para vários itens com os mesmos campos, use Table.', en: 'For many things with the same fields, use Table.', es: 'Para varios elementos con los mismos campos, usa Table.' },
    ],
  },
  {
    slug: 'separator',
    name: 'Separator',
    category: 'Data display',
    description: {
      pt: 'Uma linha fina entre grupos de conteúdo.',
      en: 'A thin line between groups of content.',
      es: 'Una línea delgada entre grupos de contenido.',
    },
    demos: [{ name: 'separator' }],
    api: [
      {
        name: 'Separator',
        props: [
          {
            name: 'orientation',
            type: "'horizontal' | 'vertical'",
            default: "'horizontal'",
            description: { pt: 'Direção da linha.', en: 'Direction of the line.', es: 'Dirección de la línea.' },
          },
        ],
      },
    ],
  },
  {
    slug: 'stat',
    name: 'Stat',
    category: 'Data display',
    description: { pt: 'Um número com seu rótulo e o contexto para entendê-lo.', en: 'A figure with its label and the context to read it.', es: 'Una cifra con su etiqueta y el contexto para entenderla.' },
    demos: [
      { name: 'stat' },
    ],
    api: [
      { name: 'Stat', extends: 'div', props: [
        { name: 'label', type: "ReactNode", description: { pt: 'O que está sendo medido.', en: 'What is being measured.', es: 'Qué se está midiendo.' } },
        { name: 'value', type: "ReactNode", description: { pt: 'O número, já formatado.', en: 'The figure, already formatted.', es: 'La cifra, ya formateada.' } },
        { name: 'hint', type: "ReactNode", description: { pt: 'Comparação, limite ou período.', en: 'A comparison, a limit or a period.', es: 'Comparación, límite o período.' } },
      ] },
      { name: 'StatChange', extends: 'span', props: [
        { name: 'direction', type: "'up' | 'down'", description: { pt: 'Sentido da mudança.', en: 'Which way it moved.', es: 'Sentido del cambio.' } },
        { name: 'tone', type: "'positive' | 'negative' | 'neutral'", default: "'neutral'", description: { pt: 'Se a mudança é boa. Custos caindo são positivos.', en: 'Whether the change is good. Falling costs are positive.', es: 'Si el cambio es bueno. Costos que bajan son positivos.' } },
      ] },
    ],
    notes: [
      { pt: 'Três ou quatro números bastam. Se tudo é destaque, nada é.', en: 'Three or four figures are enough. If everything stands out, nothing does.', es: 'Tres o cuatro cifras bastan. Si todo destaca, nada destaca.' },
    ],
  },
  {
    slug: 'scroll-area',
    name: 'Scroll Area',
    category: 'Data display',
    description: {
      pt: 'Rolagem nativa com uma barra fina que só aparece quando necessário.',
      en: 'Native scrolling with a thin scrollbar that only shows when needed.',
      es: 'Desplazamiento nativo con una barra delgada que solo aparece cuando hace falta.',
    },
    demos: [{ name: 'scroll-area' }],
    notes: [
      {
        pt: 'Defina uma altura. O viewport é focável, então quem usa teclado consegue rolar.',
        en: 'Give it a height. The viewport is focusable, so keyboard users can scroll it.',
        es: 'Dale una altura. El viewport es enfocable, así que los usuarios de teclado pueden desplazarlo.',
      },
    ],
    baseUi: 'scroll-area',
  },
];

export function findComponent(slug: string | undefined) {
  return components.find((component) => component.slug === slug);
}
