import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import OfferDetailsSection from './components/OfferDetailsSection';
import FAQSection from './components/FAQSection';

function App() {
    return (
        <div style={{ backgroundColor: '#07080A', color: '#ffffff', minHeight: '100vh' }}>
            <Navbar />
            <main>
                <HeroSection />
                <TestimonialsSection />
                <FeaturesSection />
                <OfferDetailsSection />
                <PricingSection />
                <FAQSection />
            </main>
            <footer
                className="py-8 text-center text-sm"
                style={{
                    color: 'rgba(255,255,255,0.25)',
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    backgroundColor: '#07080A',
                }}
            >
                <p>© {new Date().getFullYear()} IA One. Todos os direitos reservados.</p>
            </footer>
        </div>
    );
}

export default App;
