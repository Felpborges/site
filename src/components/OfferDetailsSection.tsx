

const OfferDetailsSection = () => {
    return (
        <section className="relative py-24 bg-[#07080A]">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">

                {/* Cabeçalho centralizado */}
                <div className="text-center mb-24">
                    <h2 className="text-3xl md:text-[40px] font-black text-white leading-tight uppercase max-w-4xl mx-auto">
                        Pela primeira e última vez, todo esse conhecimento estará
                        ao seu alcance por <span className="text-gradient">um preço ridículo:</span>
                    </h2>
                </div>

                {/* Bloco 1: Texto esquerda, Imagem direita */}
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20 mb-32">
                    <div className="flex-1 space-y-8">
                        {[
                            "Curso N8N do ZERO ao seu primeiro agente",
                            "Template do fluxo completo do agente humanizado que eu mesmo vendo para meus clientes",
                            "Estratégias de prospecção, fechamento e entrega do agente",
                            "Meu GPT criador de prompts"
                        ].map((item, i) => (
                            <p key={i} className="text-xl lg:text-2xl font-semibold text-white/90 leading-snug">
                                {item}
                            </p>
                        ))}
                    </div>
                    <div className="flex-1 w-full">
                        {/* Imagem Placeholder */}
                        <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-violet-500/20 border border-white/5 relative bg-violet-900/20 flex flex-col items-center justify-center">
                            <span className="text-white/30 font-medium z-0 absolute">[Imagem Notebook/Aulas]</span>
                            <img src="/foto-hero.png" alt="Aulas" className="w-full h-full object-cover relative z-10" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                        </div>
                    </div>
                </div>

                {/* Bloco 2: Imagem esquerda, Texto direita (Lista de Preços âncora) */}
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20 mb-28">
                    <div className="flex-1 w-full order-2 md:order-1">
                        {/* Imagem Placeholder */}
                        <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/20 border border-white/5 relative bg-indigo-900/20 flex flex-col items-center justify-center">
                            <span className="text-white/30 font-medium z-0 absolute">[Imagem Conversa WhatsApp]</span>
                            <img src="/foto-painel.png" alt="Conversa" className="w-full h-full object-cover relative z-10" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                        </div>
                    </div>

                    <div className="flex-1 space-y-8 order-1 md:order-2">
                        <p className="text-xl lg:text-2xl text-white italic font-medium mb-8">
                            Se você fosse comprar cada produto separado:
                        </p>

                        <div className="space-y-6">
                            <div>
                                <p className="text-lg lg:text-xl text-white font-medium mb-1">Curso N8N do ZERO ao seu primeiro agente</p>
                                <p className="text-xl text-white/70">R$ 497</p>
                            </div>
                            <div>
                                <p className="text-lg lg:text-xl text-white font-medium mb-1">Template do fluxo completo do agente humanizado que eu mesmo vendo para meus clientes</p>
                                <p className="text-xl text-white/70">R$ 6.997,00</p>
                            </div>
                            <div>
                                <p className="text-lg lg:text-xl text-white font-medium mb-1">Estratégias de prospecção, fechamento e entrega do agente</p>
                                <p className="text-xl text-white/70">R$ 497,00</p>
                            </div>
                            <div>
                                <p className="text-lg lg:text-xl text-white font-medium mb-1">Meu GPT criador de prompts</p>
                                <p className="text-xl text-white/70">R$ 97,00 por mês</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Chamada para o card de preço */}
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <h3 className="text-2xl md:text-4xl font-black text-white leading-tight uppercase">
                        Você pagaria por tudo R$8.088,00 reais, mas apenas hoje você <br className="hidden md:block" />
                        terá acesso a <span className="text-gradient">todo esse conhecimento</span> por apenas:
                    </h3>
                </div>

                {/* Bloco 3: Preço Gigante, Descrição e Imagem */}
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20 mb-20">
                    {/* Esquerda: Preço e Texto */}
                    <div className="flex-1 w-full space-y-8">
                        <div
                            className="font-black text-[#FF9E1B] leading-none tracking-tighter"
                            style={{ fontSize: 'clamp(4.5rem, 10vw, 8rem)' }}
                        >
                            R$37,00
                        </div>
                        <p className="text-xl lg:text-2xl text-white/90 leading-relaxed font-medium max-w-lg">
                            Ou seja, <span className="font-bold text-white">por menos de um chiclete por dia</span>, você terá acesso a algo que vai transformar sua realidade, assim como transformou a minha e a de várias outras pessoas.
                        </p>
                    </div>

                    {/* Direita: Imagem Placeholder do Laptop */}
                    <div className="flex-1 w-full">
                        <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-white/5 relative bg-indigo-900/20 flex flex-col items-center justify-center">
                            <span className="text-white/30 font-medium z-0 absolute">[Imagem Laptop com aula n8n]</span>
                            {/* Usando foto-hero temporariamente como placeholder, o usuário pode trocar */}
                            <img src="/foto-hero.png" alt="Aulas n8n" className="w-full h-full object-cover relative z-10" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                        </div>
                    </div>
                </div>

                {/* Botão de Compra Laranja */}
                <div className="text-center pb-8">
                    <button className="bg-[#FF9E1B] hover:bg-[#FFB03A] text-gray-900 font-bold text-xl md:text-[22px] py-5 px-10 md:px-16 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_30px_rgba(255,158,27,0.2)]">
                        Quero aproveitar esta oportunidade única
                    </button>
                </div>

                {/* Bloco 4: Garantia */}
                <div className="mt-16 mb-8 p-10 md:p-16 rounded-3xl bg-gradient-to-br from-indigo-900/40 to-[#07080A] border border-indigo-500/20 shadow-[0_0_50px_rgba(79,70,229,0.1)] flex flex-col md:flex-row items-center gap-12 lg:gap-20">
                    {/* Esquerda: Textos da Garantia */}
                    <div className="flex-1 space-y-8">
                        <h4 className="text-2xl md:text-3xl font-black text-[#FF9E1B] uppercase tracking-wide">
                            Felipe, Existe Uma Garantia?
                        </h4>
                        <div className="space-y-6">
                            <p className="text-lg md:text-xl text-white/90 leading-relaxed font-medium">
                                Bom, pelo preço que estou pedindo para revelar esse conhecimento bilionário, eu nem deveria oferecer uma garantia...
                            </p>
                            <p className="text-lg md:text-xl text-white/90 leading-relaxed font-medium">
                                Mas quem me conhece sabe, que eu sempre faço meu melhor para ajudar meus alunos a terem sucesso
                            </p>
                            <p className="text-lg md:text-xl text-white/90 leading-relaxed font-medium">
                                7 dias para pedir seu dinheiro de volta — sem perguntas, sem complicação.
                            </p>
                        </div>
                    </div>

                    {/* Direita: Selo Garantia */}
                    <div className="flex-1 flex justify-center items-center drop-shadow-[0_0_40px_rgba(255,158,27,0.15)] relative">
                        {/* Glow por trás do selo */}
                        <div className="absolute inset-0 bg-[#FF9E1B]/20 blur-[80px] rounded-full w-full h-full scale-75 -z-10" />
                        <img
                            src="/selo-garantia.png"
                            alt="Garantia Incondicional 7 Dias"
                            className="w-[70%] max-w-[320px] object-contain relative z-10 drop-shadow-2xl"
                            onError={(e) => { e.currentTarget.style.display = 'none' }}
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default OfferDetailsSection;
