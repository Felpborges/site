import { CtaButton } from './ui';
import { Zap } from 'lucide-react';

const HeroSection = () => {
    return (
        <section className="relative min-h-screen bg-grid overflow-hidden" style={{ backgroundColor: '#07080A' }}>
            {/* Glow roxo-azul atrás da foto — igual iarevolution */}
            <div
                className="purple-glow"
                style={{
                    right: '5%',
                    top: '10%',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(109,40,217,0.35) 0%, rgba(79,70,229,0.15) 50%, transparent 70%)',
                }}
            />

            {/* FOTO — tamanho real visível, sem recorte */}
            <div
                className="absolute pointer-events-none opacity-20 md:opacity-100 -right-[60%] md:-right-[20%]"
                style={{
                    bottom: '0',
                    height: '85vh',
                    width: 'auto',
                    WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0) 100%), linear-gradient(to right, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0) 100%), linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 6%, rgba(0,0,0,1) 95%, rgba(0,0,0,0) 100%)',
                    maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0) 100%), linear-gradient(to right, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0) 100%), linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 6%, rgba(0,0,0,1) 95%, rgba(0,0,0,0) 100%)',
                    WebkitMaskComposite: 'destination-in',
                    maskComposite: 'intersect',
                }}
            >
                <img
                    src="/foto-plasma.png"
                    alt="Felipe Borges — IA One"
                    style={{ height: '100%', width: 'auto', display: 'block' }}
                />
            </div>

            {/* CONTEÚDO — no container padrão, NUNCA afetado pela foto */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 min-h-screen flex flex-col justify-center">
                <div className="max-w-[520px] pt-24 pb-16">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 mb-8">
                        <Zap className="w-3.5 h-3.5 text-violet-400" />
                        <span className="text-xs font-semibold text-violet-300 uppercase tracking-widest">
                            A Oportunidade do Século é AGORA!
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-5xl md:text-6xl font-black mb-6 leading-[1.05]">
                        Entre no jogo da{' '}
                        <span className="text-gradient">Nova Economia</span>{' '}
                        e feche seu primeiro{' '}
                        <span className="text-gradient">contrato de R$3.000</span>{' '}
                        em apenas 14 dias
                    </h1>

                    {/* Subheadline */}
                    <p className="text-lg text-white/60 mb-10 leading-relaxed">
                        Começando do Zero com Agentes de Inteligência Artificial. O método validado para prospectar, vender e entregar automações de alto valor.
                    </p>

                    <CtaButton className="text-lg">
                        Quero Fechar Meu Primeiro Contrato →
                    </CtaButton>

                    <p className="mt-4 text-sm text-white/40">
                        🔒 Pagamento seguro · Acesso imediato · Por apenas R$37
                    </p>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
