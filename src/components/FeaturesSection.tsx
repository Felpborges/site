import { Check, Zap, Users, BookOpen, Target } from 'lucide-react';

const features = [
    {
        icon: <Zap className="w-5 h-5" />,
        title: "Agentes de IA do Zero",
        description: "Crie automações para negócios reais sem uma linha de código. Apenas fluxogramas visuais.",
    },
    {
        icon: <Target className="w-5 h-5" />,
        title: "Prospecção Cirúrgica",
        description: "Saiba exatamente quem abordar, o que dizer e como apresentar valor para fechar R$3.000+.",
    },
    {
        icon: <BookOpen className="w-5 h-5" />,
        title: "Roteiros Prontos",
        description: "Scripts de vendas e apresentação validados. Copie e cole para fechar seus primeiros contratos.",
    },
    {
        icon: <Users className="w-5 h-5" />,
        title: "Método Comprovado",
        description: "Estrutura testada no campo que já ajudou centenas de pessoas a faturar em 14 dias.",
    },
];

const FeaturesSection = () => {
    return (
        <section
            id="programa"
            className="relative overflow-hidden py-28"
            style={{ backgroundColor: '#07080A' }}
        >
            {/* Glow azulado à esquerda */}
            <div
                className="purple-glow"
                style={{
                    left: '0%',
                    top: '20%',
                    width: '500px',
                    height: '500px',
                    background: 'radial-gradient(circle, rgba(79,70,229,0.25) 0%, rgba(109,40,217,0.1) 50%, transparent 70%)',
                }}
            />

            {/*
       * FOTO À ESQUERDA — vai até a borda esquerda da tela
       * Mask some apenas no lado direito (para o conteúdo)
       */}
            <div
                className="absolute left-0 top-0 bottom-0 w-full md:w-[52%] opacity-15 md:opacity-100 pointer-events-none"
                style={{
                    WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 40%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0) 92%), linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 8%, rgba(0,0,0,1) 92%, rgba(0,0,0,0) 100%)',
                    maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 40%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0) 92%), linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 8%, rgba(0,0,0,1) 92%, rgba(0,0,0,0) 100%)',
                    WebkitMaskComposite: 'destination-in',
                    maskComposite: 'intersect',
                }}
            >
                <img
                    src="/foto-quadro.jpg"
                    alt="Felipe Borges com IA"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: '40% center' }}
                />
            </div>

            {/* CONTEÚDO — no lado direito do container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex justify-end">
                    <div className="w-full max-w-[520px]">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 mb-6">
                            <Check className="w-3.5 h-3.5 text-violet-400" />
                            <span className="text-xs font-semibold text-violet-300 uppercase tracking-widest">
                                O que você vai dominar
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                            Domine o jogo da{' '}
                            <span className="text-gradient">Nova Economia</span>
                        </h2>
                        <p className="text-white/60 mb-10 text-lg leading-relaxed">
                            Este não é mais um curso. É o passaporte para surfar a maior onda de transferência de riqueza da nossa geração.
                        </p>

                        <div className="space-y-4">
                            {features.map((f, i) => (
                                <div key={i} className="flex items-start gap-4 glass-card rounded-xl p-5">
                                    <div className="shrink-0 w-10 h-10 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
                                        {f.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white mb-1">{f.title}</h3>
                                        <p className="text-white/50 text-sm leading-relaxed">{f.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
