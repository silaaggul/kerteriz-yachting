/**
 * KERTERİZ YACHTING — Marine Market Sayfası (market.html)
 * 6 kategori, 27 ürün, kategori filtreleme, canlı arama, sıralama ve sepete ekleme.
 */
(function (global) {
  'use strict';

  var Kerteriz = global.Kerteriz;

  var state = {
    category: 'Tümü',
    query: '',
    sortBy: 'featured',
  };

  function getQueryParam(key) {
    try {
      var params = new URLSearchParams(global.location.search);
      return params.get(key);
    } catch (err) {
      return null;
    }
  }

  function updateHeroCartSummary() {
    var countEl = document.getElementById('market-cart-count');
    var totalEl = document.getElementById('market-cart-subtotal');
    if (countEl) {
      countEl.textContent = Kerteriz.Cart.getTotalItems() + ' Ürün';
    }
    if (totalEl) {
      totalEl.textContent = Kerteriz.formatTRY(Kerteriz.Cart.getSubtotal());
    }
  }

  function renderCategoryTabs() {
    var tabsEl = document.getElementById('market-category-tabs');
    if (!tabsEl) return;

    var products = Kerteriz.DATA.products;
    var allCats = ['Tümü'].concat(Kerteriz.DATA.categories);

    tabsEl.innerHTML = allCats
      .map(function (cat) {
        var count =
          cat === 'Tümü'
            ? products.length
            : products.filter(function (p) {
                return p.category === cat;
              }).length;
        var active = state.category === cat;

        return (
          '<button type="button" role="tab" aria-selected="' +
          String(active) +
          '" class="market-cat-btn' +
          (active ? ' is-active' : '') +
          '" data-category="' +
          Kerteriz.escapeHtml(cat) +
          '"><span>' +
          Kerteriz.escapeHtml(cat) +
          '</span><span class="market-cat-btn__count">' +
          count +
          '</span></button>'
        );
      })
      .join('');
  }

  function getFilteredProducts() {
    var q = state.query.trim().toLocaleLowerCase('tr-TR');
    var filtered = Kerteriz.DATA.products.filter(function (product) {
      var catMatch = state.category === 'Tümü' || product.category === state.category;
      if (!catMatch) return false;
      if (!q) return true;

      var haystack = [
        product.name,
        product.category,
        product.code,
        product.shortDesc,
        product.description,
      ]
        .join(' ')
        .toLocaleLowerCase('tr-TR');

      return haystack.indexOf(q) !== -1;
    });

    var sorted = filtered.slice();
    if (state.sortBy === 'price-asc') {
      sorted.sort(function (a, b) {
        return a.price - b.price;
      });
    } else if (state.sortBy === 'price-desc') {
      sorted.sort(function (a, b) {
        return b.price - a.price;
      });
    } else if (state.sortBy === 'name-asc') {
      sorted.sort(function (a, b) {
        return a.name.localeCompare(b.name, 'tr-TR');
      });
    }

    return sorted;
  }

  function renderProductCard(product) {
    var inCart = Kerteriz.Cart.getItemQuantity(product.id);
    var detailHref = 'urun.html?slug=' + encodeURIComponent(product.slug);
    var limitedClass = product.stockCount <= 5 ? ' stock-pill--limited' : '';

    return (
      '<article class="market-card">' +
      '<a href="' +
      detailHref +
      '" class="market-card__media" aria-label="' +
      Kerteriz.escapeHtml(product.name) +
      ' detay sayfasını aç">' +
      '<img src="' +
      product.image +
      '" alt="' +
      Kerteriz.escapeHtml(product.name + ' — ' + product.category) +
      '" class="market-card__image" loading="lazy" />' +
      '<span class="market-card__badge">' +
      Kerteriz.escapeHtml(product.category) +
      '</span>' +
      (inCart > 0
        ? '<span class="market-card__in-cart">Sepette: ' + inCart + '</span>'
        : '') +
      '</a>' +
      '<div class="market-card__body">' +
      '<div class="market-card__meta">' +
      '<span class="market-card__code">' +
      Kerteriz.escapeHtml(product.code) +
      '</span>' +
      '<span class="stock-pill' +
      limitedClass +
      '"><span class="stock-pill__dot"></span>' +
      Kerteriz.escapeHtml(product.stockLabel) +
      '</span></div>' +
      '<h2 class="market-card__name serif-title"><a href="' +
      detailHref +
      '">' +
      Kerteriz.escapeHtml(product.name) +
      '</a></h2>' +
      '<p class="market-card__spec">' +
      Kerteriz.escapeHtml(product.shortDesc) +
      '</p>' +
      '<div class="market-card__price-row">' +
      '<div class="market-card__price-wrap">' +
      '<span class="market-card__price-label">Örnek Fiyat</span>' +
      '<strong class="market-card__price serif-title">' +
      Kerteriz.formatTRY(product.price) +
      '</strong></div>' +
      '<a href="' +
      detailHref +
      '" class="market-card__detail-link"><span>İncele</span>' +
      Kerteriz.ICONS.arrowUpRight +
      '</a></div>' +
      '<button type="button" class="btn btn--navy market-card__add-btn" data-add-cart="' +
      product.id +
      '">' +
      Kerteriz.ICONS.bag +
      '<span>Sepete Ekle</span></button>' +
      '</div></article>'
    );
  }

  function renderProducts() {
    var gridEl = document.getElementById('market-catalog-grid');
    var emptyEl = document.getElementById('market-empty-state');
    var countTextEl = document.getElementById('market-results-text');
    var resetBtn = document.getElementById('market-reset-filters');
    if (!gridEl || !emptyEl) return;

    var list = getFilteredProducts();
    var hasFilters = state.category !== 'Tümü' || state.query.trim().length > 0;

    if (countTextEl) {
      var text = '<strong>' + list.length + '</strong> ürün listeleniyor';
      if (state.category !== 'Tümü') {
        text += ' · Kategori: <strong>' + Kerteriz.escapeHtml(state.category) + '</strong>';
      }
      if (state.query.trim()) {
        text += ' · Arama: <strong>&ldquo;' + Kerteriz.escapeHtml(state.query.trim()) + '&rdquo;</strong>';
      }
      countTextEl.innerHTML = text;
    }

    if (resetBtn) {
      resetBtn.hidden = !hasFilters;
    }

    if (list.length === 0) {
      gridEl.innerHTML = '';
      gridEl.hidden = true;
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
      gridEl.hidden = false;
      gridEl.innerHTML = list.map(renderProductCard).join('');
    }
  }

  function resetAllFilters() {
    state.category = 'Tümü';
    state.query = '';
    state.sortBy = 'featured';

    var searchInput = document.getElementById('market-search-input');
    var clearBtn = document.getElementById('market-search-clear');
    var sortSelect = document.getElementById('market-sort-select');
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.hidden = true;
    if (sortSelect) sortSelect.value = 'featured';

    renderCategoryTabs();
    renderProducts();
  }

  document.addEventListener('DOMContentLoaded', function () {
    Kerteriz.initShell('market');

    var urlCat = getQueryParam('kategori');
    if (urlCat && Kerteriz.DATA.categories.indexOf(urlCat) !== -1) {
      state.category = urlCat;
    }

    renderCategoryTabs();
    renderProducts();
    updateHeroCartSummary();

    Kerteriz.Cart.subscribe(function () {
      updateHeroCartSummary();
      renderProducts();
    });

    var tabsEl = document.getElementById('market-category-tabs');
    if (tabsEl) {
      tabsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-category]');
        if (!btn) return;
        state.category = btn.getAttribute('data-category');
        renderCategoryTabs();
        renderProducts();
      });
    }

    var searchInput = document.getElementById('market-search-input');
    var clearBtn = document.getElementById('market-search-clear');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value;
        if (clearBtn) clearBtn.hidden = !state.query;
        renderProducts();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.query = '';
        if (searchInput) searchInput.value = '';
        clearBtn.hidden = true;
        renderProducts();
      });
    }

    var sortSelect = document.getElementById('market-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sortBy = sortSelect.value;
        renderProducts();
      });
    }

    var resetBtn = document.getElementById('market-reset-filters');
    var emptyResetBtn = document.getElementById('market-empty-reset');
    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    document.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-add-cart]');
      if (!addBtn) return;
      var productId = addBtn.getAttribute('data-add-cart');
      Kerteriz.Cart.addItem(productId, 1);

      var freshBtn = document.querySelector('[data-add-cart="' + productId + '"]');
      if (freshBtn) {
        freshBtn.classList.remove('btn--navy');
        freshBtn.classList.add('market-card__add-btn--added');
        freshBtn.innerHTML = Kerteriz.ICONS.check + '<span>Sepete Eklendi</span>';
        global.setTimeout(function () {
          var currentBtn = document.querySelector('[data-add-cart="' + productId + '"]');
          if (currentBtn) {
            currentBtn.classList.remove('market-card__add-btn--added');
            currentBtn.classList.add('btn--navy');
            currentBtn.innerHTML = Kerteriz.ICONS.bag + '<span>Sepete Ekle</span>';
          }
        }, 1200);
      }
    });
  });
})(window);
