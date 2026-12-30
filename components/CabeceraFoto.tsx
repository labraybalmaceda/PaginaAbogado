import React from 'react';
import { srcSet, type Foto } from './fotosArea';
import { currentLang } from './i18n';

// Cabecera de las páginas de servicio, /nosotros, /blog y los artículos. Arriba, una franja negra del alto
// de la barra, que así se lee sin foto detrás. Luego, foto a la izquierda y texto a la derecha; bajo
// 1024 px, la foto va arriba, a todo el ancho. El <main> que la contiene debe llevar overflow-x-clip
// (no hidden): así la franja puede ser sticky.

interface CabeceraFotoProps {
    foto: Foto;
    /** Texto del H1. */
    title: React.ReactNode;
    /** Línea bajo el H1 (comunas, o materia y fecha). */
    linea?: React.ReactNode;
    /** Lo que va sobre el H1 (migas de pan). */
    antes?: React.ReactNode;
    children?: React.ReactNode;
}

/** Raya dorada que separa los datos de la línea bajo el título. */
export const Raya: React.FC = () => <>{' '}<span aria-hidden="true" className="inline-block align-middle mx-1 h-3 w-px bg-brand-gold" />{' '}</>;

const CabeceraFoto: React.FC<CabeceraFotoProps> = ({ foto, title, linea, antes, children }) => (
    <>
        {/* La franja acompaña los primeros 40 px (2.5rem) de desplazamiento, que es cuando la barra pasa a
            vidrio (UMBRAL_SCROLL en Header): sin eso, el logo y el menú quedarían a medias sobre la foto. */}
        <div aria-hidden="true" className="relative z-10 pointer-events-none h-[calc(76px+2.5rem)] sm:h-[calc(88px+2.5rem)] -mb-10">
            <div className="sticky top-0 h-[76px] sm:h-[88px] bg-brand-black" />
        </div>

        <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:grid-cols-2">
            {/* La foto sube y aparece junto con el texto (clase .abre, en index.css). */}
            <div className="abre relative overflow-hidden h-52 sm:h-80 lg:h-auto lg:min-h-[35rem]">
                <img
                    src={foto.src}
                    srcSet={srcSet(foto)}
                    alt={foto.alt[currentLang()]}
                    width={foto.width}
                    height={foto.height}
                    fetchPriority="high"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                        objectPosition: foto.posicion,
                        transform: foto.escala ? `scale(${foto.escala})` : undefined,
                        transformOrigin: foto.origen,
                    }}
                />
            </div>

            <div className="cuerpo-servicio abre container mx-auto lg:mx-0 lg:max-w-[46rem] flex flex-col justify-center px-4 sm:px-6 pt-8 sm:pt-12 lg:py-16 lg:px-10 xl:px-16">
                {antes}
                <h1 className="text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-normal font-baskerville tracking-tight leading-tight text-balance text-brand-black">
                    {title}
                </h1>
                {linea && <p className="mt-3 mb-6 lg:mb-7 text-[15px] text-gray-600">{linea}</p>}
                {children}
            </div>
        </div>
    </>
);

export default CabeceraFoto;
