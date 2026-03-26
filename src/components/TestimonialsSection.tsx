import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Marcos Vieira",
        role: "Ex-Vendedor, agora Consultor de IA",
        initials: "MV",
        color: "from-blue-500 to-indigo-600",
        stars: 5,
        revenue: "R$ 9.500 / mês",
        text: "Cara, eu estava desempregado há 4 meses quando encontrei o IA One. Em 3 semanas já tinha fechado meu primeiro contrato de R$3.200 com uma lanchonete aqui da minha cidade. Hoje atendo 3 clientes e faturei R$9.500 no último mês. Não tem desculpa pra não entrar."
    },
    {
        name: "Letícia Fonseca",
        role: "Designer Freelancer → Formadora de Agentes IA",
        initials: "LF",
        color: "from-violet-500 to-purple-600",
        stars: 5,
        revenue: "R$ 6.800 / mês",
        text: "Já tentei vários cursos de IA mas eram todos teoria. O IA One me deu o passo a passo exato de quem abordar e o que falar. Fechei R$6.800 no meu segundo mês. E o melhor: trabalho de casa, no meu horário. Valeu cada centavo dos R$37."
    },
    {
        name: "Gabriel Nascimento",
        role: "Estudante de Administração",
        initials: "GN",
        color: "from-sky-500 to-blue-600",
        stars: 5,
        revenue: "R$ 4.200 / mês",
        text: "Sou estudante e precisava de uma renda extra. O método é tão claro que consegui fechar meu primeiro contrato ainda na primeira semana, enquanto assistia às aulas. R$3.000 de cara. Agora estou na minha segunda venda e o mês ainda não acabou."
    },
    {
        name: "Patricia Almeida",
        role: "Dona de Salão → Consultora Digital",
        initials: "PA",
        color: "from-fuchsia-500 to-pink-600",
        stars: 5,
        revenue: "R$ 5.100 / mês",
        text: "Nunca imaginei que aos 42 anos eu estaria vendendo tecnologia! O Felipe explica de um jeito que qualquer pessoa entende. Dentro de 14 dias eu já tinha meu primeiro cliente pagante. No terceiro mês já estava com R$5.100 de faturamento só com agentes de IA."
    },
    {
        name: "Rafael Torres",
        role: "Profissional de TI em transição",
        initials: "RT",
        color: "from-cyan-500 to-teal-600",
        stars: 5,
        revenue: "R$ 12.400 / mês",
        text: "Já tinha conhecimento técnico mas não sabia vender. O IA One me deu exatamente o roteiro comercial que faltava. Combinando meu background com o método, fechei R$12.400 no terceiro mês. Agora é só escalar. Obrigado demais!"
    },
    {
        name: "Camila Ribeiro",
        role: "Social Media Freelancer",
        initials: "CR",
        color: "from-blue-400 to-violet-500",
        stars: 5,
        revenue: "R$ 7.300 / mês",
        text: "Usava o ChatGPT mas não sabia monetizar. Com o IA One aprendi a criar agentes que entregam resultado real para os meus clientes. Aumentei meu ticket médio de R$800 para R$3.500 por cliente. Fechei R$7.300 no mês passado. Simplesmente inacreditável."
    }
];

const TestimonialsSection = () => {
    return (
        <section id="depoimentos" className="py-20 relative overflow-hidden" style={{ backgroundColor: '#07080A' }}>
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-6 border-primary/20">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-medium text-primaryLight uppercase tracking-wider">Resultados Reais</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Quem já está no jogo <span className="text-gradient">faturando acima de R$3.000</span>
                    </h2>
                    <p className="text-textMuted max-w-2xl mx-auto">
                        Pessoas comuns, com ou sem experiência, que aplicaram o método e transformaram suas vidas financeiras com Agentes de IA.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t, index) => (
                        <div
                            key={index}
                            className="glass-panel p-7 rounded-2xl flex flex-col hover:-translate-y-1 transition-transform duration-300 border-white/10"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-lg shrink-0`}>
                                        {t.initials}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-white text-sm">{t.name}</p>
                                        <p className="text-textMuted text-xs">{t.role}</p>
                                    </div>
                                </div>
                                <Quote className="w-6 h-6 text-primary/40 shrink-0" />
                            </div>

                            {/* Stars */}
                            <div className="flex gap-0.5 mb-4">
                                {Array.from({ length: t.stars }).map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            {/* Testimonial */}
                            <p className="text-textMuted text-sm leading-relaxed flex-1 italic">
                                "{t.text}"
                            </p>

                            {/* Revenue badge */}
                            <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                                <span className="text-xs text-textMuted">Faturamento:</span>
                                <span className={`font-bold text-sm bg-gradient-to-r ${t.color} bg-clip-text text-transparent`}>
                                    {t.revenue}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
