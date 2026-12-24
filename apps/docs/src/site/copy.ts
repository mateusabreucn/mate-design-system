import type { Category } from './registry';

/** Site chrome and home page strings. Guides and component pages use Localized values. */
export interface SiteCopy {
  nav: { guide: string; components: string; blocks: string; looks: string; examples: string; menu: string };
  examples: { title: string; lead: string; sites: string; apps: string };
  /** The bar that stays on every page. */
  appearance: { title: string; close: string };
  customizer: {
    mode: string;
    toggleTheme: string;
    baseColor: string;
    brandColor: string;
    language: string;
    look: string;
    customColor: string;
    reach: string;
    reaches: Record<'all' | 'accents', string>;
    textSize: string;
    contrast: string;
    contrasts: Record<'auto' | 'less' | 'standard' | 'more', string>;
    corners: string;
    density: string;
    densities: Record<'compact' | 'default' | 'comfortable', string>;
    /** Display names for base and brand colors, keyed by their CSS name. */
    colors: Record<string, string>;
  };
  hero: { title: string; lead: (components: number, blocks: number) => string; primary: string; secondary: string };
  home: {
    screen: string;
    openScreen: string;
    aboutTitle: string;
    about: string[];
    includedTitle: string;
    included: { term: string; text: string }[];
    appsTitle: string;
    appsLead: string;
    appsLink: string;
    installTitle: string;
    installLead: string;
    installLink: string;
  };
  footer: string;
  docs: {
    gettingStarted: string;
    foundations: string;
    viewCode: string;
    hideCode: string;
    search: string;
    searchAll: string;
    searchPlaceholder: string;
    guides: string;
    examples: string;
    blocksTitle: string;
    blocksLead: string;
    openBlock: string;
    onThisPage: string;
    usedIn: string;
    notFound: string;
    notFoundHint: string;
    backHome: string;
    componentsTitle: string;
    componentsLead: (count: number) => string;
    noMatch: (query: string) => string;
    noMatchHint: string;
    categories: Record<Category, string>;
    goodToKnow: string;
    keyboard: string;
    api: string;
    apiColumns: { prop: string; type: string; default: string; description: string };
    extends: string;
    apiFootnote: string;
    apiFootnoteBaseUi: string;
    baseUiReference: string;
    moreComponents: string;
    moreGuides: string;
  };
}

const en: SiteCopy = {
  nav: { guide: 'Guide', components: 'Components', blocks: 'Blocks', looks: 'Looks', examples: 'Examples', menu: 'Menu' },
  examples: {
    title: 'Built with Mate',
    lead: 'Complete sites and apps, made only with these components. Open one and change its look in Appearance.',
    sites: 'Sites',
    apps: 'Apps',
  },
  appearance: { title: 'Appearance', close: 'Close' },
  customizer: {
    mode: 'Mode',
    toggleTheme: 'Toggle color mode',
    baseColor: 'Gray',
    brandColor: 'Color',
    language: 'Language',
    look: 'Look',
    customColor: 'Another color',
    reach: 'Where the color shows',
    reaches: { all: 'Everywhere', accents: 'Accents only' },
    textSize: 'Text size',
    contrast: 'Contrast',
    contrasts: { auto: 'Look default', less: 'Soft', standard: 'Normal', more: 'High' },
    corners: 'Corners',
    density: 'Density',
    densities: { compact: 'Compact', default: 'Default', comfortable: 'Comfortable' },
    colors: {
      neutral: 'Neutral',
      zinc: 'Zinc',
      stone: 'Stone',
      green: 'Green',
      blue: 'Blue',
      plum: 'Plum',
      clay: 'Clay',
      ochre: 'Ochre',
    },
  },
  hero: {
    title: 'The same components, in the character of each project',
    lead: (components, blocks) =>
      `${components} components and ${blocks} full screens in React. The code goes into your project, and color, typeface and corners change in one place.`,
    primary: 'Get started',
    secondary: 'Browse components',
  },
  home: {
    screen: 'Screen',
    openScreen: 'Open full size',
    aboutTitle: 'Why Mate exists',
    about: [
      'I wanted a simple design system, with several things already working together and free to customize.',
      'It also keeps my personal projects looking related, even when color and typeface change. If you want the same for yours, use it your way.',
    ],
    includedTitle: 'Already taken care of',
    included: [
      { term: 'Contrast', text: 'Text stays readable on any brand color, in light and dark. A test checks it on every change.' },
      { term: 'Keyboard', text: 'Everything works without a mouse, and focus is always visible.' },
      { term: 'Languages', text: 'Portuguese, English and Spanish, with dates and numbers in each format.' },
      { term: 'Your code', text: 'The files live in your project. Change whatever you want.' },
    ],
    appsTitle: 'Example sites',
    appsLead: 'A store, a guesthouse, a software site and a magazine to click through.',
    appsLink: 'See all examples',
    installTitle: 'Three commands',
    installLead: 'Install the theme, register Mate, add a component.',
    installLink: 'Installation guide',
  },
  footer: 'Made by Mateus Abreu. Use it freely.',
  docs: {
    gettingStarted: 'Getting started',
    foundations: 'Foundations',
    viewCode: 'View code',
    hideCode: 'Hide code',
    search: 'Search',
    searchAll: 'Search the docs',
    searchPlaceholder: 'Component, block or guide',
    guides: 'Guides',
    examples: 'Example',
    blocksTitle: 'Blocks',
    blocksLead: 'Full screens, one file each. Copy one and replace the content.',
    openBlock: 'Open full size',
    onThisPage: 'On this page',
    usedIn: 'Used in these blocks',
    notFound: 'This page does not exist',
    notFoundHint: 'The link may be old, or the page may have moved.',
    backHome: 'Back to home',
    componentsTitle: 'Components',
    componentsLead: (count) =>
      `${count} components. Each page has a live example, the code and the keyboard keys.`,
    noMatch: (query) => `Nothing matches "${query}"`,
    noMatchHint: 'Try a shorter word.',
    categories: {
      Actions: 'Actions',
      Forms: 'Forms',
      Selection: 'Selection',
      Dates: 'Dates',
      Overlays: 'Overlays',
      Navigation: 'Navigation',
      Feedback: 'Feedback',
      'Data display': 'Data display',
    },
    goodToKnow: 'Good to know',
    keyboard: 'Keyboard',
    api: 'API',
    apiColumns: { prop: 'Prop', type: 'Type', default: 'Default', description: 'Description' },
    extends: 'extends',
    apiFootnote: 'Every part also takes className and exposes a data-slot attribute for styling from a parent.',
    apiFootnoteBaseUi: 'Other props pass through to the Base UI part.',
    baseUiReference: 'Base UI reference',
    moreComponents: 'More components',
    moreGuides: 'More guides',
  },
};

const pt: SiteCopy = {
  nav: { guide: 'Guia', components: 'Componentes', blocks: 'Blocos', looks: 'Estilos', examples: 'Exemplos', menu: 'Menu' },
  examples: {
    title: 'Feito com o Mate',
    lead: 'Sites e aplicativos completos, feitos só com estes componentes. Abra um e troque o estilo em Aparência.',
    sites: 'Sites',
    apps: 'Aplicativos',
  },
  appearance: { title: 'Aparência', close: 'Fechar' },
  customizer: {
    mode: 'Modo',
    toggleTheme: 'Alternar modo claro/escuro',
    baseColor: 'Tom de cinza',
    brandColor: 'Cor',
    language: 'Idioma',
    look: 'Estilo',
    customColor: 'Outra cor',
    reach: 'Onde a cor aparece',
    reaches: { all: 'Em tudo', accents: 'Só nos destaques' },
    textSize: 'Tamanho do texto',
    contrast: 'Contraste',
    contrasts: { auto: 'Do estilo', less: 'Suave', standard: 'Normal', more: 'Alto' },
    corners: 'Cantos',
    density: 'Densidade',
    densities: { compact: 'Compacta', default: 'Padrão', comfortable: 'Confortável' },
    colors: {
      neutral: 'Neutro',
      zinc: 'Zinco',
      stone: 'Pedra',
      green: 'Verde',
      blue: 'Azul',
      plum: 'Ameixa',
      clay: 'Barro',
      ochre: 'Ocre',
    },
  },
  hero: {
    title: 'Os mesmos componentes, com a cara de cada projeto',
    lead: (components, blocks) =>
      `${components} componentes e ${blocks} telas completas em React. O código fica no seu projeto, e cor, fonte e cantos mudam em um lugar só.`,
    primary: 'Começar',
    secondary: 'Ver componentes',
  },
  home: {
    screen: 'Tela',
    openScreen: 'Abrir em tela cheia',
    aboutTitle: 'Por que o Mate existe',
    about: [
      'Eu queria um design system simples, com várias coisas já integradas e que dá para personalizar.',
      'Ele também mantém um parentesco entre os meus projetos pessoais, mesmo quando cor e fonte mudam. Se você quiser o mesmo nos seus, use do seu jeito.',
    ],
    includedTitle: 'O que já vem resolvido',
    included: [
      { term: 'Contraste', text: 'O texto continua legível com qualquer cor de marca, no claro e no escuro. Um teste confere isso a cada mudança.' },
      { term: 'Teclado', text: 'Tudo funciona sem mouse, com o foco sempre visível.' },
      { term: 'Idiomas', text: 'Português, inglês e espanhol, com datas e números no formato de cada um.' },
      { term: 'Código seu', text: 'Os arquivos ficam no seu projeto. Mude o que quiser.' },
    ],
    appsTitle: 'Sites de exemplo',
    appsLead: 'Uma loja, uma pousada, um site de software e uma revista para navegar.',
    appsLink: 'Ver todos os exemplos',
    installTitle: 'Três comandos',
    installLead: 'Instale o tema, registre o Mate e adicione um componente.',
    installLink: 'Guia de instalação',
  },
  footer: 'Feito por Mateus Abreu. Use à vontade.',
  docs: {
    gettingStarted: 'Primeiros passos',
    foundations: 'Fundamentos',
    viewCode: 'Ver código',
    hideCode: 'Ocultar código',
    search: 'Buscar',
    searchAll: 'Buscar na documentação',
    searchPlaceholder: 'Componente, bloco ou guia',
    guides: 'Guias',
    examples: 'Exemplo',
    blocksTitle: 'Blocos',
    blocksLead: 'Telas completas, um arquivo cada. Copie uma e troque o conteúdo.',
    openBlock: 'Abrir em tela cheia',
    onThisPage: 'Nesta página',
    usedIn: 'Usado nestes blocos',
    notFound: 'Esta página não existe',
    notFoundHint: 'O link pode ser antigo, ou a página mudou de lugar.',
    backHome: 'Voltar ao início',
    componentsTitle: 'Componentes',
    componentsLead: (count) =>
      `${count} componentes. Cada página tem exemplo ao vivo, código e teclas de atalho.`,
    noMatch: (query) => `Nada encontrado para "${query}"`,
    noMatchHint: 'Tente uma palavra mais curta.',
    categories: {
      Actions: 'Ações',
      Forms: 'Formulários',
      Selection: 'Seleção',
      Dates: 'Datas',
      Overlays: 'Sobreposições',
      Navigation: 'Navegação',
      Feedback: 'Feedback',
      'Data display': 'Exibição de dados',
    },
    goodToKnow: 'Bom saber',
    keyboard: 'Teclado',
    api: 'API',
    apiColumns: { prop: 'Prop', type: 'Tipo', default: 'Padrão', description: 'Descrição' },
    extends: 'estende',
    apiFootnote: 'Toda parte também aceita className e expõe um atributo data-slot para estilizar a partir do pai.',
    apiFootnoteBaseUi: 'As demais props vão direto para a parte do Base UI.',
    baseUiReference: 'Referência do Base UI',
    moreComponents: 'Mais componentes',
    moreGuides: 'Mais guias',
  },
};

const es: SiteCopy = {
  nav: { guide: 'Guía', components: 'Componentes', blocks: 'Bloques', looks: 'Estilos', examples: 'Ejemplos', menu: 'Menú' },
  examples: {
    title: 'Hecho con Mate',
    lead: 'Sitios y aplicaciones completos, hechos solo con estos componentes. Abre uno y cambia el estilo en Apariencia.',
    sites: 'Sitios',
    apps: 'Aplicaciones',
  },
  appearance: { title: 'Apariencia', close: 'Cerrar' },
  customizer: {
    mode: 'Modo',
    toggleTheme: 'Cambiar modo claro/oscuro',
    baseColor: 'Tono de gris',
    brandColor: 'Color',
    language: 'Idioma',
    look: 'Estilo',
    customColor: 'Otro color',
    reach: 'Dónde aparece el color',
    reaches: { all: 'En todo', accents: 'Solo en los acentos' },
    textSize: 'Tamaño del texto',
    contrast: 'Contraste',
    contrasts: { auto: 'Del estilo', less: 'Suave', standard: 'Normal', more: 'Alto' },
    corners: 'Esquinas',
    density: 'Densidad',
    densities: { compact: 'Compacta', default: 'Estándar', comfortable: 'Cómoda' },
    colors: {
      neutral: 'Neutro',
      zinc: 'Zinc',
      stone: 'Piedra',
      green: 'Verde',
      blue: 'Azul',
      plum: 'Ciruela',
      clay: 'Barro',
      ochre: 'Ocre',
    },
  },
  hero: {
    title: 'Los mismos componentes, con el carácter de cada proyecto',
    lead: (components, blocks) =>
      `${components} componentes y ${blocks} pantallas completas en React. El código queda en tu proyecto, y color, tipografía y esquinas cambian en un solo lugar.`,
    primary: 'Empezar',
    secondary: 'Ver componentes',
  },
  home: {
    screen: 'Pantalla',
    openScreen: 'Abrir a pantalla completa',
    aboutTitle: 'Por qué existe Mate',
    about: [
      'Quería un design system simple, con varias cosas ya integradas y que se puede personalizar.',
      'También mantiene un parecido entre mis proyectos personales, aunque cambien el color y la tipografía. Si quieres lo mismo en los tuyos, úsalo a tu manera.',
    ],
    includedTitle: 'Lo que ya viene resuelto',
    included: [
      { term: 'Contraste', text: 'El texto sigue legible con cualquier color de marca, en claro y en oscuro. Una prueba lo revisa en cada cambio.' },
      { term: 'Teclado', text: 'Todo funciona sin ratón, con el foco siempre visible.' },
      { term: 'Idiomas', text: 'Portugués, inglés y español, con fechas y números en cada formato.' },
      { term: 'Tu código', text: 'Los archivos quedan en tu proyecto. Cambia lo que quieras.' },
    ],
    appsTitle: 'Sitios de ejemplo',
    appsLead: 'Una tienda, una posada, un sitio de software y una revista para navegar.',
    appsLink: 'Ver todos los ejemplos',
    installTitle: 'Tres comandos',
    installLead: 'Instala el tema, registra Mate y agrega un componente.',
    installLink: 'Guía de instalación',
  },
  footer: 'Hecho por Mateus Abreu. Úsalo con libertad.',
  docs: {
    gettingStarted: 'Primeros pasos',
    foundations: 'Fundamentos',
    viewCode: 'Ver código',
    hideCode: 'Ocultar código',
    search: 'Buscar',
    searchAll: 'Buscar en la documentación',
    searchPlaceholder: 'Componente, bloque o guía',
    guides: 'Guías',
    examples: 'Ejemplo',
    blocksTitle: 'Bloques',
    blocksLead: 'Pantallas completas, un archivo cada una. Copia una y cambia el contenido.',
    openBlock: 'Abrir a pantalla completa',
    onThisPage: 'En esta página',
    usedIn: 'Usado en estos bloques',
    notFound: 'Esta página no existe',
    notFoundHint: 'El enlace puede ser antiguo, o la página cambió de lugar.',
    backHome: 'Volver al inicio',
    componentsTitle: 'Componentes',
    componentsLead: (count) =>
      `${count} componentes. Cada página tiene un ejemplo en vivo, el código y las teclas.`,
    noMatch: (query) => `Nada coincide con "${query}"`,
    noMatchHint: 'Prueba con una palabra más corta.',
    categories: {
      Actions: 'Acciones',
      Forms: 'Formularios',
      Selection: 'Selección',
      Dates: 'Fechas',
      Overlays: 'Superposiciones',
      Navigation: 'Navegación',
      Feedback: 'Feedback',
      'Data display': 'Visualización de datos',
    },
    goodToKnow: 'Para tener en cuenta',
    keyboard: 'Teclado',
    api: 'API',
    apiColumns: { prop: 'Prop', type: 'Tipo', default: 'Por defecto', description: 'Descripción' },
    extends: 'extiende',
    apiFootnote: 'Cada parte también acepta className y expone un atributo data-slot para estilizar desde el padre.',
    apiFootnoteBaseUi: 'Las demás props pasan a la parte de Base UI.',
    baseUiReference: 'Referencia de Base UI',
    moreComponents: 'Más componentes',
    moreGuides: 'Más guías',
  },
};

export const copy = { en, pt, es } satisfies Record<string, SiteCopy>;
