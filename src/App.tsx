import React, { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CartToast } from './components/market/CartToast';
import { BrandIntroSection } from './components/sections/BrandIntroSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { MarketPreviewSection } from './components/sections/MarketPreviewSection';
import { MarmarisSection } from './components/sections/MarmarisSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { WhyKerterizSection } from './components/sections/WhyKerterizSection';
import { YachtCharterSection } from './components/sections/YachtCharterSection';
import { DetailModal } from './components/ui/DetailModal';
import { CartProvider } from './context/CartContext';
import { getProductBySlug } from './data/marketCatalog';
import { CartPage } from './pages/CartPage';
import { MarketPage } from './pages/MarketPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { MarketCategory, ModalTopic } from './types/yachting';

const TRACKED_SECTIONS = [
  'ana-sayfa',
  'hakkimizda',
  'yat-kiralama',
  'hizmetlerimiz',
  'market',
  'iletisim',
];

type RouteState =
  | { view: 'home' }
  | { view: 'market'; category: MarketCategory | 'Tümü' }
  | { view: 'product'; slug: string }
  | { view: 'cart' };

const parsePathname = (pathname: string): RouteState => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/cart') {
    return { view: 'cart' };
  }
  if (clean === '/market') {
    return { view: 'market', category: 'Tümü' };
  }
  if (clean.startsWith('/market/')) {
    const slug = decodeURIComponent(clean.slice('/market/'.length));
    if (getProductBySlug(slug)) {
      return { view: 'product', slug };
    }
    return { view: 'market', category: 'Tümü' };
  }
  return { view: 'home' };
};

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteState>(() => parsePathname(window.location.pathname));
  const [activeSection, setActiveSection] = useState<string>('ana-sayfa');
  const [modalTopic, setModalTopic] = useState<ModalTopic | null>(null);
  const [selectedService, setSelectedService] = useState<string>('Yat Kiralama');
  const [prefillMessage, setPrefillMessage] = useState<string>('');

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route.view !== 'home') return;

    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, [route.view]);

  useEffect(() => {
    if (route.view !== 'home') return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => sectionObserver.disconnect();
  }, [route.view]);

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId || sectionId === 'ana-sayfa') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navigateHome = useCallback(
    (sectionId?: string) => {
      const nextUrl = sectionId && sectionId !== 'ana-sayfa' ? `/#${sectionId}` : '/';
      if (route.view !== 'home') {
        window.history.pushState({}, '', nextUrl);
        setRoute({ view: 'home' });
        window.requestAnimationFrame(() => {
          window.setTimeout(() => scrollToSection(sectionId), 60);
        });
      } else {
        window.history.replaceState({}, '', nextUrl);
        scrollToSection(sectionId);
      }
    },
    [route.view, scrollToSection]
  );

  const navigateMarket = useCallback((category: MarketCategory | 'Tümü' = 'Tümü') => {
    window.history.pushState({}, '', '/market');
    setRoute({ view: 'market', category });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const navigateProduct = useCallback((slug: string) => {
    window.history.pushState({}, '', `/market/${slug}`);
    setRoute({ view: 'product', slug });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const navigateCart = useCallback(() => {
    window.history.pushState({}, '', '/cart');
    setRoute({ view: 'cart' });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleSelectInquiryTopic = (service: string, note: string) => {
    setSelectedService(service);
    setPrefillMessage(note);
  };

  const activeProduct = route.view === 'product' ? getProductBySlug(route.slug) : undefined;

  return (
    <CartProvider>
      <div className="kerteriz-app">
        <Navbar
          activeSection={activeSection}
          currentView={route.view}
          onNavigateHome={navigateHome}
          onNavigateMarket={() => navigateMarket('Tümü')}
          onNavigateCart={navigateCart}
        />

        <main>
          {route.view === 'home' && (
            <>
              <HeroSection />
              <BrandIntroSection />
              <YachtCharterSection
                onOpenModal={setModalTopic}
                onSelectInquiryTopic={handleSelectInquiryTopic}
              />
              <ServicesSection
                onOpenModal={setModalTopic}
                onSelectInquiryTopic={handleSelectInquiryTopic}
              />
              <MarketPreviewSection
                onNavigateMarket={() => navigateMarket('Tümü')}
                onSelectProduct={navigateProduct}
              />
              <WhyKerterizSection />
              <MarmarisSection onSelectInquiryTopic={handleSelectInquiryTopic} />
              <ContactSection
                selectedService={selectedService}
                prefillMessage={prefillMessage}
              />
            </>
          )}

          {route.view === 'market' && (
            <MarketPage
              key={route.category}
              initialCategory={route.category}
              onNavigateHome={navigateHome}
              onNavigateCart={navigateCart}
              onSelectProduct={navigateProduct}
            />
          )}

          {route.view === 'product' && activeProduct && (
            <ProductDetailPage
              product={activeProduct}
              onNavigateHome={navigateHome}
              onNavigateMarket={navigateMarket}
              onSelectProduct={navigateProduct}
            />
          )}

          {route.view === 'cart' && (
            <CartPage
              onNavigateHome={navigateHome}
              onNavigateMarket={() => navigateMarket('Tümü')}
              onSelectProduct={navigateProduct}
            />
          )}
        </main>

        <Footer onNavigateHome={navigateHome} onNavigateMarket={navigateMarket} />

        <DetailModal
          topic={modalTopic}
          onClose={() => setModalTopic(null)}
          onInquire={handleSelectInquiryTopic}
        />

        {route.view !== 'cart' && <CartToast onNavigateCart={navigateCart} />}
      </div>
    </CartProvider>
  );
};

export default App;
