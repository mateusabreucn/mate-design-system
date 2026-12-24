import { es as dateLocale } from 'date-fns/locale/es';
import type { LocaleDefinition } from '@/lib/locale/types';

export const es: LocaleDefinition = {
  code: 'es',
  dateLocale,
  dateFormat: 'dd/MM/yyyy',
  datePlaceholder: 'dd/mm/aaaa',
  messages: {
    close: 'Cerrar',
    clear: 'Borrar',
    loading: 'Cargando',
    search: 'Buscar',
    menu: 'Menú',
    breadcrumb: 'Ruta de navegación',
    noResults: 'No se encontraron resultados',
    optional: 'Opcional',
    remove: (label) => `Quitar ${label}`,

    copy: 'Copiar',
    copied: 'Copiado',
    copyFailed: 'No se pudo copiar',

    showPassword: 'Mostrar contraseña',
    hidePassword: 'Ocultar contraseña',
    capsLockOn: 'Bloq Mayús está activado',
    passwordStrength: ['Muy débil', 'Débil', 'Aceptable', 'Fuerte', 'Muy fuerte'],

    increase: 'Aumentar',
    decrease: 'Disminuir',

    pagination: {
      label: 'Paginación',
      previous: 'Página anterior',
      next: 'Página siguiente',
      page: (page) => `Página ${page}`,
      morePages: 'Más páginas',
    },

    calendar: {
      previousMonth: 'Mes anterior',
      nextMonth: 'Mes siguiente',
      month: 'Mes',
      year: 'Año',
      openCalendar: 'Abrir calendario',
      pickDate: 'Elige una fecha',
      pickRange: 'Elige un período',
      today: 'Hoy',
      tomorrow: 'Mañana',
      inAWeek: 'En una semana',
      last7Days: 'Últimos 7 días',
      last30Days: 'Últimos 30 días',
      thisMonth: 'Este mes',
      lastMonth: 'Mes pasado',
    },

    stepper: {
      step: (current, total) => `Paso ${current} de ${total}`,
      completed: 'Completado',
    },

    fileUpload: {
      choose: 'Elige un archivo',
      orDrop: 'o suéltalo aquí',
      maxSize: (size) => `Hasta ${size}`,
      tooLarge: (name, size) => `${name} supera ${size}`,
      wrongType: (name) => `${name} no es un tipo de archivo aceptado`,
      tooMany: (limit) => (limit === 1 ? 'Solo se permite un archivo' : `El límite es de ${limit} archivos`),
    },

    toast: {
      notifications: 'Notificaciones',
    },

    theme: {
      light: 'Claro',
      dark: 'Oscuro',
      system: 'Sistema',
    },
  },
};
