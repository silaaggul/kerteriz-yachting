import React from 'react';
import { FEATURED_YACHTS } from '../../data/yachts';
import { ModalTopic, Yacht } from '../../types/yachting';
import { ArrowRightIcon, ArrowUpRightIcon } from '../ui/Icons';
import { SectionHeader } from '../ui/SectionHeader';
import './YachtCharterSection.css';

interface YachtCharterSectionProps {
  onOpenModal: (topic: ModalTopic) => void;
  onSelectInquiryTopic: (service: string, note: string) => void;
}

export const YachtCharterSection: React.FC<YachtCharterSectionProps> = ({
  onOpenModal,
  onSelectInquiryTopic,
}) => {
  const handleInquireYacht = (yacht: Yacht) => {
    onSelectInquiryTopic(
      'Yat Kiralama',
      `${yacht.name} (${yacht.category} · ${yacht.guests} Misafir) için müsaitlik ve özel kiralama teklifi almak istiyorum.`
    );
  };

  return (
    <section id="yat-kiralama" className="charter-section">
      <div className="container">
        <SectionHeader
          eyebrow="SEÇKİN FİLO · YAT KİRALAMA"
          title={
            <>
              Akdeniz Sularında <span className="serif-italic">Ayrıcalıklı Filomuz</span>
            </>
          }
          description="Marmaris çıkışlı özel rotalar için titizlikle bakımı yapılan, deneyimli mürettebatıyla üst düzey seyir konforu sunan seçkin yat koleksiyonumuz."
          action={
            <a href="#iletisim" className="editorial-link">
              <span>Özel Filo Katalog Talebi</span>
              <ArrowRightIcon size={14} />
            </a>
          }
        />

        <div className="charter-grid">
          {FEATURED_YACHTS.map((yacht, index) => (
            <article key={yacht.id} className="yacht-card reveal">
              <div
                className="yacht-card__media"
                onClick={() => onOpenModal({ type: 'yacht', yacht })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenModal({ type: 'yacht', yacht });
                  }
                }}
                aria-label={`${yacht.name} detaylarını incele`}
              >
                <img
                  src={yacht.image}
                  alt={`${yacht.name} — ${yacht.category}`}
                  className="yacht-card__image"
                  loading="lazy"
                />
                <span className="yacht-card__index">0{index + 1}</span>
                <span className="yacht-card__port">{yacht.homePort}</span>
              </div>

              <div className="yacht-card__body">
                <div className="yacht-card__top">
                  <span className="yacht-card__category">{yacht.category}</span>
                  <h3 className="yacht-card__name serif-title">{yacht.name}</h3>
                  <p className="yacht-card__tagline">{yacht.tagline}</p>
                </div>

                <dl className="yacht-card__specs">
                  <div className="yacht-card__spec">
                    <dt>Misafir Kapasitesi</dt>
                    <dd>{yacht.guests} Misafir</dd>
                  </div>
                  <div className="yacht-card__spec">
                    <dt>Boy / Kabin</dt>
                    <dd>
                      {yacht.lengthMeters}m · {yacht.cabins} Kabin
                    </dd>
                  </div>
                  <div className="yacht-card__spec yacht-card__spec--price">
                    <dt>Günlük Kira</dt>
                    <dd>{yacht.dailyPriceFormatted}</dd>
                  </div>
                </dl>

                <div className="yacht-card__actions">
                  <button
                    type="button"
                    className="yacht-card__detail-btn"
                    onClick={() => onOpenModal({ type: 'yacht', yacht })}
                  >
                    <span>Yat Özellikleri</span>
                    <ArrowUpRightIcon size={14} />
                  </button>

                  <a
                    href="#iletisim"
                    className="yacht-card__inquire-btn"
                    onClick={() => handleInquireYacht(yacht)}
                  >
                    <span>Rezervasyon Sor</span>
                    <ArrowRightIcon size={14} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
