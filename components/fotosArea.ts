import type { ServiceKey } from '../content/blog/types';
import type { Lang } from './i18n';

export interface Imagen {
    src: string;
    width: number;
    height: number;
    /** Lo que se ve en la foto, para lectores de pantalla y buscadores. */
    alt: Record<Lang, string>;
    /** Hay una copia de 1200 px para el teléfono: mismo nombre, terminado en -1200. */
    chica?: boolean;
}

export interface Foto extends Imagen {
    /** Parte de la foto que queda a la vista (object-position). */
    posicion: string;
    /** Altura de la foto, en %, que asoma en la franja cerrada de la portada. */
    franja?: number;
    /** Encuadre en las tarjetas de la portada, si difiere del de su página: `posicion` en teléfono y `posicionPc` desde 1024 px.
     *  `srcPc`: versión apaisada para el computador; la foto normal, a todo el ancho, se ve demasiado cerca. */
    tarjeta?: { posicion: string; posicionPc: string; srcPc?: string };
    /** Ampliación y punto desde el que se amplía: muestra una parte distinta de una foto repetida. */
    escala?: number;
    origen?: string;
}

// Todas las fotos del sitio que se ponen con <img>. La de la portada va además como fondo en index.css.
export const IMAGENES = {
    edificioPiedra: {
        src: '/edificio-piedra.webp', width: 1920, height: 1277, chica: true,
        alt: { es: 'Edificio moderno de fachada clara, visto desde abajo', en: 'Modern building with a light facade, seen from below' },
    },
    esquinaVidrio: {
        src: '/esquina-vidrio.webp', width: 1920, height: 1275, chica: true,
        alt: { es: 'Esquina de un rascacielos con fachada de vidrio', en: 'Corner of a skyscraper with a glass facade' },
    },
    torresVidrio: {
        src: '/torres-vidrio.webp', width: 1920, height: 1280, chica: true,
        alt: { es: 'Torres de vidrio vistas desde abajo entre la niebla', en: 'Glass towers seen from below in the fog' },
    },
    bahia: {
        src: '/fondo-articulo-blog.webp', width: 1920, height: 1280, chica: true,
        alt: { es: 'Costanera de Puerto Varas al atardecer, vista desde el lago Llanquihue', en: 'Puerto Varas waterfront at dusk, seen from Lake Llanquihue' },
    },
    tribunales: {
        src: '/palacio-tribunales.webp', width: 1194, height: 1592,
        alt: { es: 'Fachada del Palacio de los Tribunales de Justicia, en Santiago', en: 'Facade of the Palace of the Courts of Justice in Santiago, Chile' },
    },
    puerto: {
        src: '/puerto-contenedores.webp', width: 1734, height: 1246, chica: true,
        alt: { es: 'Grúas portuarias de color naranjo en un puerto de carga', en: 'Orange cranes at a cargo port' },
    },
    gruas: {
        src: '/gruas-construccion.webp', width: 1600, height: 1992, chica: true,
        alt: { es: 'Grúas torre amarillas en una obra de construcción', en: 'Yellow tower cranes at a construction site' },
    },
    caleta: {
        src: '/caleta-los-lagos.webp', width: 1600, height: 1093, chica: true,
        alt: { es: 'Botes de pesca y casas de colores en una caleta de la Región de Los Lagos', en: 'Fishing boats and colorful houses in a cove in the Los Lagos Region' },
    },
    iglesia: {
        src: '/casos-iglesia-puerto-varas.webp', width: 1400, height: 933,
        alt: { es: 'Iglesia del Sagrado Corazón de Puerto Varas, con el lago Llanquihue y el volcán Osorno al fondo', en: 'Sacred Heart Church in Puerto Varas, with Lake Llanquihue and Osorno Volcano in the background' },
    },
    aerea: {
        src: '/casos-puerto-varas-aereo.webp', width: 1080, height: 809,
        alt: { es: 'Vista aérea de Puerto Varas y el lago Llanquihue', en: 'Aerial view of Puerto Varas and Lake Llanquihue' },
    },
    departamentos: {
        src: '/departamentos-blancos.webp', width: 1600, height: 2000, chica: true,
        alt: { es: 'Edificio de departamentos de fachada blanca con balcones de vidrio', en: 'White apartment building with glass balconies' },
    },
    balcones: {
        src: '/departamentos-balcones.webp', width: 1800, height: 1200, chica: true,
        alt: { es: 'Edificio de departamentos con balcones rojos', en: 'Apartment building with red balconies' },
    },
    osornoLago: {
        src: '/volcan-osorno-lago.webp', width: 1600, height: 1579, chica: true,
        alt: { es: 'Volcán Osorno nevado sobre el lago Llanquihue, visto entre los árboles', en: 'Snow-capped Osorno Volcano over Lake Llanquihue, seen through the trees' },
    },
    osornoRio: {
        src: '/fotohero.webp', width: 1920, height: 2075,
        alt: { es: 'Volcán Osorno nevado sobre los saltos del río Petrohué', en: 'Snow-capped Osorno Volcano over the Petrohué River falls' },
    },
    llanquihue: {
        src: '/lago-llanquihue.webp', width: 1920, height: 1280,
        alt: { es: 'Lago Llanquihue con el volcán Osorno al fondo', en: 'Lake Llanquihue with Osorno Volcano in the background' },
    },
} satisfies Record<string, Imagen>;

/** Atributo srcSet: el navegador elige la copia chica o la grande según el ancho de la pantalla. Sin `sizes`
 *  a propósito: supone que la foto ocupa todo el ancho, y así en PC siempre usa la grande. */
export const srcSet = (foto: Imagen) =>
    foto.chica ? `${foto.src.replace('.webp', '-1200.webp')} 1200w, ${foto.src} ${foto.width}w` : undefined;

// Foto de cada área (sin repetir): la usan su página (ServiceShell), la portada (PracticeAreas) y sus artículos (BlogPost).
// Si cambia un archivo aquí, cambiarlo también en la precarga de index.html.
export const FOTOS: Record<string, Foto> = {
    Corporativo: { ...IMAGENES.edificioPiedra, posicion: '70% 60%', franja: 55 },
    Civil: { ...IMAGENES.bahia, posicion: '0% 45%', franja: 45 },
    Insolvencia: { ...IMAGENES.puerto, posicion: '25% 60%', franja: 60, tarjeta: { posicion: '50% 100%', posicionPc: '100% 50%', srcPc: '/puerto-contenedores-ancha.webp' } },
    Inmobiliario: { ...IMAGENES.gruas, posicion: '40% 35%', franja: 54, tarjeta: { posicion: '0% 92%', posicionPc: '100% 85%', srcPc: '/gruas-construccion-ancha.webp' } },
    Administrativo: { ...IMAGENES.caleta, posicion: '35% 70%', franja: 60 },
    Laboral: { ...IMAGENES.iglesia, posicion: '60% 55%', franja: 50 },
    Arriendo: { ...IMAGENES.departamentos, posicion: '60% 40%', tarjeta: { posicion: '60% 15%', posicionPc: '100% 30%', srcPc: '/departamentos-blancos-ancha.webp' } },
    Otro: { ...IMAGENES.osornoRio, posicion: '50% 12%', escala: 1.4, origen: '50% 25%' },
};
/** /nosotros. */
export const FOTO_SIN_AREA: Foto = { ...IMAGENES.osornoLago, posicion: '60% 40%' };

/** Foto de los artículos, según su área. */
export const FOTO_ARTICULO: Record<ServiceKey, Foto> = {
    arriendos: FOTOS.Arriendo,
    familia: FOTOS.Otro,
    civil: FOTOS.Civil,
    insolvencia: FOTOS.Insolvencia,
    corporativo: FOTOS.Corporativo,
    inmobiliario: FOTOS.Inmobiliario,
    laboral: FOTOS.Laboral,
};
