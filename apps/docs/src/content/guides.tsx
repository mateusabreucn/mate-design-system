import type * as React from 'react';
import type { Localized } from '../site/site-locale';
import { AiGuide } from './ai';
import { Accessibility } from './accessibility';
import { Architecture } from './architecture';
import { Colors } from './colors';
import { Installation } from './installation';
import { Internationalization } from './internationalization';
import { Introduction } from './introduction';
import { Looks } from './looks';
import { Theming } from './theming';
import { TypographyGuide } from './typography';

export interface Guide {
  slug: string;
  title: Localized;
  lead: Localized;
  group: 'start' | 'foundations';
  /** Renders the body in the active site language. */
  Body: React.ComponentType;
}

export const guides: Guide[] = [
  {
    slug: 'introduction',
    title: { pt: 'Introdução', en: 'Introduction', es: 'Introducción' },
    lead: {
      pt: 'O que é o Mate e como ele entra no seu projeto.',
      en: 'What Mate is and how it gets into your project.',
      es: 'Qué es Mate y cómo entra en tu proyecto.',
    },
    group: 'start',
    Body: Introduction,
  },
  {
    slug: 'installation',
    title: { pt: 'Instalação', en: 'Installation', es: 'Instalación' },
    lead: {
      pt: 'Copie para o projeto só os componentes que você usa, com a CLI do shadcn e o registry do Mate.',
      en: 'Copy only the components you use into a project, with the shadcn CLI and the Mate registry.',
      es: 'Copia en el proyecto solo los componentes que usas, con la CLI de shadcn y el registry de Mate.',
    },
    group: 'start',
    Body: Installation,
  },
  {
    slug: 'ai',
    title: { pt: 'IA e skills', en: 'AI and skills', es: 'IA y skills' },
    lead: {
      pt: 'Como um assistente de código aprende a usar o Mate.',
      en: 'How a coding assistant learns to use Mate.',
      es: 'Cómo un asistente de código aprende a usar Mate.',
    },
    group: 'start',
    Body: AiGuide,
  },
  {
    slug: 'looks',
    title: { pt: 'Estilos', en: 'Looks', es: 'Estilos' },
    lead: {
      pt: 'Dê ao Mate a cara do seu projeto e copie o CSS.',
      en: 'Make Mate look like your project, then copy the CSS.',
      es: 'Dale a Mate la cara de tu proyecto y copia el CSS.',
    },
    group: 'start',
    Body: Looks,
  },
  {
    slug: 'theming',
    title: { pt: 'Temas', en: 'Theming', es: 'Temas' },
    lead: {
      pt: 'Como mudar modo, cor, cantos e densidade.',
      en: 'How to change mode, color, corners and density.',
      es: 'Cómo cambiar modo, color, esquinas y densidad.',
    },
    group: 'foundations',
    Body: Theming,
  },
  {
    slug: 'colors',
    title: { pt: 'Cores', en: 'Colors', es: 'Colores' },
    lead: {
      pt: 'A lista de tokens de cor e quando usar cada um.',
      en: 'The list of color tokens and when to use each one.',
      es: 'La lista de tokens de color y cuándo usar cada uno.',
    },
    group: 'foundations',
    Body: Colors,
  },
  {
    slug: 'typography',
    title: { pt: 'Tipografia', en: 'Typography', es: 'Tipografía' },
    lead: {
      pt: 'Títulos, texto e como trocar a fonte.',
      en: 'Titles, text and how to change the typeface.',
      es: 'Títulos, texto y cómo cambiar la tipografía.',
    },
    group: 'foundations',
    Body: TypographyGuide,
  },
  {
    slug: 'accessibility',
    title: { pt: 'Acessibilidade', en: 'Accessibility', es: 'Accesibilidad' },
    lead: {
      pt: 'O que já vem pronto e o que fica com o seu projeto.',
      en: 'What is included and what is left to your project.',
      es: 'Qué ya viene listo y qué queda en tu proyecto.',
    },
    group: 'foundations',
    Body: Accessibility,
  },
  {
    slug: 'internationalization',
    title: { pt: 'Internacionalização', en: 'Internationalization', es: 'Internacionalización' },
    lead: {
      pt: 'Português, inglês e espanhol vêm prontos. Adicionar um idioma é um arquivo.',
      en: 'Portuguese, English and Spanish are built in. Adding a language is one file.',
      es: 'Portugués, inglés y español vienen incluidos. Añadir un idioma es un archivo.',
    },
    group: 'foundations',
    Body: Internationalization,
  },
  {
    slug: 'architecture',
    title: { pt: 'Arquitetura', en: 'Architecture', es: 'Arquitectura' },
    lead: {
      pt: 'Para quem vai mexer no próprio Mate: onde fica cada coisa e como adicionar um componente.',
      en: 'For work on Mate itself: where things are and how to add a component.',
      es: 'Para trabajar en el propio Mate: dónde está cada cosa y cómo agregar un componente.',
    },
    group: 'foundations',
    Body: Architecture,
  },
];
