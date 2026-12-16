import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { MarketProduct } from '../../types/yachting';
import { ArrowUpRightIcon, CheckIcon, ShoppingBagIcon } from '../ui/Icons';
import './MarketProductCard.css';

interface MarketProductCardProps {
  product: MarketProduct;
  onSelectProduct: (slug: string) => void;
}

export const MarketProductCard: React.FC<MarketProductCardProps> = ({
  product,
  onSelectProduct,
}) => {
  const { addItem, getItemQuantity } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const inCartQty = getItemQuantity(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="market-card">
      <a
        href={`/market/${product.slug}`}
        className="market-card__media"
        onClick={(e) => {
          e.preventDefault();
          onSelectProduct(product.slug);
        }}
        aria-label={`${product.name} detaylarını görüntüle`}
      >
        <img
          src={product.image}
          alt={`${product.name} — ${product.category}`}
          className="market-card__image"
          loading="lazy"
        />
        <span className="market-card__badge">{product.category}</span>
        {inCartQty > 0 && (
          <span className="market-card__in-cart" aria-label={`Sepette ${inCartQty} adet`}>
            Sepette: {inCartQty}
          </span>
        )}
      </a>

      <div className="market-card__body">
        <div className="market-card__meta">
          <span className="market-card__code">{product.code}</span>
          <span className="market-card__status">{product.availabilityLabel}</span>
        </div>

        <h2 className="market-card__name serif-title">
          <a
            href={`/market/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectProduct(product.slug);
            }}
          >
            {product.name}
          </a>
        </h2>

        <p className="market-card__spec">{product.shortSpec}</p>

        <div className="market-card__price-row">
          <div className="market-card__price-wrap">
            <span className="market-card__price-label">Örnek Fiyat</span>
            <strong className="market-card__price serif-title">{product.priceFormatted}</strong>
          </div>

          <a
            href={`/market/${product.slug}`}
            className="market-card__detail-link"
            onClick={(e) => {
              e.preventDefault();
              onSelectProduct(product.slug);
            }}
          >
            <span>İncele</span>
            <ArrowUpRightIcon size={13} />
          </a>
        </div>

        <button
          type="button"
          className={`btn market-card__add-btn ${
            justAdded ? 'market-card__add-btn--added' : 'btn--navy'
          }`}
          onClick={handleAddToCart}
        >
          {justAdded ? (
            <>
              <CheckIcon size={14} />
              <span>Sepete Eklendi</span>
            </>
          ) : (
            <>
              <ShoppingBagIcon size={14} />
              <span>Sepete Ekle</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
