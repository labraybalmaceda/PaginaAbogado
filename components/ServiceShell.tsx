import React from 'react';
import Header from './Header';
import Footer from './Footer';
import PageHero from './PageHero';

// Marco común de las páginas de servicio (español e inglés): cabecera de vidrio
// sobre la foto (PageHero) y, debajo, el cuerpo sobre fondo hueso en una columna de
// lectura angosta (unos 65-72 caracteres) alineada a la izquierda con el texto del H1, con líneas finas en vez de cajas.

interface ServiceShellProps {
    /** Contenido del H1 (con el dorado en el nombre del servicio). */
    title: React.ReactNode;
    children: React.ReactNode;
    /** Foto sin panel de vidrio: el título (H1) pasa a la cabecera del texto, sin la línea de comunas. */
    fotoLimpia?: boolean;
}

const ComunasLinea: React.FC<{ className: string }> = ({ className }) => (
    <p className={className}>
        Puerto Varas
        {' '}<span aria-hidden="true" className="inline-block align-middle mx-1 h-3 w-px bg-brand-gold/60" />{' '}
        Puerto Montt
    </p>
);

const ServiceShell: React.FC<ServiceShellProps> = ({ title, children, fotoLimpia = false }) => {

    return (
        <div className="bg-hueso min-h-screen text-brand-black">
            <Header />

            <main className="overflow-hidden">
                {fotoLimpia ? (
                    <PageHero title={title} sinPanel />
                ) : (
                    <PageHero title={title}>
                        <ComunasLinea className="mt-4 sm:mt-5 text-xs sm:text-[13px] font-normal text-brand-gold" />
                    </PageHero>
                )}

                <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-20 max-w-5xl">
                    <div className="max-w-[38rem] sm:ml-12">
                        {fotoLimpia && (
                            <header className="mb-10 sm:mb-12">
                                <h1 className="text-3xl sm:text-4xl font-bold font-baskerville tracking-tight not-italic leading-tight text-brand-black">
                                    {title}
                                </h1>
                            </header>
                        )}
                        {children}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ServiceShell;
