import React from 'react';

interface BenefitCardProps {
    title: string;
    children: React.ReactNode;
}

const BenefitCard: React.FC<BenefitCardProps> = ({ title, children }) => (
    <div className="h-full border-t border-gray-300 pt-6">
        <h3 className="text-xl font-bold mb-3 text-brand-black font-baskerville tracking-tight">{title}</h3>
        <div className="text-base text-gray-600 leading-[1.8]">{children}</div>
    </div>
);


const WhyChooseUs: React.FC = () => {

    return (
        <section id="beneficios" className="py-20 sm:py-28 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6">
                {/* Sin subtítulo: el trato directo con el abogado se dice una sola vez en la portada (tarjeta «Comunicación directa»). */}
                <h2 className="mb-12 sm:mb-16 text-3xl sm:text-4xl md:text-[2.75rem] font-normal text-brand-black tracking-tight font-baskerville not-italic">
                    Cómo trabajamos
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
                    <BenefitCard 
                        title="Conocimiento local" 
                    >
                        El estudio conoce el criterio con que resuelven y fallan los tribunales de la Región de Los Lagos.
                    </BenefitCard>
                    
                    <BenefitCard 
                        title="Comunicación directa" 
                    >
                        El abogado a cargo informa directamente al cliente de cada actuación relevante.
                    </BenefitCard>

                    <BenefitCard 
                        title="Análisis previo" 
                    >
                        Antes de definir la estrategia, el estudio expone al cliente los riesgos y las alternativas.
                    </BenefitCard>

                    <BenefitCard 
                        title="Transparencia" 
                    >
                        Los honorarios y el alcance del encargo se acuerdan por escrito antes de iniciar el trabajo.
                    </BenefitCard>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;