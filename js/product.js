/**
 * KERTERİZ YACHTING — Dinamik Ürün Detay Sayfası (urun.html)
 * URL parametresi (?slug=...) üzerinden seçilen ürünü görüntüler.
 */
(function (global) {
  'use strict';

  var Kerteriz = global.Kerteriz;
  var currentProduct = null;
  var quantity = 1;

  function resolveProduct() {
    var slug = null;
    try {
      var params = new URLSearchParams(global.location.search);
      slug = params.get('slug');
    } catch (err) {
      slug = null;
    }

    if (slug) {
      var found = Kerteriz.getProductBySlug(slug);
      if (found) return found;
    }
    return Kerteriz.DATA.products[0];
  }

  function updatePurchaseUi() {
    if (!currentProduct) return;

    var qtyValEl = document.getElementById('detail-qty-value');
    var decBtn = document.getElementById('detail-qty-dec');
    var addBtn = document.getElementById('detail-add-cart');
    var inCartNote = document.getElementById('detail-in-cart-note');

    if (qtyValEl) qtyValEl.textContent = String(quantity);
    if (decBtn) decBtn.disabled = quantity <= 1;
    if (addBtn && !addBtn.classList.contains('product-purchase-bar__add--added')) {
      addBtn.innerHTML =
        Kerteriz.ICONS.bag +
        '<span>Sepete Ekle · ' +
        Kerteriz.formatTRY(currentProduct.price * quantity) +
        '</span>';
    }

    var inCartQty = Kerteriz.Cart.getItemQuantity(currentProduct.id);
    if (inCartNote) {
      if (inCartQty > 0) {
        inCartNote.hidden = false;
        inCartNote.innerHTML =
          'Bu üründen şu an sepetinizde <strong>' +
          inCartQty +
          ' adet</strong> bulunmaktadır. <a href="sepet.html" style="text-decoration:underline;margin-left:6px;">Sepete Git</a>';
      } else {
        inCartNote.hidden = true;
      }
    }
  }

  function renderRelated(product) {
    var grid = document.getElementById('related-products-grid');
    if (!grid) return;

    var related = Kerteriz.getRelatedProducts(product, 3);
    grid.innerHTML = related
      .map(function (item) {
        var href = 'urun.html?slug=' + encodeURIComponent(item.slug);
        return (
          '<article class="market-card">' +
          '<a href="' +
          href +
          '" class="market-card__media">' +
          '<img src="' +
          item.image +
          '" alt="' +
          Kerteriz.escapeHtml(item.name) +
          '" class="market-card__image" loading="lazy" />' +
          '<span class="market-card__badge">' +
          Kerteriz.escapeHtml(item.category) +
          '</span></a>' +
          '<div class="market-card__body">' +
          '<div class="market-card__meta">' +
          '<span class="market-card__code">' +
          Kerteriz.escapeHtml(item.code) +
          '</span>' +
          '<span class="stock-pill"><span class="stock-pill__dot"></span>' +
          Kerteriz.escapeHtml(item.stockLabel) +
          '</span></div>' +
          '<h3 class="market-card__name serif-title"><a href="' +
          href +
          '">' +
          Kerteriz.escapeHtml(item.name) +
          '</a></h3>' +
          '<p class="market-card__spec">' +
          Kerteriz.escapeHtml(item.shortDesc) +
          '</p>' +
          '<div class="market-card__price-row">' +
          '<div class="market-card__price-wrap">' +
          '<span class="market-card__price-label">Örnek Fiyat</span>' +
          '<strong class="market-card__price serif-title">' +
          Kerteriz.formatTRY(item.price) +
          '</strong></div>' +
          '<a href="' +
          href +
          '" class="market-card__detail-link"><span>İncele</span>' +
          Kerteriz.ICONS.arrowUpRight +
          '</a></div>' +
          '<button type="button" class="btn btn--navy market-card__add-btn" data-related-add="' +
          item.id +
          '">' +
          Kerteriz.ICONS.bag +
          '<span>Sepete Ekle</span></button></div></article>'
        );
      })
      .join('');
  }

  function renderProductDetail(product) {
    currentProduct = product;
    document.title = product.name + ' | KERTERİZ YACHTING Marine Market';

    var bcCat = document.getElementById('bc-category');
    var bcName = document.getElementById('bc-product-name');
    if (bcCat) {
      bcCat.textContent = product.category;
      bcCat.href = 'market.html?kategori=' + encodeURIComponent(product.category);
    }
    if (bcName) bcName.textContent = product.name;

    var imgEl = document.getElementById('detail-image');
    var badgeEl = document.getElementById('detail-category-badge');
    var codeEl = document.getElementById('detail-code');
    var stockEl = document.getElementById('detail-stock');
    var titleEl = document.getElementById('detail-title');
    var shortEl = document.getElementById('detail-short');
    var priceEl = document.getElementById('detail-price');
    var descEl = document.getElementById('detail-desc');
    var featuresEl = document.getElementById('detail-features');
    var specsEl = document.getElementById('detail-specs');
    var waAskEl = document.getElementById('detail-whatsapp-ask');

    if (imgEl) {
      imgEl.src = product.image;
      imgEl.alt = product.name + ' — ' + product.category;
    }
    if (badgeEl) badgeEl.textContent = product.category;
    if (codeEl) codeEl.textContent = product.code;
    if (stockEl) {
      stockEl.className =
        'stock-pill' + (product.stockCount <= 5 ? ' stock-pill--limited' : '');
      stockEl.innerHTML =
        '<span class="stock-pill__dot"></span>' + Kerteriz.escapeHtml(product.stockLabel);
    }
    if (titleEl) titleEl.textContent = product.name;
    if (shortEl) shortEl.textContent = product.shortDesc;
    if (priceEl) priceEl.textContent = Kerteriz.formatTRY(product.price);
    if (descEl) descEl.textContent = product.description;

    if (featuresEl) {
      featuresEl.innerHTML = product.features
        .map(function (feat) {
          return (
            '<li><span class="product-features-list__icon">' +
            Kerteriz.ICONS.check +
            '</span><span>' +
            Kerteriz.escapeHtml(feat) +
            '</span></li>'
          );
        })
        .join('');
    }

    if (specsEl) {
      specsEl.innerHTML = product.specs
        .map(function (spec) {
          return (
            '<div class="product-specs-table__row"><dt>' +
            Kerteriz.escapeHtml(spec.label) +
            '</dt><dd>' +
            Kerteriz.escapeHtml(spec.value) +
            '</dd></div>'
          );
        })
        .join('');
    }

    if (waAskEl) {
      waAskEl.href = Kerteriz.getWhatsAppHref(
        'Merhaba Kerteriz Yachting, "' +
          product.name +
          '" (' +
          product.code +
          ') ürünü hakkında bilgi almak istiyorum.'
      );
    }

    updatePurchaseUi();
    renderRelated(product);
  }

  document.addEventListener('DOMContentLoaded', function () {
    Kerteriz.initShell('product');
    renderProductDetail(resolveProduct());

    var decBtn = document.getElementById('detail-qty-dec');
    var incBtn = document.getElementById('detail-qty-inc');
    var addBtn = document.getElementById('detail-add-cart');

    if (decBtn) {
      decBtn.addEventListener('click', function () {
        quantity = Math.max(1, quantity - 1);
        updatePurchaseUi();
      });
    }

    if (incBtn) {
      incBtn.addEventListener('click', function () {
        var maxStock = currentProduct ? Math.min(20, currentProduct.stockCount) : 20;
        quantity = Math.min(maxStock, quantity + 1);
        updatePurchaseUi();
      });
    }

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        if (!currentProduct) return;
        Kerteriz.Cart.addItem(currentProduct.id, quantity);
        addBtn.classList.remove('btn--navy');
        addBtn.classList.add('product-purchase-bar__add--added');
        addBtn.innerHTML =
          Kerteriz.ICONS.check + '<span>Sepete Eklendi (' + quantity + ' Adet)</span>';
        updatePurchaseUi();

        global.setTimeout(function () {
          addBtn.classList.remove('product-purchase-bar__add--added');
          addBtn.classList.add('btn--navy');
          updatePurchaseUi();
        }, 1500);
      });
    }

    document.addEventListener('click', function (e) {
      var relBtn = e.target.closest('[data-related-add]');
      if (!relBtn) return;
      Kerteriz.Cart.addItem(relBtn.getAttribute('data-related-add'), 1);
    });

    Kerteriz.Cart.subscribe(function () {
      updatePurchaseUi();
    });
  });
})(window);
