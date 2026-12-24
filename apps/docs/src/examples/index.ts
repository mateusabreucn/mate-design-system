import * as React from 'react';
import type { ExampleSlug } from './data';

/** Each example loads on its own, so the docs do not carry them. */
export const exampleComponents: Record<ExampleSlug, React.ComponentType> = {
  loja: React.lazy(() => import('./loja')),
  pousada: React.lazy(() => import('./pousada')),
  prumo: React.lazy(() => import('./prumo')),
  revista: React.lazy(() => import('./revista')),
  encurtador: React.lazy(() => import('../screens/encurtador')),
  cofre: React.lazy(() => import('../screens/senhas')),
  autenticador: React.lazy(() => import('../screens/dois-fatores')),
  cartao: React.lazy(() => import('../screens/cartao')),
};
