import { useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { TrustSection } from './components/sections/TrustSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { DealsSection } from './components/sections/DealsSection';
import { GlobalSection } from './components/sections/GlobalSection';
import { SellersSection } from './components/sections/SellersSection';
import { CTASection } from './components/sections/CTASection';
import { useSmoothScroll } from './hooks/useSmoothScroll';

function App() {
  useSmoothScroll();

  useEffect(() => {
    // Preload images
    const preloadImages = [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f',
    ];

    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = `${src}?w=500&h=500&fit=crop`;
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <TrustSection />
        <FeaturesSection />
        <HowItWorksSection />
        <DealsSection />
        <GlobalSection />
        <SellersSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
