import React from 'react';
import FadeInUp from './FadeInUp';

interface BenefitCardProps {
    n: string;
    title: string;
    children: React.ReactNode;
}

const BenefitCard: React.FC<BenefitCardProps> = ({ n, title, children }) => (
    <FadeInUp>
        <div className="h-full border-t border-gray-300 pt-6">
            <span className="block mb-4 font-baskerville text-sm tracking-[0.2em] text-gray-500 tabular-nums" aria-hidden="true">{n}</span>
            <h3 className="text-xl font-bold mb-3 text-brand-black font-baskerville tracking-tight">{title}</h3>
            <div className="text-[15px] text-gray-600 leading-[1.8]">{children}</div>
        </div>
    </FadeInUp>
);


const WhyChooseUs: React.FC = () => {

    return (
        <section id="beneficios" className="py-20 sm:py-28 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6">
                {/* Sin subtítulo: el trato directo con el abogado se dice una sola vez en la portada (tarjeta «Comunicación directa»). */}
                <div className="text-center max-w-3xl mx-auto mb-16">
<div className="w-10 h-px bg-brand-gold mx-auto mb-6" aria-hidden="true" />
                    <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold mb-6 text-brand-black tracking-tight font-baskerville not-italic">
                        Cómo trabajamos
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
                    <BenefitCard 
                        title="Conocimiento local" 
                        n="01"
                    >
                        Las causas se tramitan ante los tribunales de la Región de Los Lagos, y el estudio conoce el criterio con que resuelven y fallan.
                    </BenefitCard>
                    
                    <BenefitCard 
                        title="Comunicación directa" 
                        n="02"
                    >
                        El cliente trata directamente con el abogado a cargo y es informado de cada actuación relevante.
                    </BenefitCard>

                    <BenefitCard 
                        title="Análisis previo" 
                        n="03"
                    >
                        Se estudian los antecedentes y se exponen al cliente los riesgos y las alternativas antes de definir la estrategia.
                    </BenefitCard>

                    <BenefitCard 
                        title="Transparencia" 
                        n="04"
                    >
                        Los honorarios y el alcance del encargo se acuerdan por escrito antes de iniciar el trabajo. Los gastos de terceros, como receptor judicial o notaría, se informan antes de incurrir en ellos.
                    </BenefitCard>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;