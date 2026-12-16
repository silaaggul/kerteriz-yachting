import React, { useMemo, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import { BRAND_INFO } from '../data/navigation';
import { CartItem } from '../types/yachting';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CompassIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  TrashIcon,
} from '../components/ui/Icons';
import './CartPage.css';

interface CartPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateMarket: () => void;
  onSelectProduct: (slug: string) => void;
}

interface CheckoutFormState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
}

interface CheckoutFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  address?: string;
}

interface DemoOrderConfirmation {
  orderNumber: string;
  createdAt: string;
  customer: CheckoutFormState;
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  shippingFee: number;
  grandTotal: number;
}

const FREE_SHIPPING_THRESHOLD = 15000;
const STANDARD_SHIPPING_FEE = 450;

const formatTRY = (amount: number): string => `₺${amount.toLocaleString('tr-TR')}`;

const generateDemoOrderNumber = (): string => {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `KRZ-${year}-${suffix}`;
};

export const CartPage: React.FC<CartPageProps> = ({
  onNavigateHome,
  onNavigateMarket,
  onSelectProduct,
}) => {
  const { items, totalItems, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  const [showCheckout, setShowCheckout] = useState(false);
  const [form, setForm] = useState<CheckoutFormState>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState<CheckoutFormErrors>({});
  const [confirmation, setConfirmation] = useState<DemoOrderConfirmation | null>(null);
  const checkoutSectionRef = useRef<HTMLDivElement | null>(null);

  const shippingFee = useMemo(() => {
    if (items.length === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [items.length, subtotal]);

  const grandTotal = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleOpenCheckout = () => {
    setShowCheckout(true);
    window.requestAnimationFrame(() => {
      checkoutSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleFieldChange = (field: keyof CheckoutFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): CheckoutFormErrors => {
    const nextErrors: CheckoutFormErrors = {};
    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedAddress = form.address.trim();

    if (trimmedName.length < 3) {
      nextErrors.fullName = 'Lütfen adınızı ve soyadınızı eksiksiz giriniz.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = 'Lütfen geçerli bir e-posta adresi giriniz.';
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Lütfen geçerli bir telefon numarası giriniz.';
    }

    if (trimmedAddress.length < 10) {
      nextErrors.address = 'Lütfen teslimat veya marina adresinizi detaylı giriniz.';
    }

    return nextErrors;
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const orderSnapshot: DemoOrderConfirmation = {
      orderNumber: generateDemoOrderNumber(),
      createdAt: new Date().toLocaleString('tr-TR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      },
      items: items.map((item) => ({ ...item })),
      totalItems,
      subtotal,
      shippingFee,
      grandTotal,
    };

    setConfirmation(orderSnapshot);
    clearCart();
    setShowCheckout(false);
    setForm({ fullName: '', email: '', phone: '', address: '' });
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="cart-page">
      <section className="cart-hero">
        <div className="container">
          <nav className="cart-breadcrumb" aria-label="Sayfa konumu">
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
                onNavigateMarket();
              }}
            >
              Marine Market
            </a>
            <span aria-hidden="true">/</span>
            <span className="is-current">Sepet</span>
          </nav>

          <div className="cart-hero__row">
            <div>
              <span className="eyebrow eyebrow--on-dark">
                <span className="eyebrow__rule" />
                KERTERİZ MARINE MARKET · SEPET VE SİPARİŞ ÖZETİ
              </span>
              <h1 className="cart-hero__title serif-title">
                {confirmation ? (
                  <>
                    Örnek Sipariş <span className="serif-italic">Onayı</span>
                  </>
                ) : (
                  <>
                    Alışveriş <span className="serif-italic">Sepetiniz</span>
                  </>
                )}
              </h1>
            </div>

            <a
              href="/market"
              className="cart-hero__back"
              onClick={(e) => {
                e.preventDefault();
                onNavigateMarket();
              }}
            >
              <ArrowLeftIcon size={14} />
              <span>Alışverişe Devam Et</span>
            </a>
          </div>
        </div>
      </section>

      <section className="cart-body">
        <div className="container">
          {confirmation ? (
            <div className="order-confirmation" role="status" aria-live="polite">
              <div className="order-confirmation__header">
                <span className="order-confirmation__icon">
                  <CheckIcon size={24} />
                </span>
                <div>
                  <span className="eyebrow">ÖRNEK SİPARİŞ ÖZETİ OLUŞTURULDU</span>
                  <h2 className="order-confirmation__title serif-title">
                    Teşekkür Ederiz, {confirmation.customer.fullName}.
                  </h2>
                  <p className="order-confirmation__subtitle">
                    Örnek sipariş kaydınız tasarım ön izlemesi kapsamında başarıyla oluşturuldu.
                  </p>
                </div>
              </div>

              <div className="order-confirmation__notice">
                <strong>Tasarım Projesi Bilgilendirmesi</strong>
                <p>
                  Bu ekran Kerteriz Yachting tasarım projesi kapsamında örnek sipariş onay
                  deneyimini göstermek amacıyla oluşturulmuştur. Gerçek bir ödeme alınmamış
                  ve herhangi bir sunucuya gerçek sipariş gönderimi yapılmamıştır.
                </p>
              </div>

              <div className="order-confirmation__meta">
                <div>
                  <span>Örnek Sipariş No</span>
                  <strong>{confirmation.orderNumber}</strong>
                </div>
                <div>
                  <span>Tarih</span>
                  <strong>{confirmation.createdAt}</strong>
                </div>
                <div>
                  <span>Toplam Ürün</span>
                  <strong>{confirmation.totalItems} Adet</strong>
                </div>
                <div>
                  <span>Genel Toplam</span>
                  <strong className="serif-title">{formatTRY(confirmation.grandTotal)}</strong>
                </div>
              </div>

              <div className="order-confirmation__grid">
                <div className="order-confirmation__card">
                  <h3>Teslimat Bilgileri</h3>
                  <dl className="order-confirmation__dl">
                    <div>
                      <dt>Ad Soyad</dt>
                      <dd>{confirmation.customer.fullName}</dd>
                    </div>
                    <div>
                      <dt>E-Posta</dt>
                      <dd>{confirmation.customer.email}</dd>
                    </div>
                    <div>
                      <dt>Telefon</dt>
                      <dd>{confirmation.customer.phone}</dd>
                    </div>
                    <div>
                      <dt>Teslimat / Marina Adresi</dt>
                      <dd>{confirmation.customer.address}</dd>
                    </div>
                  </dl>
                </div>

                <div className="order-confirmation__card">
                  <h3>Sipariş Edilen Ürünler</h3>
                  <ul className="order-confirmation__items">
                    {confirmation.items.map((item) => (
                      <li key={item.product.id}>
                        <div>
                          <strong>{item.product.name}</strong>
                          <span>
                            {item.quantity} adet × {item.product.priceFormatted}
                          </span>
                        </div>
                        <span>{formatTRY(item.product.price * item.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="order-confirmation__totals">
                    <div>
                      <span>Ara Toplam</span>
                      <span>{formatTRY(confirmation.subtotal)}</span>
                    </div>
                    <div>
                      <span>Örnek Kargo</span>
                      <span>
                        {confirmation.shippingFee === 0
                          ? 'Ücretsiz (Marina / Sigortalı)'
                          : formatTRY(confirmation.shippingFee)}
                      </span>
                    </div>
                    <div className="is-grand">
                      <span>Genel Toplam</span>
                      <strong className="serif-title">{formatTRY(confirmation.grandTotal)}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-confirmation__actions">
                <a
                  href="/market"
                  className="btn btn--navy"
                  onClick={(e) => {
                    e.preventDefault();
                    setConfirmation(null);
                    onNavigateMarket();
                  }}
                >
                  <span>Markete Dön ve Alışverişe Devam Et</span>
                  <ArrowRightIcon size={14} />
                </a>
                <a
                  href="/"
                  className="btn btn--outline-navy"
                  onClick={(e) => {
                    e.preventDefault();
                    setConfirmation(null);
                    onNavigateHome('ana-sayfa');
                  }}
                >
                  <span>Ana Sayfaya Dön</span>
                </a>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty__icon">
                <ShoppingBagIcon size={28} />
              </div>
              <span className="eyebrow">SEPETİNİZ BOŞ</span>
              <h2 className="cart-empty__title serif-title">
                Sepetinizde Henüz Denizcilik Ürünü Bulunmuyor.
              </h2>
              <p className="cart-empty__desc">
                Marmaris merkezli Kerteriz Marine Market koleksiyonundaki güverte ekipmanları,
                navigasyon enstrümanları, güvenlik donanımları ve tekne bakım ürünlerini
                inceleyerek sepetinizi oluşturabilirsiniz.
              </p>
              <div className="cart-empty__actions">
                <a
                  href="/market"
                  className="btn btn--navy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateMarket();
                  }}
                >
                  <span>Alışverişe Devam Et</span>
                  <ArrowRightIcon size={14} />
                </a>
                <a
                  href="/"
                  className="btn btn--outline-navy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('ana-sayfa');
                  }}
                >
                  <span>Ana Sayfaya Dön</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-main">
                <div className="cart-list-header">
                  <div>
                    <h2 className="cart-list-header__title serif-title">
                      Sepetteki Ürünler ({totalItems} Adet)
                    </h2>
                    <p className="cart-list-header__sub">
                      Ürün adetlerini güncelleyebilir veya istemediğiniz ürünleri kaldırabilirsiniz.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="cart-clear-btn"
                    onClick={() => {
                      clearCart();
                      setShowCheckout(false);
                    }}
                  >
                    <TrashIcon size={14} />
                    <span>Sepeti Temizle</span>
                  </button>
                </div>

                <ul className="cart-items-list">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="cart-item">
                      <a
                        href={`/market/${product.slug}`}
                        className="cart-item__thumb"
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectProduct(product.slug);
                        }}
                        aria-label={`${product.name} detay sayfasına git`}
                      >
                        <img src={product.image} alt={product.name} />
                      </a>

                      <div className="cart-item__info">
                        <div className="cart-item__meta">
                          <span className="cart-item__category">{product.category}</span>
                          <span className="cart-item__code">{product.code}</span>
                        </div>
                        <h3 className="cart-item__name serif-title">
                          <a
                            href={`/market/${product.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectProduct(product.slug);
                            }}
                          >
                            {product.name}
                          </a>
                        </h3>
                        <p className="cart-item__unit">
                          Birim Fiyat: <strong>{product.priceFormatted}</strong>
                        </p>
                      </div>

                      <div className="cart-item__controls">
                        <div className="cart-qty" aria-label={`${product.name} adet kontrolü`}>
                          <button
                            type="button"
                            className="cart-qty__btn"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label={`${product.name} adedini azalt`}
                          >
                            <MinusIcon size={13} />
                          </button>
                          <span className="cart-qty__val">{quantity}</span>
                          <button
                            type="button"
                            className="cart-qty__btn"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label={`${product.name} adedini artır`}
                          >
                            <PlusIcon size={13} />
                          </button>
                        </div>

                        <div className="cart-item__subtotal serif-title">
                          {formatTRY(product.price * quantity)}
                        </div>

                        <button
                          type="button"
                          className="cart-item__remove"
                          onClick={() => removeItem(product.id)}
                          aria-label={`${product.name} ürününü sepetten sil`}
                        >
                          <TrashIcon size={14} />
                          <span>Sil</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                {showCheckout && (
                  <div ref={checkoutSectionRef} className="checkout-panel">
                    <div className="checkout-panel__head">
                      <span className="eyebrow">ÖRNEK SİPARİŞ TAMAMLAMA FORMU</span>
                      <h2 className="checkout-panel__title serif-title">
                        Teslimat ve İletişim Bilgileri
                      </h2>
                      <p className="checkout-panel__desc">
                        Bu form yalnızca tasarım demosu kapsamında örnek sipariş onayı oluşturur;
                        gerçek ödeme veya kargo işlemi gerçekleştirilmez.
                      </p>
                    </div>

                    <form className="checkout-form" onSubmit={handleCompleteOrder} noValidate>
                      <div className="checkout-form__row">
                        <div className="checkout-field">
                          <label htmlFor="checkout-fullname">Ad Soyad *</label>
                          <input
                            id="checkout-fullname"
                            type="text"
                            required
                            placeholder="Örn. Selim Karahan"
                            value={form.fullName}
                            aria-invalid={Boolean(errors.fullName)}
                            onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          />
                          {errors.fullName && (
                            <span className="checkout-field__error" role="alert">
                              {errors.fullName}
                            </span>
                          )}
                        </div>

                        <div className="checkout-field">
                          <label htmlFor="checkout-email">E-Posta Adresi *</label>
                          <input
                            id="checkout-email"
                            type="email"
                            required
                            placeholder="isim@ornek.com"
                            value={form.email}
                            aria-invalid={Boolean(errors.email)}
                            onChange={(e) => handleFieldChange('email', e.target.value)}
                          />
                          {errors.email && (
                            <span className="checkout-field__error" role="alert">
                              {errors.email}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="checkout-field">
                        <label htmlFor="checkout-phone">Telefon Numarası *</label>
                        <input
                          id="checkout-phone"
                          type="tel"
                          required
                          placeholder="+90 (5XX) XXX XX XX"
                          value={form.phone}
                          aria-invalid={Boolean(errors.phone)}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                        />
                        {errors.phone && (
                          <span className="checkout-field__error" role="alert">
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      <div className="checkout-field">
                        <label htmlFor="checkout-address">Teslimat veya Marina Adresi *</label>
                        <textarea
                          id="checkout-address"
                          rows={3}
                          required
                          placeholder="Örn. Marmaris Yat Marina, B Pontonu, Tekne Adı / Açık Adres..."
                          value={form.address}
                          aria-invalid={Boolean(errors.address)}
                          onChange={(e) => handleFieldChange('address', e.target.value)}
                        />
                        {errors.address && (
                          <span className="checkout-field__error" role="alert">
                            {errors.address}
                          </span>
                        )}
                      </div>

                      <div className="checkout-form__actions">
                        <button
                          type="button"
                          className="btn btn--outline-navy"
                          onClick={() => setShowCheckout(false)}
                        >
                          <span>Vazgeç</span>
                        </button>
                        <button type="submit" className="btn btn--navy">
                          <span>Örnek Siparişi Onayla · {formatTRY(grandTotal)}</span>
                          <ArrowRightIcon size={14} />
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>

              <aside className="cart-summary" aria-label="Sipariş özeti">
                <div className="cart-summary__card">
                  <span className="cart-summary__eyebrow">SİPARİŞ ÖZETİ</span>
                  <h2 className="cart-summary__title serif-title">Tutar ve Teslimat</h2>

                  <dl className="cart-summary__rows">
                    <div className="cart-summary__row">
                      <dt>Ürün Adedi</dt>
                      <dd>{totalItems} Adet</dd>
                    </div>
                    <div className="cart-summary__row">
                      <dt>Ara Toplam</dt>
                      <dd>{formatTRY(subtotal)}</dd>
                    </div>
                    <div className="cart-summary__row">
                      <dt>Örnek Kargo / Marina Teslimatı</dt>
                      <dd className={shippingFee === 0 ? 'is-free' : ''}>
                        {shippingFee === 0 ? 'Ücretsiz' : formatTRY(shippingFee)}
                      </dd>
                    </div>
                  </dl>

                  <div className="cart-summary__shipping-note">
                    <CompassIcon size={15} />
                    {shippingFee === 0 ? (
                      <p>
                        ₺15.000 üzeri siparişlerde <strong>ücretsiz sigortalı kargo</strong> veya
                        Marmaris marina içi aynı gün teslimat hakkı kazandınız.
                      </p>
                    ) : (
                      <p>
                        Ücretsiz sigortalı marin kargo için sepetinize{' '}
                        <strong>{formatTRY(remainingForFreeShipping)}</strong> değerinde ürün daha
                        ekleyebilirsiniz.
                      </p>
                    )}
                  </div>

                  <div className="cart-summary__grand">
                    <span>Genel Toplam</span>
                    <strong className="serif-title">{formatTRY(grandTotal)}</strong>
                  </div>

                  {!showCheckout && (
                    <button
                      type="button"
                      className="btn btn--primary-light cart-summary__cta"
                      onClick={handleOpenCheckout}
                    >
                      <span>Siparişi Tamamla</span>
                      <ArrowRightIcon size={14} />
                    </button>
                  )}

                  <a
                    href="/market"
                    className="cart-summary__continue"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateMarket();
                    }}
                  >
                    <ArrowLeftIcon size={13} />
                    <span>Alışverişe Devam Et</span>
                  </a>

                  <p className="cart-summary__disclaimer">
                    Örnek tasarım ön izlemesidir; gerçek ödeme altyapısı bulunmamaktadır.{' '}
                    {BRAND_INFO.marinaLocation}.
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
