import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { getRelatedProducts } from '../data/marketCatalog';
import { MarketCategory, MarketProduct } from '../types/yachting';
import { MarketProductCard } from '../components/market/MarketProductCard';
import {
  ArrowLeftIcon,
  CheckIcon,
  CompassIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
} from '../components/ui/Icons';
import './ProductDetailPage.css';

interface ProductDetailPageProps {
  product: MarketProduct;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateMarket: (category?: MarketCategory | 'Tümü') => void;
  onSelectProduct: (slug: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onNavigateHome,
  onNavigateMarket,
  onSelectProduct,
}) => {
  const { addItem, getItemQuantity } = useCart();
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const inCartQty = getItemQuantity(product.id);
  const relatedProducts = getRelatedProducts(product, 3);

  useEffect(() => {
    setQuantity(1);
    setJustAdded(false);
  }, [product.id]);

  const handleDecrease = () => setQuantity((prev) => Math.max(1, prev - 1));
  const handleIncrease = () => setQuantity((prev) => Math.min(20, prev + 1));

  const handleAddToCart = () => {
    addItem(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="product-detail-page">
      <div className="product-detail-topbar">
        <div className="container product-detail-topbar__inner">
          <nav className="product-breadcrumb" aria-label="Sayfa konumu">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
            >
              Ana Sayfa
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/market"
              onClick={(e) => {
                e.preventDefault();
                onNavigateMarket('Tümü');
              }}
            >
              Marine Market
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/market"
              onClick={(e) => {
                e.preventDefault();
                onNavigateMarket(product.category);
              }}
            >
              {product.category}
            </a>
            <span aria-hidden="true">/</span>
            <span className="is-current">{product.name}</span>
          </nav>

          <a
            href="/market"
            className="product-detail-back"
            onClick={(e) => {
              e.preventDefault();
              onNavigateMarket('Tümü');
            }}
          >
            <ArrowLeftIcon size={14} />
            <span>Markete Dön</span>
          </a>
        </div>
      </div>

      <section className="product-detail-main">
        <div className="container">
          <div className="product-detail-grid">
            <div className="product-detail-media">
              <div className="product-detail-media__frame">
                <img
                  src={product.image}
                  alt={`${product.name} — ${product.category}`}
                  className="product-detail-media__img"
                />
                <span className="product-detail-media__badge">{product.category}</span>
              </div>

              <div className="product-detail-assurance">
                <CompassIcon size={16} />
                <div>
                  <strong>Marmaris Teknik &amp; Tedarik Güvencesi</strong>
                  <p>{product.shippingNote}</p>
                </div>
              </div>
            </div>

            <div className="product-detail-info">
              <div className="product-detail-info__meta">
                <span className="product-detail-info__code">{product.code}</span>
                <span className="product-detail-info__sep" />
                <span className="product-detail-info__status">{product.availabilityLabel}</span>
              </div>

              <h1 className="product-detail-info__title serif-title">{product.name}</h1>

              <p className="product-detail-info__short">{product.shortSpec}</p>

              <div className="product-detail-price-box">
                <div>
                  <span className="product-detail-price-box__label">Örnek Satış Fiyatı</span>
                  <strong className="product-detail-price-box__value serif-title">
                    {product.priceFormatted}
                  </strong>
                </div>
                <span className="product-detail-price-box__vat">KDV Dahil · Örnek Liste</span>
              </div>

              <p className="product-detail-info__desc">{product.description}</p>

              <div className="product-purchase-bar">
                <div className="qty-stepper" aria-label="Ürün adedi seçimi">
                  <button
                    type="button"
                    className="qty-stepper__btn"
                    onClick={handleDecrease}
                    disabled={quantity <= 1}
                    aria-label="Adedi azalt"
                  >
                    <MinusIcon size={14} />
                  </button>
                  <span className="qty-stepper__value" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    className="qty-stepper__btn"
                    onClick={handleIncrease}
                    aria-label="Adedi artır"
                  >
                    <PlusIcon size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  className={`btn product-purchase-bar__add ${
                    justAdded ? 'product-purchase-bar__add--added' : 'btn--navy'
                  }`}
                  onClick={handleAddToCart}
                >
                  {justAdded ? (
                    <>
                      <CheckIcon size={15} />
                      <span>Sepete Eklendi ({quantity} Adet)</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBagIcon size={15} />
                      <span>
                        Sepete Ekle · ₺{(product.price * quantity).toLocaleString('tr-TR')}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {inCartQty > 0 && (
                <p className="product-in-cart-note">
                  Bu üründen şu an sepetinizde <strong>{inCartQty} adet</strong> bulunmaktadır.
                </p>
              )}

              <div className="product-detail-block">
                <h2 className="product-detail-block__title">Öne Çıkan Özellikler</h2>
                <ul className="product-features-list">
                  {product.features.map((feat) => (
                    <li key={feat}>
                      <CheckIcon size={14} className="product-features-list__icon" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="product-detail-block">
                <h2 className="product-detail-block__title">Teknik Özellikler</h2>
                <dl className="product-specs-table">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="product-specs-table__row">
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="related-products" aria-labelledby="related-products-heading">
        <div className="container">
          <div className="related-products__header">
            <div>
              <span className="eyebrow">
                <span className="eyebrow__rule" />
                TAMAMLAYICI SEÇKİ
              </span>
              <h2 id="related-products-heading" className="related-products__title serif-title">
                İlgili Denizcilik Ürünleri
              </h2>
            </div>
            <a
              href="/market"
              className="editorial-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateMarket('Tümü');
              }}
            >
              <span>Tüm Kataloğu Görüntüle</span>
            </a>
          </div>

          <div className="related-products__grid">
            {relatedProducts.map((item) => (
              <MarketProductCard
                key={item.id}
                product={item}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
