import React from 'react';
import { BRAND_INFO, NAV_ITEMS, SOCIAL_LINKS } from '../../data/navigation';
import { MarketCategory } from '../../types/yachting';
import { BrandLogo } from '../ui/BrandLogo';
import { ArrowUpRightIcon } from '../ui/Icons';
import './Footer.css';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateMarket: (category?: MarketCategory | 'Tümü') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateHome, onNavigateMarket }) => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand-col">
            <a
              href="/"
              aria-label="Kerteriz Yachting Ana Sayfa"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('ana-sayfa');
              }}
            >
              <BrandLogo tone="light" />
            </a>
            <p className="site-footer__manifesto">
              Marmaris merkezli lüks yat kiralama, tersane standardında bakım ve onarım,
              bağımsız denizcilik danışmanlığı ve seçkin yat ekipmanları evi.
            </p>
            <div className="site-footer__coords">{BRAND_INFO.coordinates}</div>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Site Bağlantıları</h3>
            <ul className="site-footer__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.id === 'market' ? '/market' : `/${item.href}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (item.id === 'market') {
                        onNavigateMarket('Tümü');
                      } else {
                        onNavigateHome(item.href.replace('#', ''));
                      }
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Hizmetlerimiz</h3>
            <ul className="site-footer__list">
              <li>
                <a
                  href="/#yat-kiralama"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('yat-kiralama');
                  }}
                >
                  Mürettebatlı Yat Kiralama
                </a>
              </li>
              <li>
                <a
                  href="/#hizmetlerimiz"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('hizmetlerimiz');
                  }}
                >
                  Yat Bakım ve Onarım
                </a>
              </li>
              <li>
                <a
                  href="/#hizmetlerimiz"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('hizmetlerimiz');
                  }}
                >
                  Denizcilik Danışmanlığı
                </a>
              </li>
              <li>
                <a
                  href="/#hizmetlerimiz"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('hizmetlerimiz');
                  }}
                >
                  Teknik Sörvey &amp; Ekspertiz
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Marine Market</h3>
            <ul className="site-footer__list">
              <li>
                <a
                  href="/market"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateMarket('Güverte ekipmanları');
                  }}
                >
                  Güverte Ekipmanları
                </a>
              </li>
              <li>
                <a
                  href="/market"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateMarket('Navigasyon ürünleri');
                  }}
                >
                  Navigasyon Ürünleri
                </a>
              </li>
              <li>
                <a
                  href="/market"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateMarket('Güvenlik ekipmanları');
                  }}
                >
                  Güvenlik Ekipmanları
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer__link-btn"
                  onClick={() => onNavigateMarket('Tümü')}
                >
                  <span>Marketi Keşfet</span>
                </button>
              </li>
            </ul>
          </div>

          <div className="site-footer__col site-footer__col--contact">
            <h3 className="site-footer__heading">İletişim &amp; Marina</h3>
            <address className="site-footer__address">
              <p>{BRAND_INFO.address}</p>
              <p>
                <a href={BRAND_INFO.phoneHref}>{BRAND_INFO.phoneDisplay}</a>
              </p>
              <p>
                <a href={BRAND_INFO.emailHref}>{BRAND_INFO.email}</a>
              </p>
              <p className="site-footer__vhf">{BRAND_INFO.vhfChannel}</p>
            </address>

            <div className="site-footer__socials" aria-label="Sosyal Medya Bağlantıları">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.id}
                  href="/#iletisim"
                  className="site-footer__social-link"
                  aria-label={`${soc.label} (${soc.handle})`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('iletisim');
                  }}
                >
                  <span>{soc.label}</span>
                  <ArrowUpRightIcon size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} Kerteriz Yachting · Marmaris, Muğla, Türkiye. Tüm hakları
            saklıdır.
          </p>
          <div className="site-footer__bottom-links">
            <a
              href="/#iletisim"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('iletisim');
              }}
            >
              KVKK &amp; Gizlilik
            </a>
            <span>·</span>
            <a
              href="/#iletisim"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('iletisim');
              }}
            >
              Seyir &amp; Kiralama Koşulları
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
