import React, { useEffect, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { BRAND_INFO, NAV_ITEMS } from '../../data/navigation';
import { BrandLogo } from '../ui/BrandLogo';
import { ArrowRightIcon, PhoneIcon, ShoppingBagIcon } from '../ui/Icons';
import './Navbar.css';

interface NavbarProps {
  activeSection: string;
  currentView: 'home' | 'market' | 'product' | 'cart';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateMarket: () => void;
  onNavigateCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  currentView,
  onNavigateHome,
  onNavigateMarket,
  onNavigateCart,
}) => {
  const { totalItems } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMobile = () => setIsMobileOpen(false);

  const handleNavClick = (e: React.MouseEvent, itemId: string, href: string) => {
    e.preventDefault();
    closeMobile();

    if (itemId === 'market') {
      onNavigateMarket();
      return;
    }

    const sectionId = href.replace('#', '');
    onNavigateHome(sectionId);
  };

  const isSolidHeader = isScrolled || currentView !== 'home';

  return (
    <>
      <header
        className={`site-header ${isSolidHeader ? 'site-header--scrolled' : ''} ${
          isMobileOpen ? 'site-header--menu-open' : ''
        }`}
      >
        <div className="container site-header__inner">
          <a
            href="/"
            className="site-header__brand"
            aria-label="Kerteriz Yachting Ana Sayfa"
            onClick={(e) => {
              e.preventDefault();
              closeMobile();
              onNavigateHome('ana-sayfa');
            }}
          >
            <BrandLogo tone="light" />
          </a>

          <nav className="site-header__nav" aria-label="Ana Navigasyon">
            <ul className="site-header__links">
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive =
                  currentView === 'home'
                    ? activeSection === sectionId
                    : currentView === 'market' || currentView === 'product'
                      ? item.id === 'market'
                      : false;
                const targetHref = item.id === 'market' ? '/market' : `/${item.href}`;

                return (
                  <li key={item.id}>
                    <a
                      href={targetHref}
                      className={`site-header__link ${isActive ? 'is-active' : ''}`}
                      onClick={(e) => handleNavClick(e, item.id, item.href)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a
              href="/cart"
              className={`site-header__cart-indicator ${currentView === 'cart' ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                closeMobile();
                onNavigateCart();
              }}
              aria-label={`Sepet — ${totalItems} ürün`}
              title={`Sepetiniz (${totalItems} ürün)`}
            >
              <ShoppingBagIcon size={16} />
              <span className="site-header__cart-count">{totalItems}</span>
            </a>

            <a
              href="/#yat-kiralama"
              className="btn btn--gold-outline site-header__cta"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('yat-kiralama');
              }}
            >
              <span>Yatlarımızı Keşfedin</span>
            </a>

            <button
              type="button"
              className={`site-header__burger ${isMobileOpen ? 'is-open' : ''}`}
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMobileOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
            >
              <span className="site-header__burger-line" />
              <span className="site-header__burger-line" />
              <span className="site-header__burger-line" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${isMobileOpen ? 'is-open' : ''}`}
        aria-hidden={!isMobileOpen}
      >
        <div className="mobile-drawer__backdrop" onClick={closeMobile} />
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__meta">
            <span className="mobile-drawer__coords">{BRAND_INFO.coordinates}</span>
            <span className="mobile-drawer__port">MARMARİS · TÜRKİYE</span>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Mobil Navigasyon">
            <ul className="mobile-drawer__list">
              {NAV_ITEMS.map((item, idx) => {
                const targetHref = item.id === 'market' ? '/market' : `/${item.href}`;
                return (
                  <li key={item.id} className="mobile-drawer__item">
                    <a
                      href={targetHref}
                      className="mobile-drawer__link"
                      onClick={(e) => handleNavClick(e, item.id, item.href)}
                    >
                      <span className="mobile-drawer__index">0{idx + 1}</span>
                      <span className="mobile-drawer__label serif-title">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mobile-drawer__footer">
            <a
              href="/#yat-kiralama"
              className="btn btn--primary-light mobile-drawer__cta"
              onClick={(e) => {
                e.preventDefault();
                closeMobile();
                onNavigateHome('yat-kiralama');
              }}
            >
              <span>Yatlarımızı Keşfedin</span>
              <ArrowRightIcon />
            </a>

            <div className="mobile-drawer__contact">
              <a href={BRAND_INFO.conciergeHref} className="mobile-drawer__phone">
                <PhoneIcon size={15} />
                <span>Özel Concierge: {BRAND_INFO.conciergeDisplay}</span>
              </a>
              <span className="mobile-drawer__vhf">{BRAND_INFO.vhfChannel}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
