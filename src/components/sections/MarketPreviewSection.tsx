import React from 'react';
import { MARKET_PREVIEW_PRODUCTS } from '../../data/marketPreview';
import { ArrowRightIcon, ArrowUpRightIcon } from '../ui/Icons';
import { SectionHeader } from '../ui/SectionHeader';
import './MarketPreviewSection.css';

interface MarketPreviewSectionProps {
  onNavigateMarket: () => void;
  onSelectProduct: (slug: string) => void;
}

export const MarketPreviewSection: React.FC<MarketPreviewSectionProps> = ({
  onNavigateMarket,
  onSelectProduct,
}) => {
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
            <a
              href="/market"
              className="btn btn--navy"
              onClick={(e) => {
                e.preventDefault();
                onNavigateMarket();
              }}
            >
              <span>Marketi Keşfet</span>
              <ArrowRightIcon size={14} />
            </a>
          }
        />

        <div className="market-grid">
          {MARKET_PREVIEW_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="product-card reveal"
              onClick={() => onSelectProduct(product.slug)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProduct(product.slug);
                }
              }}
              aria-label={`${product.name} ürün detay sayfasını aç`}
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
            <span className="market-banner__tag">MARMARİS SHOWROOM &amp; DİJİTAL KATALOG</span>
            <p className="market-banner__text">
              Navigasyon enstrümanları, güverte donanımı, tekne bakım ürünleri ve sertifikalı
              güvenlik ekipmanlarından oluşan Kerteriz Marine Market koleksiyonunu keşfedin.
            </p>
          </div>
          <a
            href="/market"
            className="btn btn--outline-navy"
            onClick={(e) => {
              e.preventDefault();
              onNavigateMarket();
            }}
          >
            <span>Marketi Keşfet</span>
            <ArrowRightIcon size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};
