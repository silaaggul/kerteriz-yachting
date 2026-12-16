import React from 'react';
import { BRAND_INFO } from '../../data/navigation';
import { ArrowRightIcon } from '../ui/Icons';
import './BrandIntroSection.css';

const HERITAGE_METRICS = [
  {
    value: '15+',
    label: 'Yıllık Denizcilik Birikimi',
    detail: 'Doğu Akdeniz ve Ege sularında aktif kaptanlık ve teknik yönetim.',
  },
  {
    value: '360°',
    label: 'Bütüncül Yatçılık Evi',
    detail: 'Kiralama, tersane bakımı, sörvey danışmanlığı ve seçkin ekipman.',
  },
  {
    value: '%100',
    label: 'Sörvey & Kondisyon Güvencesi',
    detail: 'Her seyir öncesi kayıtlı teknik kontrol ve uluslararası güvenlik standardı.',
  },
  {
    value: '7/24',
    label: 'Marmaris Operasyon & Concierge',
    detail: 'Seyir süresince kesintisiz kıyı desteği ve kişiye özel rota esnekliği.',
  },
];

export const BrandIntroSection: React.FC = () => {
  return (
    <section id="hakkimizda" className="brand-intro">
      <div className="container">
        <div className="brand-intro__grid">
          <div className="brand-intro__visual reveal">
            <div className="brand-intro__frame">
              <img
                src="/images/brand-heritage.jpg"
                alt="Kerteriz Yachting tik güverte detayları ve Marmaris körfezi manzarası"
                className="brand-intro__image"
                loading="lazy"
              />
            </div>
            <div className="brand-intro__caption">
              <span className="brand-intro__caption-code">{BRAND_INFO.bearing}</span>
              <p className="brand-intro__caption-text serif-italic">
                “Denizde gerçek lüks, doğru kerterizi bilen güvenilir bir ekiple yola çıkmaktır.”
              </p>
            </div>
          </div>

          <div className="brand-intro__narrative reveal">
            <span className="eyebrow">
              <span className="eyebrow__rule" />
              HAKKIMIZDA · MARMARİS MERKEZLİ DENİZCİLİK MİRASI
            </span>

            <h2 className="brand-intro__title serif-title">
              Denizcilikte Doğru Kerteriz,{' '}
              <span className="serif-italic">Kusursuz Bir Yolculuğun</span> Başlangıcıdır.
            </h2>

            <p className="brand-intro__lead">
              Adını denizcilikte yön ve hedef tayininin en temel kavramı olan{' '}
              <strong>kerterizden</strong> alan Kerteriz Yachting; Muğla, Marmaris merkezli
              yapısıyla Akdeniz yatçılık kültürünü uluslararası mühendislik ve konukseverlik
              standartlarıyla buluşturur.
            </p>

            <p className="brand-intro__body">
              Mürettebatlı lüks yat kiralamadan tersane düzeyinde periyodik bakım ve onarıma,
              bağımsız sörvey danışmanlığından seçkin yat ekipmanları tedarikine kadar her
              alanda; güven, şeffaflık, teknik disiplin ve kişiye özel hizmet anlayışıyla
              yat sahiplerinin ve misafirlerimizin yanındayız.
            </p>

            <div className="brand-intro__metrics">
              {HERITAGE_METRICS.map((metric) => (
                <div key={metric.label} className="brand-intro__metric">
                  <span className="brand-intro__metric-value serif-title">{metric.value}</span>
                  <strong className="brand-intro__metric-label">{metric.label}</strong>
                  <p className="brand-intro__metric-detail">{metric.detail}</p>
                </div>
              ))}
            </div>

            <div className="brand-intro__cta-row">
              <a href="#iletisim" className="editorial-link">
                <span>Özel Danışmanımızla Tanışın</span>
                <ArrowRightIcon size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
