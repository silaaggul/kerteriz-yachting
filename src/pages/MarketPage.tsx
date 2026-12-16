import React, { useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { MARKET_CATALOG, MARKET_CATEGORIES } from '../data/marketCatalog';
import { BRAND_INFO } from '../data/navigation';
import { MarketCategory, MarketSortOption } from '../types/yachting';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
  CompassIcon,
  SearchIcon,
  ShoppingBagIcon,
} from '../components/ui/Icons';
import { MarketProductCard } from '../components/market/MarketProductCard';
import './MarketPage.css';

interface MarketPageProps {
  initialCategory?: MarketCategory | 'Tümü';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCart: () => void;
  onSelectProduct: (slug: string) => void;
}

const SORT_OPTIONS: { value: MarketSortOption; label: string }[] = [
  { value: 'featured', label: 'Öne Çıkanlar' },
  { value: 'price-asc', label: 'Fiyat: Düşükten Yükseğe' },
  { value: 'price-desc', label: 'Fiyat: Yüksekten Düşüğe' },
  { value: 'name-asc', label: 'İsim: A – Z' },
];

export const MarketPage: React.FC<MarketPageProps> = ({
  initialCategory = 'Tümü',
  onNavigateHome,
  onNavigateCart,
  onSelectProduct,
}) => {
  const { totalItems, subtotal } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<MarketCategory | 'Tümü'>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<MarketSortOption>('featured');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Tümü: MARKET_CATALOG.length };
    MARKET_CATEGORIES.forEach((cat) => {
      counts[cat] = MARKET_CATALOG.filter((item) => item.category === cat).length;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase('tr-TR');

    const matched = MARKET_CATALOG.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Tümü' || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const searchableText = [
        product.name,
        product.category,
        product.code,
        product.shortSpec,
        product.description,
      ]
        .join(' ')
        .toLocaleLowerCase('tr-TR');

      return searchableText.includes(normalizedQuery);
    });

    const sorted = [...matched];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name, 'tr-TR'));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
        break;
    }

    return sorted;
  }, [selectedCategory, searchQuery, sortBy]);

  const hasActiveFilters = selectedCategory !== 'Tümü' || searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory('Tümü');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="market-page">
      <section className="market-hero">
        <div className="container">
          <nav className="market-breadcrumb" aria-label="Sayfa konumu">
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
            <span className="is-current">Marine Market</span>
          </nav>

          <div className="market-hero__grid">
            <div className="market-hero__copy">
              <span className="eyebrow eyebrow--on-dark">
                <span className="eyebrow__rule" />
                KERTERİZ MARINE MARKET · MARMARİS KOLEKSİYONU
              </span>
              <h1 className="market-hero__title serif-title">
                Seçkin Yat Ekipmanları ve{' '}
                <span className="serif-italic">Denizcilik Donanımları</span>
              </h1>
              <p className="market-hero__desc">
                Açık deniz seyir pusulalarından 316L paslanmaz güverte donanımlarına,
                sertifikalı güvenlik ekipmanlarından Birmanya tiki bakım kitlerine kadar
                kaptanlarımızın onayından geçmiş profesyonel denizcilik koleksiyonu.
              </p>
            </div>

            <aside className="market-hero__cart-panel" aria-label="Sepet özeti">
              <div className="market-hero__cart-top">
                <span className="market-hero__cart-label">
                  <ShoppingBagIcon size={15} />
                  <span>SEPET DURUMU</span>
                </span>
                <span className="market-hero__cart-badge">{totalItems} Ürün</span>
              </div>
              <div className="market-hero__cart-total serif-title">
                ₺{subtotal.toLocaleString('tr-TR')}
              </div>
              <p className="market-hero__cart-note">
                Seçtiğiniz denizcilik ürünleri sepetinizde güvenle saklanır. Adetleri düzenlemek
                ve örnek sipariş özetini görmek için sepetinize geçebilirsiniz.
              </p>
              <a
                href="/cart"
                className="btn btn--gold-outline market-hero__cart-btn"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateCart();
                }}
              >
                <span>Sepete Git</span>
                <ArrowRightIcon size={14} />
              </a>
              <div className="market-hero__coords">
                <CompassIcon size={14} />
                <span>{BRAND_INFO.coordinates} · MARMARİS</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="market-catalog" aria-label="Ürün kataloğu ve filtreler">
        <div className="container">
          <div className="market-controls">
            <div className="market-categories" role="tablist" aria-label="Ürün kategorileri">
              {(['Tümü', ...MARKET_CATEGORIES] as const).map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`market-cat-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <span>{category}</span>
                    <span className="market-cat-btn__count">{categoryCounts[category]}</span>
                  </button>
                );
              })}
            </div>

            <div className="market-toolbar">
              <div className="market-search">
                <SearchIcon size={16} className="market-search__icon" />
                <label htmlFor="market-search-input" className="sr-only">
                  Ürün ara
                </label>
                <input
                  id="market-search-input"
                  type="search"
                  placeholder="Ürün adı, kodu veya özelliği ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="market-search__input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="market-search__clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Aramayı temizle"
                  >
                    <CloseIcon size={14} />
                  </button>
                )}
              </div>

              <div className="market-sort">
                <label htmlFor="market-sort-select" className="market-sort__label">
                  Sıralama
                </label>
                <select
                  id="market-sort-select"
                  className="market-sort__select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as MarketSortOption)}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="market-results-bar">
              <p className="market-results-bar__count">
                <strong>{filteredProducts.length}</strong> ürün listeleniyor
                {selectedCategory !== 'Tümü' && (
                  <span>
                    {' '}
                    · Kategori: <strong>{selectedCategory}</strong>
                  </span>
                )}
                {searchQuery.trim() && (
                  <span>
                    {' '}
                    · Arama: <strong>&ldquo;{searchQuery.trim()}&rdquo;</strong>
                  </span>
                )}
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="market-results-bar__reset"
                  onClick={resetFilters}
                >
                  Filtreleri Temizle
                </button>
              )}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="market-catalog__grid">
              {filteredProducts.map((product) => (
                <MarketProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          ) : (
            <div className="market-empty">
              <span className="eyebrow">SONUÇ BULUNAMADI</span>
              <h2 className="market-empty__title serif-title">
                Aramanızla eşleşen bir denizcilik ürünü bulunamadı.
              </h2>
              <p className="market-empty__desc">
                Farklı bir anahtar kelime deneyebilir veya tüm kategorileri görüntüleyerek
                koleksiyonu incelemeye devam edebilirsiniz.
              </p>
              <button type="button" className="btn btn--navy" onClick={resetFilters}>
                <span>Tüm Ürünleri Göster</span>
              </button>
            </div>
          )}

          <div className="market-footer-cta">
            <div className="market-footer-cta__text">
              <span className="eyebrow">ÖZEL FİLO TEDARİKİ &amp; KURUMSAL DESTEK</span>
              <h2 className="market-footer-cta__title serif-title">
                Tekneniz İçin Özel Donanım veya Toplu Tedarik mi Arıyorsunuz?
              </h2>
              <p>
                Marmaris merkezli teknik tedarik ekibimiz, yatınızın sınıfına ve bayrak
                gereksinimlerine uygun özel ekipman listesini sizin için hazırlasın.
              </p>
            </div>
            <div className="market-footer-cta__actions">
              <a
                href="/#iletisim"
                className="btn btn--navy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome('iletisim');
                }}
              >
                <span>Tedarik Ekibine Ulaşın</span>
                <ArrowRightIcon size={14} />
              </a>
              <a
                href="/"
                className="editorial-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
              >
                <ArrowLeftIcon size={14} />
                <span>Ana Sayfaya Dön</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
