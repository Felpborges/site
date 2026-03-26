import React from 'react';

const HOTMART_LINK = "https://pay.hotmart.com/M102696069F?sck=youtube|social|Agente_ia_perfeito|undefined|felipeborgesfalaia&utm_source=youtube&utm_medium=social&utm_campaign=Agente_ia_perfeito&utm_content=undefined&utm_term=felipeborgesfalaia&checkoutMode=10&hotfeature=51&_hi=eyJjaWQiOiIxNzYxNzY1MDEyNjMyODYwNzI2NTkxOTI5MzIzNjAwIiwiYmlkIjoiMTc2MTc2NTAxMjYzMjg2MDcyNjU5MTkyOTMyMzYwMCIsInNpZCI6ImU1NjI5ZWNjYzQyOTRiZDY5NDgwODI1MWE3OTM3ZjUzIn0=.1774394516839&bid=1774394518221";

export const CtaButton = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
    return (
        <a
            href={HOTMART_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center bg-violet-600 hover:bg-violet-500 active:bg-violet-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] shadow-[0_0_30px_rgba(109,40,217,0.4)] hover:shadow-[0_0_40px_rgba(109,40,217,0.6)] ${className}`}
        >
            {children}
        </a>
    );
};
