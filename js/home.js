/**
 * KERTERİZ YACHTING — Ana Sayfa Etkileşimleri (index.html)
 */
(function (global) {
  'use strict';

  var Kerteriz = global.Kerteriz;

  function renderFleet() {
    var container = document.getElementById('charter-fleet-grid');
    if (!container) return;

    container.innerHTML = Kerteriz.DATA.yachts
      .map(function (yacht, index) {
        return (
          '<article class="yacht-card reveal">' +
          '<div class="yacht-card__media" data-yacht-detail="' +
          yacht.id +
          '" role="button" tabindex="0" aria-label="' +
          Kerteriz.escapeHtml(yacht.name) +
          ' detaylarını incele">' +
          '<img src="' +
          yacht.image +
          '" alt="' +
          Kerteriz.escapeHtml(yacht.name + ' — ' + yacht.category) +
          '" class="yacht-card__image" loading="lazy" />' +
          '<span class="yacht-card__index">0' +
          (index + 1) +
          '</span>' +
          '<span class="yacht-card__port">' +
          Kerteriz.escapeHtml(yacht.homePort) +
          '</span></div>' +
          '<div class="yacht-card__body">' +
          '<div class="yacht-card__top">' +
          '<span class="yacht-card__category">' +
          Kerteriz.escapeHtml(yacht.category) +
          '</span>' +
          '<h3 class="yacht-card__name serif-title">' +
          Kerteriz.escapeHtml(yacht.name) +
          '</h3>' +
          '<p class="yacht-card__tagline">' +
          Kerteriz.escapeHtml(yacht.tagline) +
          '</p></div>' +
          '<dl class="yacht-card__specs">' +
          '<div class="yacht-card__spec"><dt>Misafir Kapasitesi</dt><dd>' +
          yacht.guests +
          ' Misafir</dd></div>' +
          '<div class="yacht-card__spec"><dt>Boy / Kabin</dt><dd>' +
          yacht.lengthMeters +
          'm · ' +
          yacht.cabins +
          ' Kabin</dd></div>' +
          '<div class="yacht-card__spec yacht-card__spec--price"><dt>Günlük Kira</dt><dd>' +
          Kerteriz.escapeHtml(yacht.dailyPriceFormatted) +
          '</dd></div></dl>' +
          '<div class="yacht-card__actions">' +
          '<button type="button" class="yacht-card__detail-btn" data-yacht-detail="' +
          yacht.id +
          '"><span>Yat Özellikleri</span>' +
          Kerteriz.ICONS.arrowUpRight +
          '</button>' +
          '<a href="#iletisim" class="yacht-card__inquire-btn" data-inquire-service="Yat Kiralama" data-inquire-note="' +
          Kerteriz.escapeHtml(
            yacht.name +
              ' (' +
              yacht.category +
              ' · ' +
              yacht.guests +
              ' Misafir) için müsaitlik ve özel kiralama teklifi almak istiyorum.'
          ) +
          '"><span>Rezervasyon Sor</span>' +
          Kerteriz.ICONS.arrowRight +
          '</a></div></div></article>'
        );
      })
      .join('');
  }

  function renderServices() {
    var container = document.getElementById('services-showcase-list');
    if (!container) return;

    container.innerHTML = Kerteriz.DATA.services
      .map(function (service) {
        var deliverablesHtml = service.deliverables
          .map(function (item) {
            return (
              '<li class="service-row__list-item"><span class="service-row__check">' +
              Kerteriz.ICONS.check +
              '</span><span>' +
              Kerteriz.escapeHtml(item) +
              '</span></li>'
            );
          })
          .join('');

        return (
          '<article class="service-row reveal">' +
          '<div class="service-row__media">' +
          '<img src="' +
          service.image +
          '" alt="' +
          Kerteriz.escapeHtml(service.title) +
          ' — Kerteriz Yachting Marmaris" class="service-row__image" loading="lazy" />' +
          '<span class="service-row__number serif-title">' +
          service.number +
          '</span></div>' +
          '<div class="service-row__content">' +
          '<span class="service-row__subtitle">' +
          Kerteriz.escapeHtml(service.subtitle) +
          '</span>' +
          '<h3 class="service-row__title serif-title">' +
          Kerteriz.escapeHtml(service.title) +
          '</h3>' +
          '<p class="service-row__desc">' +
          Kerteriz.escapeHtml(service.description) +
          '</p>' +
          '<ul class="service-row__list">' +
          deliverablesHtml +
          '</ul>' +
          '<div class="service-row__actions">' +
          '<a href="#iletisim" class="btn btn--gold-outline" data-inquire-service="' +
          Kerteriz.escapeHtml(service.title) +
          '" data-inquire-note="' +
          Kerteriz.escapeHtml(
            service.title + ' hizmetiniz kapsamında detaylı bilgi ve ön görüşme talep ediyorum.'
          ) +
          '"><span>' +
          Kerteriz.escapeHtml(service.ctaLabel) +
          '</span>' +
          Kerteriz.ICONS.arrowRight +
          '</a>' +
          '<button type="button" class="editorial-link editorial-link--on-dark service-row__more" data-service-detail="' +
          service.id +
          '"><span>Hizmet Kapsamı</span></button>' +
          '</div></div></article>'
        );
      })
      .join('');
  }

  function renderMarketPreview() {
    var container = document.getElementById('home-market-preview-grid');
    if (!container) return;

    var featured = Kerteriz.DATA.products.filter(function (p) {
      return p.featuredOnHome;
    });

    container.innerHTML = featured
      .map(function (product) {
        return (
          '<article class="product-card reveal">' +
          '<a href="urun.html?slug=' +
          encodeURIComponent(product.slug) +
          '" class="product-card__media" aria-label="' +
          Kerteriz.escapeHtml(product.name) +
          ' ürün detay sayfasını aç">' +
          '<img src="' +
          product.image +
          '" alt="' +
          Kerteriz.escapeHtml(product.name) +
          '" class="product-card__image" loading="lazy" />' +
          '<span class="product-card__badge">' +
          Kerteriz.escapeHtml(product.category) +
          '</span></a>' +
          '<div class="product-card__body">' +
          '<div class="product-card__meta">' +
          '<span class="product-card__code">' +
          Kerteriz.escapeHtml(product.code) +
          '</span>' +
          '<span class="stock-pill"><span class="stock-pill__dot"></span>' +
          Kerteriz.escapeHtml(product.stockLabel) +
          '</span></div>' +
          '<h3 class="product-card__name serif-title"><a href="urun.html?slug=' +
          encodeURIComponent(product.slug) +
          '">' +
          Kerteriz.escapeHtml(product.name) +
          '</a></h3>' +
          '<p class="product-card__spec">' +
          Kerteriz.escapeHtml(product.shortDesc) +
          '</p>' +
          '<div class="product-card__footer">' +
          '<div class="product-card__price-wrap">' +
          '<span class="product-card__price-label">Örnek Satış Fiyatı</span>' +
          '<strong class="product-card__price serif-title">' +
          Kerteriz.formatTRY(product.price) +
          '</strong></div>' +
          '<a href="urun.html?slug=' +
          encodeURIComponent(product.slug) +
          '" class="product-card__preview-cta"><span>İncele</span>' +
          Kerteriz.ICONS.arrowUpRight +
          '</a></div></div></article>'
        );
      })
      .join('');
  }

  function openYachtModal(yachtId) {
    var yacht = Kerteriz.DATA.yachts.find(function (y) {
      return y.id === yachtId;
    });
    if (!yacht) return;

    var highlightsHtml = yacht.highlights
      .map(function (h) {
        return '<li>' + Kerteriz.ICONS.check + '<span>' + Kerteriz.escapeHtml(h) + '</span></li>';
      })
      .join('');

    var html =
      '<div class="dossier-modal__media"><img src="' +
      yacht.image +
      '" alt="' +
      Kerteriz.escapeHtml(yacht.name) +
      '" /></div>' +
      '<span class="dossier-modal__tag">' +
      Kerteriz.escapeHtml(yacht.category) +
      '</span>' +
      '<h3 class="dossier-modal__title serif-title">' +
      Kerteriz.escapeHtml(yacht.name) +
      '</h3>' +
      '<p class="dossier-modal__desc">' +
      Kerteriz.escapeHtml(yacht.tagline) +
      '</p>' +
      '<dl class="dossier-modal__specs">' +
      '<div><dt>Bağlama Limanı</dt><dd>' +
      Kerteriz.escapeHtml(yacht.homePort) +
      '</dd></div>' +
      '<div><dt>Misafir Kapasitesi</dt><dd>' +
      yacht.guests +
      ' Misafir</dd></div>' +
      '<div><dt>Tam Boy / Kabin</dt><dd>' +
      yacht.lengthMeters +
      ' Metre · ' +
      yacht.cabins +
      ' Kabin</dd></div>' +
      '<div><dt>Mürettebat</dt><dd>' +
      yacht.crewCount +
      ' Kişilik Profesyonel Ekip</dd></div>' +
      '<div class="dossier-modal__specs-highlight"><dt>Örnek Günlük Kira</dt><dd>' +
      Kerteriz.escapeHtml(yacht.dailyPriceFormatted) +
      '</dd></div></dl>' +
      '<h4 class="dossier-modal__subhead">Öne Çıkan Donanım ve Ayrıcalıklar</h4>' +
      '<ul class="dossier-modal__list">' +
      highlightsHtml +
      '</ul>' +
      '<a href="#iletisim" class="btn btn--navy dossier-modal__cta" data-close-modal data-inquire-service="Yat Kiralama" data-inquire-note="' +
      Kerteriz.escapeHtml(yacht.name + ' için özel kiralama teklifi almak istiyorum.') +
      '"><span>Bu Yat İçin Özel Teklif Alın</span>' +
      Kerteriz.ICONS.arrowRight +
      '</a>';

    Kerteriz.openModal('YAT TEKNİK DOSYASI', html);
  }

  function openServiceModal(serviceId) {
    var service = Kerteriz.DATA.services.find(function (s) {
      return s.id === serviceId;
    });
    if (!service) return;

    var listHtml = service.deliverables
      .map(function (d) {
        return '<li>' + Kerteriz.ICONS.check + '<span>' + Kerteriz.escapeHtml(d) + '</span></li>';
      })
      .join('');

    var html =
      '<div class="dossier-modal__media"><img src="' +
      service.image +
      '" alt="' +
      Kerteriz.escapeHtml(service.title) +
      '" /></div>' +
      '<span class="dossier-modal__tag">' +
      Kerteriz.escapeHtml(service.subtitle) +
      '</span>' +
      '<h3 class="dossier-modal__title serif-title">' +
      Kerteriz.escapeHtml(service.title) +
      '</h3>' +
      '<p class="dossier-modal__desc">' +
      Kerteriz.escapeHtml(service.description) +
      '</p>' +
      '<h4 class="dossier-modal__subhead">Hizmet Kapsamı</h4>' +
      '<ul class="dossier-modal__list">' +
      listHtml +
      '</ul>' +
      '<a href="#iletisim" class="btn btn--navy dossier-modal__cta" data-close-modal data-inquire-service="' +
      Kerteriz.escapeHtml(service.title) +
      '" data-inquire-note="' +
      Kerteriz.escapeHtml(service.title + ' hakkında uzman ekibinizle görüşmek istiyorum.') +
      '"><span>' +
      Kerteriz.escapeHtml(service.ctaLabel) +
      '</span>' +
      Kerteriz.ICONS.arrowRight +
      '</a>';

    Kerteriz.openModal('HİZMET PROTOKOLÜ', html);
  }

  function initContactForm() {
    var form = document.getElementById('home-contact-form');
    var successBox = document.getElementById('home-contact-success');
    var resetBtn = document.getElementById('home-contact-reset');
    var waDirect = document.getElementById('contact-whatsapp-link');

    if (waDirect) {
      waDirect.href = Kerteriz.getWhatsAppHref();
    }

    if (!form || !successBox) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('contact-name').value.trim();
      var service = document.getElementById('contact-service').value;

      document.getElementById('contact-success-name').textContent = name || 'Sayın Misafirimiz';
      document.getElementById('contact-success-service').textContent = service;
      form.hidden = true;
      successBox.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        successBox.hidden = true;
        form.hidden = false;
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderFleet();
    renderServices();
    renderMarketPreview();
    Kerteriz.initShell('home');
    initContactForm();

    document.addEventListener('click', function (e) {
      var yachtBtn = e.target.closest('[data-yacht-detail]');
      if (yachtBtn) {
        openYachtModal(yachtBtn.getAttribute('data-yacht-detail'));
        return;
      }

      var serviceBtn = e.target.closest('[data-service-detail]');
      if (serviceBtn) {
        openServiceModal(serviceBtn.getAttribute('data-service-detail'));
        return;
      }

      var inquireLink = e.target.closest('[data-inquire-service]');
      if (inquireLink) {
        var svc = inquireLink.getAttribute('data-inquire-service');
        var note = inquireLink.getAttribute('data-inquire-note');
        var svcSelect = document.getElementById('contact-service');
        var msgInput = document.getElementById('contact-message');
        var form = document.getElementById('home-contact-form');
        var successBox = document.getElementById('home-contact-success');
        if (form && successBox) {
          form.hidden = false;
          successBox.hidden = true;
        }
        if (svcSelect && svc) svcSelect.value = svc;
        if (msgInput && note) msgInput.value = note;
      }
    });
  });
})(window);
