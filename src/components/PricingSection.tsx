import { CtaButton } from './ui';
import { Check } from 'lucide-react';

const PricingSection = () => {
    return (
        <section
            id="oferta"
            className="relative overflow-hidden py-28"
            style={{ backgroundColor: '#07080A' }}
        >
            {/* Glow roxo à direita */}
            <div
                className="purple-glow"
                style={{
                    right: '-5%',
                    top: '10%',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(109,40,217,0.3) 0%, rgba(79,70,229,0.12) 50%, transparent 70%)',
                }}
            />

            {/* FOTO À DIREITA — bola de plasma com rosto */}
            <div
                className="absolute right-0 top-0 bottom-0 w-full md:w-[50%] opacity-15 md:opacity-100 pointer-events-none"
                style={{
                    WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.9) 30%, rgba(0,0,0,0.5) 65%, rgba(0,0,0,0) 90%), linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 8%, rgba(0,0,0,1) 92%, rgba(0,0,0,0) 100%)',
                    maskImage: 'linear-gradient(to left, rgba(0,0,0,0.9) 30%, rgba(0,0,0,0.5) 65%, rgba(0,0,0,0) 90%), linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 8%, rgba(0,0,0,1) 92%, rgba(0,0,0,0) 100%)',
                    WebkitMaskComposite: 'destination-in',
                    maskComposite: 'intersect',
                }}
            >
                <img
                    src="/foto-plasma-bola.jpg"
                    alt="Felipe Borges — IA One Investimento"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center center' }}
                />
            </div>

            {/* CONTEÚDO — à esquerda */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                <div className="max-w-[480px] flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-6">
                        <span className="text-xs font-semibold text-emerald-300 uppercase tracking-widest">
                            🔥 Oferta especial — Tempo limitado
                        </span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                        Tudo isso por um valor{' '}
                        <span className="text-gradient">irrisório</span>
                    </h2>
                    <p className="text-white/60 mb-10 text-lg">
                        Enquanto outros pagam R$297, você garante agora por apenas R$37.
                    </p>

                    {/* Card de preço */}
                    <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-600 via-indigo-500 to-transparent" />

                        <div className="mb-6 flex flex-col items-center text-center">
                            <p className="text-white/40 text-sm line-through mb-1">De R$ 297,00</p>
                            <div className="flex items-end justify-center gap-2">
                                <span className="text-white/60 text-2xl font-medium">R$</span>
                                <span className="text-7xl font-black text-white leading-none">37</span>
                                <span className="text-white/60 text-xl mb-2">,00</span>
                            </div>
                            <span className="text-emerald-400 text-sm font-semibold mt-1">Pagamento único · Acesso vitalício</span>
                        </div>

                        <div className="space-y-3 mb-8">
                            {[
                                "Método completo de prospecção validado",
                                "Criação de Agentes de IA do zero",
                                "Roteiros de vendas prontos para usar",
                                "Comunidade + Suporte Premium",
                                "Atualizações vitalícias incluídas",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3 text-emerald-400" />
                                    </div>
                                    <span className="text-white/70 text-sm">{item}</span>
                                </div>
                            ))}
                        </div>

                        <CtaButton className="w-full text-base font-bold">
                            GARANTIR MINHA VAGA AGORA
                        </CtaButton>
                        <p className="text-center text-white/30 text-xs mt-3">
                            🔒 Checkout 100% seguro via Hotmart
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
