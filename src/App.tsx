import React, { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { BrandIntroSection } from './components/sections/BrandIntroSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { MarketPreviewSection } from './components/sections/MarketPreviewSection';
import { MarmarisSection } from './components/sections/MarmarisSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { WhyKerterizSection } from './components/sections/WhyKerterizSection';
import { YachtCharterSection } from './components/sections/YachtCharterSection';
import { DetailModal } from './components/ui/DetailModal';
import { ModalTopic } from './types/yachting';

const TRACKED_SECTIONS = [
  'ana-sayfa',
  'hakkimizda',
  'yat-kiralama',
  'hizmetlerimiz',
  'market',
  'iletisim',
];

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('ana-sayfa');
  const [modalTopic, setModalTopic] = useState<ModalTopic | null>(null);
  const [selectedService, setSelectedService] = useState<string>('Yat Kiralama');
  const [prefillMessage, setPrefillMessage] = useState<string>('');

  useEffect(() => {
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
  }, []);

  useEffect(() => {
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
  }, []);

  const handleSelectInquiryTopic = (service: string, note: string) => {
    setSelectedService(service);
    setPrefillMessage(note);
  };

  return (
    <div className="kerteriz-app">
      <Navbar activeSection={activeSection} />

      <main>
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
        <MarketPreviewSection onOpenModal={setModalTopic} />
        <WhyKerterizSection />
        <MarmarisSection onSelectInquiryTopic={handleSelectInquiryTopic} />
        <ContactSection
          selectedService={selectedService}
          prefillMessage={prefillMessage}
        />
      </main>

      <Footer onOpenModal={setModalTopic} />

      <DetailModal
        topic={modalTopic}
        onClose={() => setModalTopic(null)}
        onInquire={handleSelectInquiryTopic}
      />
    </div>
  );
};

export default App;
