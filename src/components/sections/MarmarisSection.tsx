import React from 'react';
import { MARMARIS_ANCHORAGES } from '../../data/marmaris';
import { ArrowRightIcon, MapPinIcon } from '../ui/Icons';
import { SectionHeader } from '../ui/SectionHeader';
import './MarmarisSection.css';

interface MarmarisSectionProps {
  onSelectInquiryTopic: (service: string, note: string) => void;
}

export const MarmarisSection: React.FC<MarmarisSectionProps> = ({ onSelectInquiryTopic }) => {
  return (
    <section className="marmaris-section" aria-labelledby="marmaris-heading">
      <div className="container">
        <SectionHeader
          eyebrow="DESTİNASYON · MARMARİS VE AKDENİZ"
          title={
            <span id="marmaris-heading">
              Çam Kokulu Koyların Turkuazla Buluştuğu{' '}
              <span className="serif-italic">Eşsiz Seyir Coğrafyası</span>
            </span>
          }
          description="Ege ile Akdeniz’in kucaklaştığı Marmaris; rüzgâra korunaklı derin koyları, antik kıyı mirası, dünya standartlarındaki marinaları ve yüzyıllık ahşap yatçılık geleneğiyle Doğu Akdeniz’in en prestijli mavi yolculuk merkezidir."
        />

        <div className="marmaris-gallery">
          <figure className="marmaris-gallery__primary reveal">
            <div className="marmaris-gallery__img-wrap">
              <img
                src="/images/marmaris-cove.jpg"
                alt="Marmaris ve Bozburun yarımadasında çam ormanlarıyla çevrili turkuaz koyda demirli lüks yatlar"
                loading="lazy"
              />
            </div>
            <figcaption className="marmaris-gallery__caption">
              <span>36°41&apos;N · 28°04&apos;E</span>
              <span>Marmaris – Bozburun Yarımadası Bakir Koyları</span>
            </figcaption>
          </figure>

          <figure className="marmaris-gallery__secondary reveal">
            <div className="marmaris-gallery__img-wrap">
              <img
                src="/images/marmaris-marina.jpg"
                alt="Gün batımında Marmaris koylarında demirli klasik ahşap guletler ve Akdeniz akşamı"
                loading="lazy"
              />
            </div>
            <figcaption className="marmaris-gallery__caption">
              <span>GÜN BATIMI · SELİMİYE &amp; HİSARÖNÜ</span>
              <span>Alacakaranlıkta Ahşap Gulet ve Koy Dinginliği</span>
            </figcaption>
          </figure>
        </div>

        <div className="marmaris-routes reveal">
          <div className="marmaris-routes__header">
            <div>
              <span className="marmaris-routes__kicker">SEYİR DEFTERİ · ÖZEL ROTALAR</span>
              <h3 className="marmaris-routes__title serif-title">
                Marmaris Çıkışlı Seçkin Demirleme Noktaları
              </h3>
            </div>
            <a
              href="#iletisim"
              className="editorial-link"
              onClick={() =>
                onSelectInquiryTopic(
                  'Yat Kiralama',
                  'Marmaris çıkışlı özel koy rotalarınız ve haftalık seyir programınız hakkında öneri almak istiyorum.'
                )
              }
            >
              <span>Kişiye Özel Rota Planlayın</span>
              <ArrowRightIcon size={14} />
            </a>
          </div>

          <div className="marmaris-routes__list">
            {MARMARIS_ANCHORAGES.map((spot) => (
              <div key={spot.id} className="anchorage-item">
                <div className="anchorage-item__head">
                  <h4 className="anchorage-item__name serif-title">{spot.name}</h4>
                  <span className="anchorage-item__distance">{spot.distanceNm}</span>
                </div>
                <div className="anchorage-item__coords">
                  <MapPinIcon size={13} />
                  <span>{spot.coordinates}</span>
                </div>
                <p className="anchorage-item__desc">{spot.atmosphere}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
