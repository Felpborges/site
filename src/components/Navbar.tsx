const Navbar = () => {
    return (
        <nav
            className="fixed top-0 w-full z-50 px-6 lg:px-8 py-4"
            style={{
                background: 'rgba(7,8,10,0.8)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
            }}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <img src="/logo.png" alt="IA One" className="h-9 object-contain" />

                {/* Links */}
                <div className="hidden md:flex items-center gap-8">
                    {[
                        { label: 'O Programa', href: '#programa' },
                        { label: 'Resultados', href: '#depoimentos' },
                        { label: 'Dúvidas', href: '#faq' },
                    ].map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-white/50 hover:text-white transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <a
                    href="https://pay.hotmart.com/seu-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-colors"
                >
                    Garantir Vaga
                </a>
            </div>
        </nav>
    );
};

export default Navbar;
