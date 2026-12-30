import type { ServiceKey } from './types';

/**
 * Mapa de áreas del estudio. Cada artículo declara su `service` y de aquí sale
 * el enlace interno hacia la página del área. `area` es la materia que viene marcada en el
 * formulario del final del artículo (valor de `areaOptions`, en ConsultationForm.tsx).
 */
export const SERVICES: Record<ServiceKey, { label: string; path: string; cta: string; area: string }> = {
    arriendos: {
        label: 'Arriendos',
        path: '/abogado-arriendo-puerto-montt',
        cta: 'Recuperar mi propiedad o cobrar las rentas impagas',
        area: 'Arriendo',
    },
    familia: {
        label: 'Derecho de Familia',
        path: '/abogado-familia-puerto-montt',
        cta: 'Hablar con un abogado de familia',
        area: 'Otro',
    },
    civil: {
        label: 'Derecho Civil',
        path: '/abogado-civil-puerto-montt',
        cta: 'Evaluar mi caso civil',
        area: 'Civil',
    },
    insolvencia: {
        label: 'Derecho Concursal',
        path: '/abogado-insolvencia-puerto-montt',
        cta: 'Evaluar la situación de mi empresa',
        area: 'Insolvencia',
    },
    corporativo: {
        label: 'Derecho Corporativo',
        path: '/abogado-corporativo-puerto-montt',
        cta: 'Estructurar mi empresa con un abogado',
        area: 'Corporativo',
    },
    inmobiliario: {
        label: 'Derecho Inmobiliario y Construcción',
        path: '/abogado-inmobiliario-puerto-montt',
        cta: 'Consultar por mi proyecto inmobiliario',
        area: 'Inmobiliario',
    },
    laboral: {
        label: 'Derecho Laboral',
        path: '/abogado-laboral-puerto-montt',
        cta: 'Revisar el cumplimiento laboral de mi empresa',
        area: 'Laboral',
    },
};
