/**
 * KERTERİZ YACHTING — Ortak Arayüz Bileşenleri
 * Tüm 4 sayfada tutarlı Header, Mobil Çekmece, TR/EN Dil Seçici, Teklif Al Modalı,
 * WhatsApp İletişim Bağlantısı, Footer ve Sepet Bildirimi sağlar.
 */
(function (global) {
  'use strict';

  var Kerteriz = (global.Kerteriz = global.Kerteriz || {});
  var toastTimer = null;

  var ICONS = {
    arrowRight:
      '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 10H16.5M16.5 10L11.25 4.75M16.5 10L11.25 15.25" stroke="currentColor" stroke-width="1.35" stroke-linecap="square"/></svg>',
    arrowLeft:
      '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.5 10H3.5M3.5 10L8.75 4.75M3.5 10L8.75 15.25" stroke="currentColor" stroke-width="1.35" stroke-linecap="square"/></svg>',
    arrowUpRight:
      '<svg width="13" height="13" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5.5 14.5L14.5 5.5M14.5 5.5H6.75M14.5 5.5V13.25" stroke="currentColor" stroke-width="1.35" stroke-linecap="square"/></svg>',
    bag:
      '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 6.5H16L15.2 17H4.8L4 6.5Z" stroke="currentColor" stroke-width="1.3"/><path d="M7.25 6.5V5.25C7.25 3.73 8.48 2.5 10 2.5C11.52 2.5 12.75 3.73 12.75 5.25V6.5" stroke="currentColor" stroke-width="1.3"/></svg>',
    close:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19" stroke="currentColor" stroke-width="1.35"/></svg>',
    check:
      '<svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10.5L8 14.5L16 6" stroke="currentColor" stroke-width="1.4"/></svg>',
    compass:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.25" stroke="currentColor" stroke-width="1.25"/><path d="M15.8 8.2L13.5 13.5L8.2 15.8L10.5 10.5L15.8 8.2Z" stroke="currentColor" stroke-width="1.25"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
    phone:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.5 4.5H9L10.8 9L8.5 10.7C9.7 13.1 10.9 14.3 13.3 15.5L15 13.2L19.5 15V18.5C19.5 19.6 18.6 20.5 17.5 20.5C10.3 20 4 13.7 3.5 6.5C3.5 5.4 4.4 4.5 5.5 4.5Z" stroke="currentColor" stroke-width="1.3"/></svg>',
    trash:
      '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 5.5H16.5" stroke="currentColor" stroke-width="1.3"/><path d="M7.5 5.5V3.75H12.5V5.5" stroke="currentColor" stroke-width="1.3"/><path d="M5.25 5.5L6 16.5H14L14.75 5.5" stroke="currentColor" stroke-width="1.3"/><path d="M8.5 8.5V13.75M11.5 8.5V13.75" stroke="currentColor" stroke-width="1.2"/></svg>',
    plus:
      '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3V13M3 8H13" stroke="currentColor" stroke-width="1.35"/></svg>',
    minus:
      '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8H13" stroke="currentColor" stroke-width="1.35"/></svg>',
    search:
      '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="5.75" stroke="currentColor" stroke-width="1.35"/><path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="1.35" stroke-linecap="square"/></svg>',
    whatsapp:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.8C20.5 16.55 16.65 20.4 11.9 20.4C10.38 20.4 8.95 20 7.72 19.32L3.5 20.5L4.7 16.4C3.94 15.1 3.5 13.5 3.5 11.8C3.5 7.05 7.35 3.2 12.1 3.2C16.85 3.2 20.5 7.05 20.5 11.8Z" stroke="currentColor" stroke-width="1.4"/><path d="M9.4 8.8C9.2 8.4 8.95 8.4 8.72 8.4C8.5 8.4 8.2 8.5 7.95 8.8C7.7 9.1 7.1 9.65 7.1 10.8C7.1 11.95 7.95 13.05 8.08 13.22C8.2 13.4 9.7 15.75 12.05 16.65C13.95 17.38 14.35 17.25 14.78 17.2C15.2 17.15 16.15 16.62 16.35 16.05C16.55 15.48 16.55 15 16.48 14.88C16.42 14.76 16.22 14.7 15.95 14.56C15.68 14.42 14.35 13.78 14.1 13.68C13.85 13.58 13.68 13.54 13.5 13.8C13.32 14.06 12.82 14.66 12.66 14.84C12.5 15.02 12.35 15.05 12.08 14.92C11.8 14.78 10.94 14.5 9.92 13.58C9.12 12.86 8.58 11.98 8.42 11.72C8.26 11.46 8.4 11.32 8.54 11.18C8.66 11.05 8.82 10.85 8.95 10.7C9.08 10.55 9.12 10.42 9.22 10.24C9.32 10.06 9.26 9.9 9.2 9.76C9.12 9.62 8.62 8.38 9.4 8.8Z" fill="currentColor"/></svg>',
  };

  Kerteriz.ICONS = ICONS;

  Kerteriz.escapeHtml = function (str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  function renderBrandLogo() {
    return (
      '<span class="brand-logo brand-logo--light">' +
      '<svg class="brand-logo__emblem" viewBox="0 0 44 44" fill="none" aria-hidden="true">' +
      '<circle cx="22" cy="22" r="18.5" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/>' +
      '<path d="M22 2V7.5M22 36.5V42M2 22H7.5M36.5 22H42" stroke="#B8965A" stroke-width="1.15"/>' +
      '<path d="M22 9.5L26 22L22 34.5L18 22L22 9.5Z" stroke="currentColor" stroke-width="1.15"/>' +
      '<path d="M22 9.5L26 22H18L22 9.5Z" fill="#B8965A"/>' +
      '<circle cx="22" cy="22" r="1.8" fill="currentColor"/>' +
      '</svg>' +
      '<span class="brand-logo__text">' +
      '<span class="brand-logo__wordmark">KERTERİZ</span>' +
      '<span class="brand-logo__sub">YACHTING · MARMARİS</span>' +
      '</span></span>'
    );
  }

  function renderHeader(currentPage) {
    var navItems = [
      { id: 'home', label: 'Ana Sayfa', href: currentPage === 'home' ? '#ana-sayfa' : 'index.html' },
      { id: 'charter', label: 'Yat Kiralama', href: currentPage === 'home' ? '#yat-kiralama' : 'index.html#yat-kiralama' },
      { id: 'services', label: 'Hizmetlerimiz', href: currentPage === 'home' ? '#hizmetlerimiz' : 'index.html#hizmetlerimiz' },
      { id: 'market', label: 'Market', href: 'market.html' },
      { id: 'about', label: 'Hakkımızda', href: currentPage === 'home' ? '#hakkimizda' : 'index.html#hakkimizda' },
      { id: 'contact', label: 'İletişim', href: currentPage === 'home' ? '#iletisim' : 'index.html#iletisim' },
    ];

    var totalItems = Kerteriz.Cart.getTotalItems();
    var isSolid = currentPage !== 'home';
    var waHref = Kerteriz.getWhatsAppHref();

    var desktopLinks = navItems
      .map(function (item) {
        var active =
          (currentPage === 'home' && item.id === 'home') ||
          ((currentPage === 'market' || currentPage === 'product') && item.id === 'market');
        return (
          '<li><a href="' +
          item.href +
          '" class="site-header__link' +
          (active ? ' is-active' : '') +
          '" data-nav-id="' +
          item.id +
          '">' +
          item.label +
          '</a></li>'
        );
      })
      .join('');

    var mobileLinks = navItems
      .map(function (item, idx) {
        return (
          '<li class="mobile-drawer__item">' +
          '<a href="' +
          item.href +
          '" class="mobile-drawer__link">' +
          '<span class="mobile-drawer__index">0' +
          (idx + 1) +
          '</span>' +
          '<span class="mobile-drawer__label serif-title">' +
          item.label +
          '</span></a></li>'
        );
      })
      .join('');

    return (
      '<header class="site-header' +
      (isSolid ? ' site-header--scrolled' : '') +
      '" id="site-header">' +
      '<div class="container site-header__inner">' +
      '<a href="index.html" class="site-header__brand" aria-label="Kerteriz Yachting Ana Sayfa">' +
      renderBrandLogo() +
      '</a>' +
      '<nav class="site-header__nav" aria-label="Ana Navigasyon">' +
      '<ul class="site-header__links">' +
      desktopLinks +
      '</ul></nav>' +
      '<div class="site-header__actions">' +
      '<div class="lang-switcher" role="group" aria-label="Dil Seçici">' +
      '<button type="button" class="lang-switcher__btn is-active" data-lang="TR" aria-pressed="true">TR</button>' +
      '<span class="lang-switcher__sep" aria-hidden="true"></span>' +
      '<button type="button" class="lang-switcher__btn" data-lang="EN" aria-pressed="false">EN</button>' +
      '</div>' +
      '<a href="sepet.html" class="site-header__cart-indicator' +
      (currentPage === 'cart' ? ' is-active' : '') +
      '" aria-label="Sepetiniz (' +
      totalItems +
      ' ürün)" title="Sepetiniz">' +
      ICONS.bag +
      '<span class="site-header__cart-count" data-cart-count>' +
      totalItems +
      '</span></a>' +
      '<button type="button" class="btn btn--gold-outline site-header__cta" data-open-quote>' +
      '<span>Teklif Al</span>' +
      '</button>' +
      '<button type="button" class="site-header__burger" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-navigation-drawer" aria-label="Menüyü Aç">' +
      '<span class="site-header__burger-line"></span>' +
      '<span class="site-header__burger-line"></span>' +
      '<span class="site-header__burger-line"></span>' +
      '</button></div></div></header>' +
      '<div id="mobile-navigation-drawer" class="mobile-drawer" aria-hidden="true">' +
      '<div class="mobile-drawer__backdrop" data-close-drawer></div>' +
      '<div class="mobile-drawer__panel">' +
      '<div>' +
      '<div class="mobile-drawer__meta">' +
      '<span class="mobile-drawer__coords">' +
      Kerteriz.CONFIG.coordinates +
      '</span><span class="mobile-drawer__port">MARMARİS · TÜRKİYE</span></div>' +
      '<div class="mobile-drawer__lang-row">' +
      '<span class="mobile-drawer__lang-label">Dil / Language</span>' +
      '<div class="lang-switcher" role="group" aria-label="Mobil Dil Seçici">' +
      '<button type="button" class="lang-switcher__btn is-active" data-lang="TR" aria-pressed="true">TR</button>' +
      '<span class="lang-switcher__sep" aria-hidden="true"></span>' +
      '<button type="button" class="lang-switcher__btn" data-lang="EN" aria-pressed="false">EN</button>' +
      '</div></div>' +
      '<nav class="mobile-drawer__nav" aria-label="Mobil Navigasyon">' +
      '<ul class="mobile-drawer__list">' +
      mobileLinks +
      '</ul></nav></div>' +
      '<div class="mobile-drawer__footer">' +
      '<div class="mobile-drawer__actions-stack">' +
      '<button type="button" class="btn btn--primary-light mobile-drawer__cta" data-open-quote><span>Teklif Al</span>' +
      ICONS.arrowRight +
      '</button>' +
      '<a href="' +
      waHref +
      '" target="_blank" rel="noopener noreferrer" class="btn btn--gold-outline mobile-drawer__cta">' +
      ICONS.whatsapp +
      '<span>WhatsApp İletişim</span></a>' +
      '</div>' +
      '<div class="mobile-drawer__contact">' +
      '<a href="' +
      Kerteriz.CONFIG.phoneHref +
      '" class="mobile-drawer__phone">' +
      ICONS.phone +
      '<span>' +
      Kerteriz.CONFIG.phoneDisplay +
      '</span></a>' +
      '<span class="mobile-drawer__vhf">' +
      Kerteriz.CONFIG.vhfChannel +
      '</span></div></div></div></div>'
    );
  }

  function renderFooter() {
    var categories = (Kerteriz.DATA && Kerteriz.DATA.categories) || [];
    var waHref = Kerteriz.getWhatsAppHref();
    var year = new Date().getFullYear();

    var categoryLinks = categories
      .map(function (cat) {
        return (
          '<li><a href="market.html?kategori=' +
          encodeURIComponent(cat) +
          '">' +
          Kerteriz.escapeHtml(cat) +
          '</a></li>'
        );
      })
      .join('');

    return (
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="site-footer__top">' +
      '<div class="site-footer__brand-col">' +
      '<a href="index.html" aria-label="Kerteriz Yachting Ana Sayfa">' +
      renderBrandLogo() +
      '</a>' +
      '<p class="site-footer__manifesto">Marmaris merkezli lüks yat kiralama, tersane standardında bakım ve onarım, bağımsız denizcilik danışmanlığı ve seçkin yat ekipmanları evi.</p>' +
      '<div class="site-footer__coords">' +
      Kerteriz.CONFIG.coordinates +
      '</div></div>' +
      '<div class="site-footer__col"><h3 class="site-footer__heading">Site Bağlantıları</h3><ul class="site-footer__list">' +
      '<li><a href="index.html">Ana Sayfa</a></li>' +
      '<li><a href="index.html#yat-kiralama">Yat Kiralama</a></li>' +
      '<li><a href="index.html#hizmetlerimiz">Hizmetlerimiz</a></li>' +
      '<li><a href="market.html">Marine Market</a></li>' +
      '<li><a href="sepet.html">Sepetim</a></li>' +
      '<li><a href="index.html#iletisim">İletişim</a></li>' +
      '</ul></div>' +
      '<div class="site-footer__col"><h3 class="site-footer__heading">Hizmetlerimiz</h3><ul class="site-footer__list">' +
      '<li><a href="index.html#yat-kiralama">Mürettebatlı Yat Kiralama</a></li>' +
      '<li><a href="index.html#hizmetlerimiz">Yat Bakım ve Onarım</a></li>' +
      '<li><a href="index.html#hizmetlerimiz">Denizcilik Danışmanlığı</a></li>' +
      '<li><button type="button" class="site-footer__link-btn" data-open-quote>Hızlı Teklif Al</button></li>' +
      '</ul></div>' +
      '<div class="site-footer__col"><h3 class="site-footer__heading">Marine Market</h3><ul class="site-footer__list">' +
      categoryLinks +
      '</ul></div>' +
      '<div class="site-footer__col site-footer__col--contact"><h3 class="site-footer__heading">İletişim &amp; Marina</h3>' +
      '<address class="site-footer__address">' +
      '<p>' +
      Kerteriz.CONFIG.address +
      '</p>' +
      '<p><a href="' +
      Kerteriz.CONFIG.phoneHref +
      '">' +
      Kerteriz.CONFIG.phoneDisplay +
      '</a></p>' +
      '<p><a href="' +
      Kerteriz.CONFIG.emailHref +
      '">' +
      Kerteriz.CONFIG.email +
      '</a></p>' +
      '<p class="site-footer__vhf">' +
      Kerteriz.CONFIG.vhfChannel +
      '</p></address>' +
      '<a href="' +
      waHref +
      '" target="_blank" rel="noopener noreferrer" class="site-footer__whatsapp">' +
      ICONS.whatsapp +
      '<span>WhatsApp ile Ulaşın</span></a>' +
      '</div></div>' +
      '<div class="site-footer__bottom">' +
      '<p>© ' +
      year +
      ' Kerteriz Yachting · Marmaris, Muğla, Türkiye. Tüm hakları saklıdır.</p>' +
      '<div class="site-footer__bottom-links">' +
      '<a href="index.html#iletisim">KVKK &amp; Gizlilik</a><span>·</span>' +
      '<a href="index.html#iletisim">Seyir &amp; Kiralama Koşulları</a>' +
      '</div></div></div></footer>' +
      '<a href="' +
      waHref +
      '" target="_blank" rel="noopener noreferrer" class="whatsapp-fab" aria-label="WhatsApp İletişim">' +
      '<span class="whatsapp-fab__dot" aria-hidden="true"></span>' +
      ICONS.whatsapp +
      '<span>WhatsApp</span></a>'
    );
  }

  function renderQuoteModalShell() {
    return (
      '<div id="kerteriz-modal" class="dossier-modal" role="dialog" aria-modal="true" hidden>' +
      '<div class="dossier-modal__backdrop" data-close-modal></div>' +
      '<aside class="dossier-modal__sheet">' +
      '<div class="dossier-modal__topbar">' +
      '<span class="dossier-modal__eyebrow" id="kerteriz-modal-eyebrow">TEKLİF &amp; DANIŞMANLIK</span>' +
      '<button type="button" class="dossier-modal__close" data-close-modal aria-label="Pencereyi Kapat">' +
      ICONS.close +
      '</button></div>' +
      '<div class="dossier-modal__content" id="kerteriz-modal-body"></div>' +
      '</aside></div>'
    );
  }

  function openModal(eyebrow, bodyHtml) {
    var modal = document.getElementById('kerteriz-modal');
    var eyeEl = document.getElementById('kerteriz-modal-eyebrow');
    var bodyEl = document.getElementById('kerteriz-modal-body');
    if (!modal || !eyeEl || !bodyEl) return;

    eyeEl.textContent = eyebrow;
    bodyEl.innerHTML = bodyHtml;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var modal = document.getElementById('kerteriz-modal');
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function openQuoteModal(prefillTopic) {
    var topic = prefillTopic || 'Yat Kiralama';
    var bodyHtml =
      '<span class="dossier-modal__tag">MARMARİS ÖZEL CONCIERGE</span>' +
      '<h3 class="dossier-modal__title serif-title">Hızlı Teklif &amp; Danışmanlık Talebi</h3>' +
      '<p class="dossier-modal__desc">Yat kiralama, teknik bakım, sörvey danışmanlığı veya Marine Market toplu ekipman tedariği için bilgilerinizi bırakın; Marmaris ekibimiz size özel teklif hazırlasın.</p>' +
      '<form class="quote-form" id="quick-quote-form">' +
      '<div class="quote-form__field"><label for="q-name">Adınız Soyadınız *</label>' +
      '<input id="q-name" type="text" required placeholder="Örn. Selim Karahan" /></div>' +
      '<div class="quote-form__field"><label for="q-phone">Telefon Numaranız *</label>' +
      '<input id="q-phone" type="tel" required placeholder="+90 (5XX) XXX XX XX" /></div>' +
      '<div class="quote-form__field"><label for="q-email">E-Posta Adresiniz *</label>' +
      '<input id="q-email" type="email" required placeholder="isim@ornek.com" /></div>' +
      '<div class="quote-form__field"><label for="q-service">Talep Konusu</label>' +
      '<select id="q-service">' +
      '<option' + (topic === 'Yat Kiralama' ? ' selected' : '') + '>Yat Kiralama</option>' +
      '<option' + (topic === 'Yat Bakım ve Onarım' ? ' selected' : '') + '>Yat Bakım ve Onarım</option>' +
      '<option' + (topic === 'Denizcilik Danışmanlığı' ? ' selected' : '') + '>Denizcilik Danışmanlığı</option>' +
      '<option' + (topic === 'Marine Market Ekipman Teklifi' ? ' selected' : '') + '>Marine Market Ekipman Teklifi</option>' +
      '</select></div>' +
      '<div class="quote-form__field"><label for="q-note">Notunuz *</label>' +
      '<textarea id="q-note" rows="3" required placeholder="Tercih ettiğiniz tarih, tekne sınıfı veya ürün listesini paylaşabilirsiniz..."></textarea></div>' +
      '<button type="submit" class="btn btn--navy"><span>Teklif Talebini Gönder</span>' +
      ICONS.arrowRight +
      '</button></form>';

    openModal('KERTERİZ YACHTING · TEKLİF AL', bodyHtml);

    var form = document.getElementById('quick-quote-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameVal = document.getElementById('q-name').value.trim();
        var serviceVal = document.getElementById('q-service').value;
        var bodyEl = document.getElementById('kerteriz-modal-body');
        if (bodyEl) {
          bodyEl.innerHTML =
            '<div class="quote-success">' +
            '<span class="contact-success__icon">' + ICONS.check + '</span>' +
            '<span class="contact-success__eyebrow">ÖRNEK TEKLİF TALEBİ ALINDI</span>' +
            '<h3 class="contact-success__title serif-title">Teşekkür Ederiz, ' +
            Kerteriz.escapeHtml(nameVal || 'Sayın Misafirimiz') +
            '.</h3>' +
            '<p class="contact-success__text"><strong>' +
            Kerteriz.escapeHtml(serviceVal) +
            '</strong> konulu örnek teklif talebiniz oluşturuldu. (Bu arayüz tasarım projesi ön izlemesidir; gerçek sunucu gönderimi yapılmaz.)</p>' +
            '<button type="button" class="btn btn--navy" data-close-modal><span>Pencereyi Kapat</span></button>' +
            '</div>';
        }
      });
    }
  }

  Kerteriz.openModal = openModal;
  Kerteriz.closeModal = closeModal;
  Kerteriz.openQuoteModal = openQuoteModal;

  Kerteriz.updateCartBadges = function () {
    var count = Kerteriz.Cart.getTotalItems();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = String(count);
    });
    var indicator = document.querySelector('.site-header__cart-indicator');
    if (indicator) {
      indicator.setAttribute('aria-label', 'Sepetiniz (' + count + ' ürün)');
    }
  };

  Kerteriz.showCartToast = function (productName, qty) {
    if (document.body.dataset.page === 'cart') return;

    var existing = document.getElementById('kerteriz-cart-toast');
    if (existing) existing.remove();
    if (toastTimer) global.clearTimeout(toastTimer);

    var totalItems = Kerteriz.Cart.getTotalItems();
    var subtotal = Kerteriz.Cart.getSubtotal();

    var toast = document.createElement('div');
    toast.id = 'kerteriz-cart-toast';
    toast.className = 'cart-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML =
      '<div class="cart-toast__icon">' +
      ICONS.check +
      '</div>' +
      '<div class="cart-toast__body">' +
      '<span class="cart-toast__kicker">SEPETE EKLENDİ · ' +
      qty +
      ' ADET</span>' +
      '<strong class="cart-toast__title">' +
      Kerteriz.escapeHtml(productName) +
      '</strong>' +
      '<span class="cart-toast__summary">Sepette toplam ' +
      totalItems +
      ' ürün · Ara toplam: ' +
      Kerteriz.formatTRY(subtotal) +
      '</span>' +
      '<a href="sepet.html" class="cart-toast__link"><span>Sepeti Görüntüle</span>' +
      ICONS.arrowRight +
      '</a></div>' +
      '<button type="button" class="cart-toast__close" aria-label="Bildirimi kapat">' +
      ICONS.close +
      '</button>';

    toast.querySelector('.cart-toast__close').addEventListener('click', function () {
      toast.remove();
    });

    document.body.appendChild(toast);
    toastTimer = global.setTimeout(function () {
      toast.remove();
    }, 3800);
  };

  Kerteriz.initShell = function (currentPage) {
    var headerMount = document.getElementById('site-header-mount');
    var footerMount = document.getElementById('site-footer-mount');

    if (headerMount) headerMount.innerHTML = renderHeader(currentPage);
    if (footerMount) footerMount.innerHTML = renderFooter();

    if (!document.getElementById('kerteriz-modal')) {
      document.body.insertAdjacentHTML('beforeend', renderQuoteModalShell());
    }

    // Header scroll efekti
    var headerEl = document.getElementById('site-header');
    if (headerEl && currentPage === 'home') {
      var onScroll = function () {
        if (global.scrollY > 36) {
          headerEl.classList.add('site-header--scrolled');
        } else {
          headerEl.classList.remove('site-header--scrolled');
        }
      };
      onScroll();
      global.addEventListener('scroll', onScroll, { passive: true });
    }

    // Mobil menü çekmecesi
    var burger = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-navigation-drawer');
    function setDrawerOpen(open) {
      if (!burger || !drawer || !headerEl) return;
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      headerEl.classList.toggle('site-header--menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (burger) {
      burger.addEventListener('click', function () {
        setDrawerOpen(!drawer.classList.contains('is-open'));
      });
    }

    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-drawer]') || e.target.closest('.mobile-drawer__link')) {
        setDrawerOpen(false);
      }

      var quoteBtn = e.target.closest('[data-open-quote]');
      if (quoteBtn) {
        e.preventDefault();
        setDrawerOpen(false);
        openQuoteModal(quoteBtn.getAttribute('data-quote-topic') || 'Yat Kiralama');
      }

      if (e.target.closest('[data-close-modal]')) {
        closeModal();
      }

      var langBtn = e.target.closest('[data-lang]');
      if (langBtn) {
        var chosen = langBtn.getAttribute('data-lang');
        document.querySelectorAll('[data-lang]').forEach(function (btn) {
          var active = btn.getAttribute('data-lang') === chosen;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        closeModal();
      }
    });

    // Sepet değişikliklerini üst menü sayacına bağla
    Kerteriz.Cart.subscribe(function () {
      Kerteriz.updateCartBadges();
    });

    // Scroll reveal gözlemcisi
    var reveals = document.querySelectorAll('.reveal');
    if (reveals.length > 0 && 'IntersectionObserver' in global) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
      );
      reveals.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  };
})(window);
