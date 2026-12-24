import type { Localized } from '../site/site-locale';

export interface Example {
  slug: string;
  kind: 'site' | 'app';
  name: string;
  /** What it is, in two or three words. */
  subject: Localized;
  description: Localized;
}

/** Sites and apps made only with Mate components. Their own text is in Portuguese. */
export const examples = [
  {
    slug: 'loja',
    kind: 'site',
    name: 'Torra Norte',
    subject: { pt: 'Loja de café', en: 'Coffee shop', es: 'Tienda de café' },
    description: {
      pt: 'Vitrine com filtro, página de produto e carrinho que funciona.',
      en: 'A storefront with filters, a product page and a working cart.',
      es: 'Vitrina con filtro, página de producto y un carrito que funciona.',
    },
  },
  {
    slug: 'pousada',
    kind: 'site',
    name: 'Casa do Vale',
    subject: { pt: 'Pousada', en: 'Guesthouse', es: 'Posada' },
    description: {
      pt: 'Escolha as datas e veja o preço de cada quarto mudar.',
      en: 'Pick your dates and watch the price of each room change.',
      es: 'Elige las fechas y mira cómo cambia el precio de cada habitación.',
    },
  },
  {
    slug: 'prumo',
    kind: 'site',
    name: 'Prumo',
    subject: { pt: 'Site de software', en: 'Software site', es: 'Sitio de software' },
    description: {
      pt: 'Apresentação com o produto ao vivo, preços por mês ou ano e contato.',
      en: 'A landing page with the live product, monthly or yearly prices and contact.',
      es: 'Presentación con el producto en vivo, precios por mes o año y contacto.',
    },
  },
  {
    slug: 'revista',
    kind: 'site',
    name: 'Calçada',
    subject: { pt: 'Revista', en: 'Magazine', es: 'Revista' },
    description: {
      pt: 'Capa, temas e artigos longos, com a tipografia fazendo o trabalho.',
      en: 'A cover, topics and long articles, with the type doing the work.',
      es: 'Portada, temas y artículos largos, con la tipografía haciendo el trabajo.',
    },
  },
  {
    slug: 'encurtador',
    kind: 'app',
    name: 'Encurtador',
    subject: { pt: 'Encurtador de links', en: 'Link shortener', es: 'Acortador de enlaces' },
    description: {
      pt: 'Crie, filtre e pause links, com data de expiração.',
      en: 'Create, filter and pause links, with an expiry date.',
      es: 'Crea, filtra y pausa enlaces, con fecha de expiración.',
    },
  },
  {
    slug: 'cofre',
    kind: 'app',
    name: 'Cofre',
    subject: { pt: 'Cofre de senhas', en: 'Password vault', es: 'Gestor de contraseñas' },
    description: {
      pt: 'Pastas, busca, detalhes e gerador de senha.',
      en: 'Folders, search, details and a password generator.',
      es: 'Carpetas, búsqueda, detalles y generador.',
    },
  },
  {
    slug: 'autenticador',
    kind: 'app',
    name: 'Autenticador',
    subject: { pt: 'Autenticador 2FA', en: '2FA authenticator', es: 'Autenticador 2FA' },
    description: {
      pt: 'Códigos em tempo real, com contagem regressiva.',
      en: 'Live codes with a countdown.',
      es: 'Códigos en vivo con cuenta regresiva.',
    },
  },
  {
    slug: 'cartao',
    kind: 'app',
    name: 'Cartão',
    subject: { pt: 'Cartão de visita', en: 'Business card', es: 'Tarjeta de presentación' },
    description: {
      pt: 'Perfil público com contato para baixar.',
      en: 'A public profile with contact download.',
      es: 'Perfil público con descarga de contacto.',
    },
  },
] as const satisfies readonly Example[];

export type ExampleSlug = (typeof examples)[number]['slug'];
