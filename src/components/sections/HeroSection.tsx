import React from 'react';
import { BRAND_INFO } from '../../data/navigation';
import { ArrowRightIcon, CompassIcon } from '../ui/Icons';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
  return (
    <section id="ana-sayfa" className="hero" aria-label="Kerteriz Yachting Karşılama">
      <div className="hero__media">
        <img
          src="/images/hero-yacht.jpg"
          alt="Marmaris turkuaz koylarında demirli Kerteriz Yachting lüks yatı"
          className="hero__image"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__bearing">
            <CompassIcon size={16} />
            <span>{BRAND_INFO.coordinates}</span>
            <span className="hero__bearing-sep" />
            <span>MARMARİS · AKDENİZ</span>
          </div>

          <h1 className="hero__title serif-title">
            Akdeniz&apos;in Özgürlüğünü Keşfedin.
          </h1>

          <p className="hero__subtitle">
            Kerteriz Yachting ile denizde ayrıcalıklı bir deneyim, profesyonel hizmet ve
            kusursuz bir yolculuk.
          </p>

          <div className="hero__actions">
            <a href="#yat-kiralama" className="btn btn--primary-light">
              <span>Yatlarımızı Keşfedin</span>
              <ArrowRightIcon />
            </a>
            <a href="#hizmetlerimiz" className="btn btn--outline-light">
              <span>Hizmetlerimizi İnceleyin</span>
            </a>
          </div>
        </div>

        <div className="hero__telemetry" aria-label="Denizcilik Özeti">
          <div className="hero__telemetry-item">
            <span className="hero__telemetry-label">ANA LİMAN</span>
            <strong className="hero__telemetry-value">Marmaris, Muğla</strong>
          </div>
          <div className="hero__telemetry-item">
            <span className="hero__telemetry-label">UZMANLIK ALANLARI</span>
            <strong className="hero__telemetry-value">
              Kiralama · Teknik Bakım · Danışmanlık · Market
            </strong>
          </div>
          <div className="hero__telemetry-item">
            <span className="hero__telemetry-label">SEYİR HAVZASI</span>
            <strong className="hero__telemetry-value">
              Bozburun · Hisarönü · Göcek · Ege Kıyıları
            </strong>
          </div>
          <a href="#hakkimizda" className="hero__scroll" aria-label="Aşağı Kaydır">
            <span className="hero__scroll-text">KEŞFET</span>
            <span className="hero__scroll-line" />
          </a>
        </div>
      </div>
    </section>
  );
};
