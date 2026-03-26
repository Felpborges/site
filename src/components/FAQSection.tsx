import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        q: "Preciso saber programar?",
        a: "Absolutamente não! O método IA One foi desenhado para pessoas comuns. Usamos plataformas Low-Code e No-Code (sem código) baseadas em fluxos visuais que qualquer um pode aprender a mexer."
    },
    {
        q: "Tem alguma garantia?",
        a: "Sim! Você tem 7 dias de garantia incondicional. Se você acessar o material, não gostar do método, ou por qualquer motivo não quiser prosseguir, basta enviar um e-mail para nossa equipe e devolveremos 100% do seu dinheiro, R$ 37."
    },
    {
        q: "Como tenho acesso ao conteúdo?",
        a: "Assim que o seu pagamento for aprovado na Hotmart (Pix ou Cartão é na hora), você receberá um e-mail automático com os dados de login e senha para acessar a área de membros imediatamente."
    },
    {
        q: "Eu já tenho um emprego, funciona para mim?",
        a: "Com certeza. Você pode aplicar o método para vender suas automações como uma renda extra no tempo livre, precisando dedicar poucas horas semanais para negociar."
    }
]

const FAQItem = ({ faq }: { faq: typeof faqs[0] }) => {
    const [open, setOpen] = useState(false);
    return (
        <div className="border border-white/10 rounded-xl overflow-hidden glass-panel mb-4 transition-all duration-300">
            <button
                className="w-full px-6 py-4 flex items-center justify-between text-left font-medium text-lg hover:bg-white/5"
                onClick={() => setOpen(!open)}
            >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${open ? 'rotate-180 text-primary' : 'text-textMuted'}`} />
            </button>
            <div
                className={`px-6 overflow-hidden transition-all duration-300 ${open ? 'max-h-96 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'}`}
            >
                <p className="text-textMuted leading-relaxed">{faq.a}</p>
            </div>
        </div>
    )
}

const FAQSection = () => {
    return (
        <section id="faq" className="py-24 bg-surface/20">
            <div className="max-w-3xl mx-auto px-6">
                <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
                    Dúvidas Frequentes
                </h2>

                <div>
                    {faqs.map((faq, i) => (
                        <FAQItem key={i} faq={faq} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
