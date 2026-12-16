/**
 * KERTERİZ YACHTING — Sepet ve Örnek Sipariş/Teklif Onay Sayfası (sepet.html)
 */
(function (global) {
  'use strict';

  var Kerteriz = global.Kerteriz;
  var showCheckout = false;
  var orderConfirmation = null;

  function generateOrderCode() {
    var year = new Date().getFullYear();
    var rnd = Math.floor(1000 + Math.random() * 9000);
    return 'KRZ-' + year + '-' + rnd;
  }

  function calculateTotals() {
    var items = Kerteriz.Cart.getItems();
    var totalItems = Kerteriz.Cart.getTotalItems();
    var subtotal = Kerteriz.Cart.getSubtotal();
    var threshold = Kerteriz.CONFIG.freeShippingThreshold;
    var shipping = items.length === 0 ? 0 : subtotal >= threshold ? 0 : Kerteriz.CONFIG.standardShippingFee;
    return {
      items: items,
      totalItems: totalItems,
      subtotal: subtotal,
      shipping: shipping,
      grandTotal: subtotal + shipping,
      remainingForFree: Math.max(0, threshold - subtotal),
    };
  }

  function renderConfirmationHtml(conf) {
    var itemsHtml = conf.items
      .map(function (entry) {
        return (
          '<li><div><strong>' +
          Kerteriz.escapeHtml(entry.product.name) +
          '</strong><span>' +
          entry.quantity +
          ' adet × ' +
          Kerteriz.formatTRY(entry.product.price) +
          '</span></div><span>' +
          Kerteriz.formatTRY(entry.product.price * entry.quantity) +
          '</span></li>'
        );
      })
      .join('');

    return (
      '<div class="order-confirmation" role="status" aria-live="polite">' +
      '<div class="order-confirmation__header">' +
      '<span class="order-confirmation__icon">' +
      Kerteriz.ICONS.check +
      '</span><div>' +
      '<span class="eyebrow">ÖRNEK SİPARİŞ / TEKLİF TALEBİ OLUŞTURULDU</span>' +
      '<h2 class="order-confirmation__title serif-title">Teşekkür Ederiz, ' +
      Kerteriz.escapeHtml(conf.customer.fullName) +
      '.</h2>' +
      '<p class="order-confirmation__subtitle">Örnek sipariş kaydınız başarıyla oluşturuldu.</p>' +
      '</div></div>' +
      '<div class="order-confirmation__notice">' +
      '<strong>Tasarım Projesi Bilgilendirmesi</strong>' +
      '<p>Bu ekran tasarım projesi kapsamında örnek sipariş/teklif onay akışını göstermek için oluşturulmuştur. Gerçek bir ödeme alınmamış ve gerçek sipariş gönderimi yapılmamıştır.</p>' +
      '</div>' +
      '<div class="order-confirmation__meta">' +
      '<div><span>Örnek Referans No</span><strong>' +
      conf.orderNumber +
      '</strong></div>' +
      '<div><span>Tarih</span><strong>' +
      conf.createdAt +
      '</strong></div>' +
      '<div><span>Toplam Ürün</span><strong>' +
      conf.totalItems +
      ' Adet</strong></div>' +
      '<div><span>Genel Toplam</span><strong class="serif-title">' +
      Kerteriz.formatTRY(conf.grandTotal) +
      '</strong></div></div>' +
      '<div class="order-confirmation__grid">' +
      '<div class="order-confirmation__card"><h3>İletişim &amp; Teslimat Bilgileri</h3>' +
      '<dl class="order-confirmation__dl">' +
      '<div><dt>Ad Soyad</dt><dd>' + Kerteriz.escapeHtml(conf.customer.fullName) + '</dd></div>' +
      '<div><dt>E-Posta</dt><dd>' + Kerteriz.escapeHtml(conf.customer.email) + '</dd></div>' +
      '<div><dt>Telefon</dt><dd>' + Kerteriz.escapeHtml(conf.customer.phone) + '</dd></div>' +
      '<div><dt>Adres / Marina</dt><dd>' + Kerteriz.escapeHtml(conf.customer.address) + '</dd></div>' +
      '</dl></div>' +
      '<div class="order-confirmation__card"><h3>Talep Edilen Ürünler</h3>' +
      '<ul class="order-confirmation__items">' +
      itemsHtml +
      '</ul>' +
      '<div class="order-confirmation__totals">' +
      '<div><span>Ara Toplam</span><span>' + Kerteriz.formatTRY(conf.subtotal) + '</span></div>' +
      '<div><span>Örnek Kargo</span><span>' +
      (conf.shipping === 0 ? 'Ücretsiz' : Kerteriz.formatTRY(conf.shipping)) +
      '</span></div>' +
      '<div class="is-grand"><span>Genel Toplam</span><strong class="serif-title">' +
      Kerteriz.formatTRY(conf.grandTotal) +
      '</strong></div></div></div></div>' +
      '<div class="order-confirmation__actions">' +
      '<a href="market.html" class="btn btn--navy"><span>Markete Dön</span>' +
      Kerteriz.ICONS.arrowRight +
      '</a>' +
      '<a href="index.html" class="btn btn--outline-navy"><span>Ana Sayfaya Dön</span></a>' +
      '</div></div>'
    );
  }

  function renderEmptyHtml() {
    return (
      '<div class="cart-empty">' +
      '<div class="cart-empty__icon">' +
      Kerteriz.ICONS.bag +
      '</div>' +
      '<span class="eyebrow">SEPETİNİZ BOŞ</span>' +
      '<h2 class="cart-empty__title serif-title">Sepetinizde Henüz Denizcilik Ürünü Bulunmuyor.</h2>' +
      '<p class="cart-empty__desc">Emniyet, halat ve bağlama, yelken ekipmanları, bakım ve temizlik, elektronik ve güverte kategorilerindeki 27 seçkin ürünü inceleyerek sepetinizi oluşturabilirsiniz.</p>' +
      '<div class="cart-empty__actions">' +
      '<a href="market.html" class="btn btn--navy"><span>Alışverişe Devam Et</span>' +
      Kerteriz.ICONS.arrowRight +
      '</a>' +
      '<a href="index.html" class="btn btn--outline-navy"><span>Ana Sayfaya Dön</span></a>' +
      '</div></div>'
    );
  }

  function renderCartPage() {
    var root = document.getElementById('cart-page-content');
    var heroTitle = document.getElementById('cart-hero-title');
    if (!root) return;

    if (orderConfirmation) {
      if (heroTitle) heroTitle.innerHTML = 'Örnek Sipariş <span class="serif-italic">Onayı</span>';
      root.innerHTML = renderConfirmationHtml(orderConfirmation);
      return;
    }

    if (heroTitle) heroTitle.innerHTML = 'Alışveriş <span class="serif-italic">Sepetiniz</span>';

    var totals = calculateTotals();
    if (totals.items.length === 0) {
      root.innerHTML = renderEmptyHtml();
      return;
    }

    var itemsHtml = totals.items
      .map(function (entry) {
        var p = entry.product;
        var q = entry.quantity;
        var detailHref = 'urun.html?slug=' + encodeURIComponent(p.slug);

        return (
          '<li class="cart-item" data-cart-row="' +
          p.id +
          '">' +
          '<a href="' +
          detailHref +
          '" class="cart-item__thumb" aria-label="' +
          Kerteriz.escapeHtml(p.name) +
          '"><img src="' +
          p.image +
          '" alt="' +
          Kerteriz.escapeHtml(p.name) +
          '" /></a>' +
          '<div class="cart-item__info">' +
          '<div class="cart-item__meta">' +
          '<span class="cart-item__category">' +
          Kerteriz.escapeHtml(p.category) +
          '</span><span class="cart-item__code">' +
          Kerteriz.escapeHtml(p.code) +
          '</span></div>' +
          '<h3 class="cart-item__name serif-title"><a href="' +
          detailHref +
          '">' +
          Kerteriz.escapeHtml(p.name) +
          '</a></h3>' +
          '<p class="cart-item__unit">Birim Fiyat: <strong>' +
          Kerteriz.formatTRY(p.price) +
          '</strong></p></div>' +
          '<div class="cart-item__controls">' +
          '<div class="cart-qty">' +
          '<button type="button" class="cart-qty__btn" data-qty-dec="' +
          p.id +
          '" aria-label="' +
          Kerteriz.escapeHtml(p.name) +
          ' adedini azalt">' +
          Kerteriz.ICONS.minus +
          '</button>' +
          '<span class="cart-qty__val">' +
          q +
          '</span>' +
          '<button type="button" class="cart-qty__btn" data-qty-inc="' +
          p.id +
          '" aria-label="' +
          Kerteriz.escapeHtml(p.name) +
          ' adedini artır">' +
          Kerteriz.ICONS.plus +
          '</button></div>' +
          '<div class="cart-item__subtotal serif-title">' +
          Kerteriz.formatTRY(p.price * q) +
          '</div>' +
          '<button type="button" class="cart-item__remove" data-remove-item="' +
          p.id +
          '" aria-label="' +
          Kerteriz.escapeHtml(p.name) +
          ' ürününü sil">' +
          Kerteriz.ICONS.trash +
          '<span>Sil</span></button></div></li>'
        );
      })
      .join('');

    var checkoutHtml = showCheckout
      ? '<div id="checkout-panel" class="checkout-panel">' +
        '<div class="checkout-panel__head">' +
        '<span class="eyebrow">ÖRNEK SİPARİŞ / TEKLİF FORMU</span>' +
        '<h2 class="checkout-panel__title serif-title">Teslimat ve İletişim Bilgileri</h2>' +
        '<p class="checkout-panel__desc">Gerçek ödeme veya kredi kartı işlemi yapılmaz. Bilgilerinizi doldurarak örnek sipariş/teklif onay özetinizi oluşturabilirsiniz.</p>' +
        '</div>' +
        '<form id="cart-checkout-form" class="checkout-form" novalidate>' +
        '<div class="checkout-form__row">' +
        '<div class="checkout-field"><label for="checkout-fullname">Ad Soyad *</label>' +
        '<input id="checkout-fullname" type="text" required placeholder="Örn. Selim Karahan" />' +
        '<span class="checkout-field__error" id="err-fullname" role="alert"></span></div>' +
        '<div class="checkout-field"><label for="checkout-email">E-Posta Adresi *</label>' +
        '<input id="checkout-email" type="email" required placeholder="isim@ornek.com" />' +
        '<span class="checkout-field__error" id="err-email" role="alert"></span></div></div>' +
        '<div class="checkout-field"><label for="checkout-phone">Telefon Numarası *</label>' +
        '<input id="checkout-phone" type="tel" required placeholder="+90 (5XX) XXX XX XX" />' +
        '<span class="checkout-field__error" id="err-phone" role="alert"></span></div>' +
        '<div class="checkout-field"><label for="checkout-address">Teslimat veya Marina Adresi *</label>' +
        '<textarea id="checkout-address" rows="3" required placeholder="Örn. Marmaris Yat Marina, B Pontonu / Açık Adres..."></textarea>' +
        '<span class="checkout-field__error" id="err-address" role="alert"></span></div>' +
        '<div class="checkout-form__actions">' +
        '<button type="button" class="btn btn--outline-navy" id="cancel-checkout-btn"><span>Vazgeç</span></button>' +
        '<button type="submit" class="btn btn--navy"><span>Örnek Siparişi Onayla · ' +
        Kerteriz.formatTRY(totals.grandTotal) +
        '</span>' +
        Kerteriz.ICONS.arrowRight +
        '</button></div></form></div>'
      : '';

    var shippingNote =
      totals.shipping === 0
        ? '<p>₺15.000 üzeri siparişlerde <strong>ücretsiz sigortalı kargo</strong> veya Marmaris marina içi teslimat hakkı kazandınız.</p>'
        : '<p>Ücretsiz sigortalı marin kargo için sepetinize <strong>' +
          Kerteriz.formatTRY(totals.remainingForFree) +
          '</strong> değerinde ürün daha ekleyebilirsiniz.</p>';

    root.innerHTML =
      '<div class="cart-layout">' +
      '<div class="cart-main">' +
      '<div class="cart-list-header">' +
      '<div><h2 class="cart-list-header__title serif-title">Sepetteki Ürünler (' +
      totals.totalItems +
      ' Adet)</h2><p class="cart-list-header__sub">Ürün adetlerini güncelleyebilir veya sepetinizden çıkarabilirsiniz.</p></div>' +
      '<button type="button" class="cart-clear-btn" id="cart-clear-all">' +
      Kerteriz.ICONS.trash +
      '<span>Sepeti Temizle</span></button></div>' +
      '<ul class="cart-items-list">' +
      itemsHtml +
      '</ul>' +
      checkoutHtml +
      '</div>' +
      '<aside class="cart-summary" aria-label="Sipariş özeti">' +
      '<div class="cart-summary__card">' +
      '<span class="cart-summary__eyebrow">SİPARİŞ ÖZETİ</span>' +
      '<h2 class="cart-summary__title serif-title">Tutar ve Teslimat</h2>' +
      '<dl class="cart-summary__rows">' +
      '<div class="cart-summary__row"><dt>Ürün Adedi</dt><dd>' +
      totals.totalItems +
      ' Adet</dd></div>' +
      '<div class="cart-summary__row"><dt>Ara Toplam</dt><dd id="summary-subtotal">' +
      Kerteriz.formatTRY(totals.subtotal) +
      '</dd></div>' +
      '<div class="cart-summary__row"><dt>Örnek Kargo / Marina Teslimatı</dt><dd class="' +
      (totals.shipping === 0 ? 'is-free' : '') +
      '">' +
      (totals.shipping === 0 ? 'Ücretsiz' : Kerteriz.formatTRY(totals.shipping)) +
      '</dd></div></dl>' +
      '<div class="cart-summary__shipping-note">' +
      Kerteriz.ICONS.compass +
      shippingNote +
      '</div>' +
      '<div class="cart-summary__grand"><span>Genel Toplam</span><strong class="serif-title" id="summary-grand-total">' +
      Kerteriz.formatTRY(totals.grandTotal) +
      '</strong></div>' +
      (!showCheckout
        ? '<button type="button" class="btn btn--primary-light cart-summary__cta" id="open-checkout-btn"><span>Siparişi Tamamla</span>' +
          Kerteriz.ICONS.arrowRight +
          '</button>'
        : '') +
      '<a href="market.html" class="cart-summary__continue">' +
      Kerteriz.ICONS.arrowLeft +
      '<span>Alışverişe Devam Et</span></a>' +
      '<p class="cart-summary__disclaimer">Örnek tasarım ön izlemesidir; gerçek ödeme altyapısı bulunmamaktadır. ' +
      Kerteriz.CONFIG.marinaLocation +
      '.</p></div></aside></div>';

    bindCheckoutForm();
  }

  function bindCheckoutForm() {
    var form = document.getElementById('cart-checkout-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fullName = document.getElementById('checkout-fullname').value.trim();
      var email = document.getElementById('checkout-email').value.trim();
      var phone = document.getElementById('checkout-phone').value.trim();
      var address = document.getElementById('checkout-address').value.trim();

      var errors = {
        fullname: fullName.length < 3 ? 'Lütfen adınızı ve soyadınızı eksiksiz giriniz.' : '',
        email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Lütfen geçerli bir e-posta adresi giriniz.' : '',
        phone: phone.replace(/\D/g, '').length < 10 ? 'Lütfen geçerli bir telefon numarası giriniz.' : '',
        address: address.length < 10 ? 'Lütfen teslimat veya marina adresinizi detaylı giriniz.' : '',
      };

      var hasError = false;
      Object.keys(errors).forEach(function (key) {
        var errEl = document.getElementById('err-' + key);
        var inputEl = document.getElementById('checkout-' + key);
        if (errEl) errEl.textContent = errors[key];
        if (inputEl) inputEl.setAttribute('aria-invalid', errors[key] ? 'true' : 'false');
        if (errors[key]) hasError = true;
      });

      if (hasError) return;

      var totals = calculateTotals();
      orderConfirmation = {
        orderNumber: generateOrderCode(),
        createdAt: new Date().toLocaleString('tr-TR', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        customer: {
          fullName: fullName,
          email: email,
          phone: phone,
          address: address,
        },
        items: totals.items,
        totalItems: totals.totalItems,
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        grandTotal: totals.grandTotal,
      };

      showCheckout = false;
      Kerteriz.Cart.clear();
      renderCartPage();
      global.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    Kerteriz.initShell('cart');
    renderCartPage();

    Kerteriz.Cart.subscribe(function () {
      if (!orderConfirmation) {
        renderCartPage();
      }
    });

    document.addEventListener('click', function (e) {
      var incBtn = e.target.closest('[data-qty-inc]');
      if (incBtn) {
        var pid = incBtn.getAttribute('data-qty-inc');
        Kerteriz.Cart.updateQuantity(pid, Kerteriz.Cart.getItemQuantity(pid) + 1);
        return;
      }

      var decBtn = e.target.closest('[data-qty-dec]');
      if (decBtn) {
        var pidDec = decBtn.getAttribute('data-qty-dec');
        Kerteriz.Cart.updateQuantity(pidDec, Kerteriz.Cart.getItemQuantity(pidDec) - 1);
        return;
      }

      var removeBtn = e.target.closest('[data-remove-item]');
      if (removeBtn) {
        Kerteriz.Cart.removeItem(removeBtn.getAttribute('data-remove-item'));
        return;
      }

      if (e.target.closest('#cart-clear-all')) {
        showCheckout = false;
        Kerteriz.Cart.clear();
        return;
      }

      if (e.target.closest('#open-checkout-btn')) {
        showCheckout = true;
        renderCartPage();
        var panel = document.getElementById('checkout-panel');
        if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      if (e.target.closest('#cancel-checkout-btn')) {
        showCheckout = false;
        renderCartPage();
      }
    });
  });
})(window);
