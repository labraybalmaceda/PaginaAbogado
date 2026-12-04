import type { ServiceKey } from './types';

/**
 * Mapa de áreas del estudio. Cada artículo declara su `service` y de aquí sale
 * el CTA final y el enlazado interno hacia la "money page" correspondiente.
 */
export const SERVICES: Record<ServiceKey, { label: string; path: string; cta: string }> = {
    arriendos: {
        label: 'Arriendos',
        path: '/abogado-arriendo-puerto-montt',
        cta: 'Recuperar mi propiedad o cobrar las rentas impagas',
    },
    familia: {
        label: 'Derecho de Familia',
        path: '/abogado-familia-puerto-montt',
        cta: 'Hablar con un abogado de familia',
    },
    civil: {
        label: 'Derecho Civil',
        path: '/abogado-civil-puerto-montt',
        cta: 'Evaluar mi caso civil',
    },
    insolvencia: {
        label: 'Derecho Concursal',
        path: '/abogado-insolvencia-puerto-montt',
        cta: 'Evaluar la situación de mi empresa',
    },
    corporativo: {
        label: 'Derecho Corporativo',
        path: '/abogado-corporativo-puerto-montt',
        cta: 'Estructurar mi empresa con un abogado',
    },
    inmobiliario: {
        label: 'Derecho Inmobiliario y Construcción',
        path: '/abogado-inmobiliario-puerto-montt',
        cta: 'Consultar por mi proyecto inmobiliario',
    },
    laboral: {
        label: 'Derecho Laboral',
        path: '/abogado-laboral-puerto-montt',
        cta: 'Revisar el cumplimiento laboral de mi empresa',
    },
};
