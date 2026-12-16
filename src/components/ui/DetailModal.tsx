import React, { useEffect } from 'react';
import { ModalTopic } from '../../types/yachting';
import { ArrowRightIcon, CheckIcon, CloseIcon } from './Icons';
import './DetailModal.css';

interface DetailModalProps {
  topic: ModalTopic | null;
  onClose: () => void;
  onInquire: (service: string, note: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ topic, onClose, onInquire }) => {
  useEffect(() => {
    if (!topic) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [topic, onClose]);

  if (!topic) return null;

  return (
    <div className="dossier-modal" role="dialog" aria-modal="true">
      <div className="dossier-modal__backdrop" onClick={onClose} />
      <aside className="dossier-modal__sheet">
        <div className="dossier-modal__topbar">
          <span className="dossier-modal__eyebrow">
            {topic.type === 'yacht' && 'YAT TEKNİK DOSYASI'}
            {topic.type === 'service' && 'HİZMET PROTOKOLÜ'}
            {topic.type === 'market' && 'KERTERİZ MARINE MARKET · ÖN İZLEME'}
          </span>
          <button
            type="button"
            className="dossier-modal__close"
            onClick={onClose}
            aria-label="Pencereyi Kapat"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {topic.type === 'yacht' && (
          <div className="dossier-modal__content">
            <div className="dossier-modal__media">
              <img src={topic.yacht.image} alt={topic.yacht.name} />
            </div>
            <span className="dossier-modal__tag">{topic.yacht.category}</span>
            <h3 className="dossier-modal__title serif-title">{topic.yacht.name}</h3>
            <p className="dossier-modal__desc">{topic.yacht.tagline}</p>

            <dl className="dossier-modal__specs">
              <div>
                <dt>Bağlama Limanı</dt>
                <dd>{topic.yacht.homePort}</dd>
              </div>
              <div>
                <dt>Misafir Kapasitesi</dt>
                <dd>{topic.yacht.guests} Misafir</dd>
              </div>
              <div>
                <dt>Tam Boy / Kabin</dt>
                <dd>
                  {topic.yacht.lengthMeters} Metre · {topic.yacht.cabins} Kabin
                </dd>
              </div>
              <div>
                <dt>Mürettebat</dt>
                <dd>{topic.yacht.crewCount} Kişilik Profesyonel Ekip</dd>
              </div>
              <div className="dossier-modal__specs-highlight">
                <dt>Örnek Günlük Kira</dt>
                <dd>{topic.yacht.dailyPriceFormatted}</dd>
              </div>
            </dl>

            <h4 className="dossier-modal__subhead">Öne Çıkan Donanım ve Ayrıcalıklar</h4>
            <ul className="dossier-modal__list">
              {topic.yacht.highlights.map((h) => (
                <li key={h}>
                  <CheckIcon size={14} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <a
              href="#iletisim"
              className="btn btn--navy dossier-modal__cta"
              onClick={() => {
                onInquire(
                  'Yat Kiralama',
                  `${topic.yacht.name} için tercih edilen tarihlerde müsaitlik ve özel rota teklifi talep ediyorum.`
                );
                onClose();
              }}
            >
              <span>Bu Yat İçin Özel Teklif Alın</span>
              <ArrowRightIcon size={14} />
            </a>
          </div>
        )}

        {topic.type === 'service' && (
          <div className="dossier-modal__content">
            <div className="dossier-modal__media">
              <img src={topic.service.image} alt={topic.service.title} />
            </div>
            <span className="dossier-modal__tag">{topic.service.subtitle}</span>
            <h3 className="dossier-modal__title serif-title">{topic.service.title}</h3>
            <p className="dossier-modal__desc">{topic.service.description}</p>

            <h4 className="dossier-modal__subhead">Hizmet Kapsamı</h4>
            <ul className="dossier-modal__list">
              {topic.service.deliverables.map((d) => (
                <li key={d}>
                  <CheckIcon size={14} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <a
              href="#iletisim"
              className="btn btn--navy dossier-modal__cta"
              onClick={() => {
                onInquire(
                  topic.service.title,
                  `${topic.service.title} kapsamında uzman ekibinizle görüşmek istiyorum.`
                );
                onClose();
              }}
            >
              <span>{topic.service.ctaLabel}</span>
              <ArrowRightIcon size={14} />
            </a>
          </div>
        )}

        {topic.type === 'market' && (
          <div className="dossier-modal__content">
            {topic.product ? (
              <>
                <div className="dossier-modal__media dossier-modal__media--square">
                  <img src={topic.product.image} alt={topic.product.name} />
                </div>
                <span className="dossier-modal__tag">
                  {topic.product.category} · {topic.product.code}
                </span>
                <h3 className="dossier-modal__title serif-title">{topic.product.name}</h3>
                <p className="dossier-modal__price serif-title">
                  {topic.product.priceFormatted}
                </p>
                <p className="dossier-modal__desc">{topic.product.description}</p>

                <div className="dossier-modal__notice">
                  <strong>Marmaris Showroom & Tedarik Bilgisi</strong>
                  <p>
                    Dijital mağaza katalog entegrasyonumuz hazırlanmaktadır. Bu ürün ve
                    kurumsal tekne donanım talepleriniz için Marmaris ekibimizle doğrudan
                    iletişime geçebilirsiniz.
                  </p>
                </div>

                <a
                  href="#iletisim"
                  className="btn btn--navy dossier-modal__cta"
                  onClick={() => {
                    onInquire(
                      'Yat Ekipmanları & Market',
                      `${topic.product?.name} (${topic.product?.code}) ürünü hakkında stok ve tedarik bilgisi almak istiyorum.`
                    );
                    onClose();
                  }}
                >
                  <span>Ürün Tedarik Talebi Oluştur</span>
                  <ArrowRightIcon size={14} />
                </a>
              </>
            ) : (
              <>
                <span className="dossier-modal__tag">KERTERİZ MARINE ATELIER</span>
                <h3 className="dossier-modal__title serif-title">
                  Kerteriz Marine Market Koleksiyonu
                </h3>
                <p className="dossier-modal__desc">
                  Marmaris merkezli tedarik ağımızla; açık deniz navigasyon enstrümanları,
                  el işçiliği güverte aksesuarları, bağlama donanımları ve uluslararası
                  sertifikalı deniz güvenlik ekipmanlarını yat sahipleri ve kaptanlarla
                  buluşturuyoruz.
                </p>

                <ul className="dossier-modal__list">
                  <li>
                    <CheckIcon size={14} />
                    <span>Profesyonel Navigasyon ve Seyir Enstrümanları</span>
                  </li>
                  <li>
                    <CheckIcon size={14} />
                    <span>316L Paslanmaz Güverte Donanımı ve Marin Deri Aksesuarlar</span>
                  </li>
                  <li>
                    <CheckIcon size={14} />
                    <span>SOLAS & ISO Standartlarında Açık Deniz Güvenlik Ekipmanları</span>
                  </li>
                  <li>
                    <CheckIcon size={14} />
                    <span>Yat Filolarına Özel Toptan Kumanya ve Teknik Malzeme Tedariki</span>
                  </li>
                </ul>

                <div className="dossier-modal__notice">
                  <strong>Katalog & Kurumsal Sipariş</strong>
                  <p>
                    Online market katalog ve doğrudan sipariş modülümüz yakında erişime
                    açılacaktır. Mevcut ürün listemiz ve Marmaris marina teslimatlı
                    siparişleriniz için ekibimize ulaşabilirsiniz.
                  </p>
                </div>

                <a
                  href="#iletisim"
                  className="btn btn--navy dossier-modal__cta"
                  onClick={() => {
                    onInquire(
                      'Yat Ekipmanları & Market',
                      'Kerteriz Marine Market güncel ekipman kataloğu ve tedarik koşullarınız hakkında bilgi almak istiyorum.'
                    );
                    onClose();
                  }}
                >
                  <span>Ekipman Kataloğu Talep Edin</span>
                  <ArrowRightIcon size={14} />
                </a>
              </>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
