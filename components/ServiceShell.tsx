import React from 'react';
import Header from './Header';
import Footer from './Footer';
import ConsultationForm from './ConsultationForm';
import CabeceraFoto, { Raya } from './CabeceraFoto';
import { FOTOS, FOTO_SIN_AREA } from './fotosArea';
import { currentLang } from './i18n';

// Marco común de las páginas de servicio (español e inglés) y de /nosotros: la cabecera con foto
// (CabeceraFoto) y, después, el cuerpo en una columna centrada. La letra mayor, el texto justificado, los
// títulos de sección y la lista de materias están en index.css (.cuerpo-servicio, .titulo-seccion y .materias).

interface ServiceShellProps {
    /** Texto del H1. */
    title: React.ReactNode;
    /** Primeros párrafos: van en la cabecera, junto a la foto. */
    intro: React.ReactNode;
    children: React.ReactNode;
    /** Área que viene marcada en el formulario del final (valor de `areaOptions`); define también la foto. Sin área, no hay formulario. */
    area?: string;
}

const ServiceShell: React.FC<ServiceShellProps> = ({ title, intro, children, area }) => {
    const foto = (area && FOTOS[area]) || FOTO_SIN_AREA;

    return (
        <div className="bg-hueso min-h-screen text-brand-black">
            <Header />

            <main className="overflow-x-clip">
                <CabeceraFoto foto={foto} title={title} linea={<>Puerto Varas<Raya />Puerto Montt</>}>
                    {intro}
                </CabeceraFoto>

                <div className="cuerpo-servicio abre abre-2 container mx-auto max-w-[60rem] px-4 sm:px-6 pb-16 sm:pb-20 lg:pb-24">
                    {children}
                </div>

                {/* Mismo formulario de la portada (Netlify Forms "consulta"). */}
                {area && <ConsultationForm lang={currentLang()} area={area} />}
            </main>

            <Footer />
        </div>
    );
};

export default ServiceShell;
