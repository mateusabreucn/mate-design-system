import type * as React from 'react';
import type { Localized } from './site-locale';

const modules = import.meta.glob<Record<string, React.ComponentType>>(
  '../../../../packages/ui/src/blocks/*.tsx',
  { eager: true },
);
const sources = import.meta.glob<string>('../../../../packages/ui/src/blocks/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export interface Block {
  slug: string;
  name: Localized;
  description: Localized;
  Component: React.ComponentType;
  source: string;
}

function block(slug: string, exportName: string, name: Localized, description: Localized): Block {
  const key = `../../../../packages/ui/src/blocks/${slug}.tsx`;
  const Component = modules[key]?.[exportName];
  const source = sources[key];
  if (!Component || source === undefined) throw new Error(`Missing block: ${slug}`);
  return { slug, name, description, Component, source };
}

/** Whole screens from packages/ui/src/blocks. The text inside them is in Portuguese. */
export const blocks: Block[] = [
  block(
    'dashboard',
    'Dashboard',
    { pt: 'Painel', en: 'Dashboard', es: 'Panel' },
    {
      pt: 'Navegação lateral que vira painel no celular, números do dia, tabela e estoque.',
      en: 'A sidebar that becomes a sheet on phones, daily figures, a table and stock levels.',
      es: 'Navegación lateral que pasa a panel en el móvil, cifras del día, tabla y existencias.',
    },
  ),
  block(
    'data-table',
    'DataTable',
    { pt: 'Tabela de dados', en: 'Data table', es: 'Tabla de datos' },
    {
      pt: 'Busca, filtro, ordenação, seleção em lote, páginas e o estado sem resultados.',
      en: 'Search, filter, sorting, bulk selection, pages and the no-results state.',
      es: 'Búsqueda, filtro, orden, selección múltiple, páginas y el estado sin resultados.',
    },
  ),
  block(
    'checkout',
    'Checkout',
    { pt: 'Fechar pedido', en: 'Checkout', es: 'Finalizar pedido' },
    {
      pt: 'Entrega em cartões, endereço que some na retirada e total sempre à vista.',
      en: 'Delivery as cards, an address that goes away on pickup, and the total always in view.',
      es: 'Entrega en tarjetas, dirección que desaparece al retirar y total siempre visible.',
    },
  ),
  block(
    'settings',
    'Settings',
    { pt: 'Ajustes', en: 'Settings', es: 'Ajustes' },
    {
      pt: 'Seções com rótulo ao lado, barra de salvar que só aparece com mudanças e zona de risco.',
      en: 'Sections with side labels, a save bar that shows up only with changes, and a danger zone.',
      es: 'Secciones con etiqueta lateral, barra de guardar que aparece solo con cambios y zona de riesgo.',
    },
  ),
  block(
    'team',
    'Team',
    { pt: 'Equipe', en: 'Team', es: 'Equipo' },
    {
      pt: 'Lista de acesso, papel por pessoa e convite em diálogo.',
      en: 'An access list, a role per person and an invite dialog.',
      es: 'Lista de acceso, rol por persona e invitación en un diálogo.',
    },
  ),
  block(
    'onboarding',
    'Onboarding',
    { pt: 'Primeiro acesso', en: 'Onboarding', es: 'Primer acceso' },
    {
      pt: 'Três etapas com envio de arquivo, escolhas e revisão.',
      en: 'Three steps with a file upload, choices and a review.',
      es: 'Tres pasos con carga de archivo, opciones y revisión.',
    },
  ),
  block(
    'sign-in',
    'SignIn',
    { pt: 'Entrar', en: 'Sign in', es: 'Iniciar sesión' },
    {
      pt: 'E-mail e senha, erro que não revela contas e entrada com GitHub.',
      en: 'Email and password, an error that does not reveal accounts, and GitHub sign-in.',
      es: 'Correo y contraseña, error que no revela cuentas y acceso con GitHub.',
    },
  ),
  block(
    'two-factor',
    'TwoFactor',
    { pt: 'Código de verificação', en: 'Two-factor code', es: 'Código de verificación' },
    {
      pt: 'Seis dígitos que se enviam sozinhos, com espera para reenviar.',
      en: 'Six digits that submit themselves, with a wait before resending.',
      es: 'Seis dígitos que se envían solos, con espera para reenviar.',
    },
  ),
];
