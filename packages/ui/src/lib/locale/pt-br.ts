import { ptBR as dateLocale } from 'date-fns/locale/pt-BR';
import type { LocaleDefinition } from '@/lib/locale/types';

export const ptBR: LocaleDefinition = {
  code: 'pt-BR',
  dateLocale,
  dateFormat: 'dd/MM/yyyy',
  datePlaceholder: 'dd/mm/aaaa',
  messages: {
    close: 'Fechar',
    clear: 'Limpar',
    loading: 'Carregando',
    search: 'Buscar',
    menu: 'Menu',
    breadcrumb: 'Trilha de navegação',
    noResults: 'Nenhum resultado encontrado',
    optional: 'Opcional',
    remove: (label) => `Remover ${label}`,

    copy: 'Copiar',
    copied: 'Copiado',
    copyFailed: 'Não foi possível copiar',

    showPassword: 'Mostrar senha',
    hidePassword: 'Ocultar senha',
    capsLockOn: 'Caps Lock está ativado',
    passwordStrength: ['Muito fraca', 'Fraca', 'Razoável', 'Forte', 'Muito forte'],

    increase: 'Aumentar',
    decrease: 'Diminuir',

    pagination: {
      label: 'Paginação',
      previous: 'Página anterior',
      next: 'Próxima página',
      page: (page) => `Página ${page}`,
      morePages: 'Mais páginas',
    },

    calendar: {
      previousMonth: 'Mês anterior',
      nextMonth: 'Próximo mês',
      month: 'Mês',
      year: 'Ano',
      openCalendar: 'Abrir calendário',
      pickDate: 'Escolha uma data',
      pickRange: 'Escolha um período',
      today: 'Hoje',
      tomorrow: 'Amanhã',
      inAWeek: 'Em uma semana',
      last7Days: 'Últimos 7 dias',
      last30Days: 'Últimos 30 dias',
      thisMonth: 'Este mês',
      lastMonth: 'Mês passado',
    },

    stepper: {
      step: (current, total) => `Etapa ${current} de ${total}`,
      completed: 'Concluída',
    },

    fileUpload: {
      choose: 'Escolha um arquivo',
      orDrop: 'ou solte aqui',
      maxSize: (size) => `Até ${size}`,
      tooLarge: (name, size) => `${name} passa de ${size}`,
      wrongType: (name) => `${name} não é um tipo de arquivo aceito`,
      tooMany: (limit) => (limit === 1 ? 'Só é possível enviar um arquivo' : `O limite é de ${limit} arquivos`),
    },

    toast: {
      notifications: 'Notificações',
    },

    theme: {
      light: 'Claro',
      dark: 'Escuro',
      system: 'Sistema',
    },
  },
};
