import React from 'react';
import { MARKET_PREVIEW_PRODUCTS } from '../../data/marketPreview';
import { ModalTopic } from '../../types/yachting';
import { ArrowRightIcon, ArrowUpRightIcon } from '../ui/Icons';
import { SectionHeader } from '../ui/SectionHeader';
import './MarketPreviewSection.css';

interface MarketPreviewSectionProps {
  onOpenModal: (topic: ModalTopic) => void;
}

export const MarketPreviewSection: React.FC<MarketPreviewSectionProps> = ({ onOpenModal }) => {
  return (
    <section id="market" className="market-section">
      <div className="container">
        <SectionHeader
          eyebrow="KERTERİZ MARINE MARKET · ÖN İZLEME"
          title={
            <>
              Seçkin Yat Ekipmanları ve{' '}
              <span className="serif-italic">Denizcilik Ürünleri</span>
            </>
          }
          description="Açık deniz seyir güvenliğinden el işçiliği güverte aksesuarlarına kadar, Kaptan ve sörvey ekibimizin onayından geçmiş üst segment denizcilik donanımları."
          action={
            <button
              type="button"
              className="btn btn--navy"
              onClick={() => onOpenModal({ type: 'market' })}
            >
              <span>Marketi Keşfet</span>
              <ArrowRightIcon size={14} />
            </button>
          }
        />

        <div className="market-grid">
          {MARKET_PREVIEW_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="product-card reveal"
              onClick={() => onOpenModal({ type: 'market', product })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenModal({ type: 'market', product });
                }
              }}
              aria-label={`${product.name} ürün ön izlemesi`}
            >
              <div className="product-card__media">
                <img
                  src={product.image}
                  alt={`${product.name} — ${product.category}`}
                  className="product-card__image"
                  loading="lazy"
                />
                <span className="product-card__badge">{product.category}</span>
              </div>

              <div className="product-card__body">
                <div className="product-card__meta">
                  <span className="product-card__code">{product.code}</span>
                  <span className="product-card__status">{product.availabilityLabel}</span>
                </div>

                <h3 className="product-card__name serif-title">{product.name}</h3>
                <p className="product-card__spec">{product.shortSpec}</p>

                <div className="product-card__footer">
                  <div className="product-card__price-wrap">
                    <span className="product-card__price-label">Örnek Satış Fiyatı</span>
                    <strong className="product-card__price serif-title">
                      {product.priceFormatted}
                    </strong>
                  </div>

                  <span className="product-card__preview-cta">
                    <span>İncele</span>
                    <ArrowUpRightIcon size={14} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="market-banner reveal">
          <div className="market-banner__info">
            <span className="market-banner__tag">MARMARİS SHOWROOM & DİJİTAL KATALOG</span>
            <p className="market-banner__text">
              Navigasyon enstrümanları, güverte donanımı, marin tekstil ve sertifikalı
              güvenlik ekipmanlarından oluşan Kerteriz Marine Market koleksiyonunu keşfedin.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--outline-navy"
            onClick={() => onOpenModal({ type: 'market' })}
          >
            <span>Marketi Keşfet</span>
            <ArrowRightIcon size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};
