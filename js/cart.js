/**
 * KERTERİZ YACHTING — Sepet Veri Yönetimi (localStorage tabanlı)
 * file:// ve http:// protokollerinde sorunsuz çalışır.
 */
(function (global) {
  'use strict';

  var Kerteriz = (global.Kerteriz = global.Kerteriz || {});
  var STORAGE_KEY = 'kerteriz_yachting_cart_static_v1';
  var listeners = [];

  function readItems() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (entry) {
        return entry && typeof entry.productId === 'string' && Number(entry.quantity) > 0;
      });
    } catch (err) {
      return [];
    }
  }

  function writeItems(items) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      // Depolama erişilemezse sessizce devam et
    }
    notify(items);
  }

  function notify(items) {
    listeners.forEach(function (fn) {
      try {
        fn(items);
      } catch (err) {
        // Dinleyici hatasını yutma yerine izole et
      }
    });
  }

  function getHydratedItems() {
    var rawItems = readItems();
    var catalog = (Kerteriz.DATA && Kerteriz.DATA.products) || [];
    var result = [];

    rawItems.forEach(function (entry) {
      var product = catalog.find(function (p) {
        return p.id === entry.productId;
      });
      if (product) {
        result.push({
          product: product,
          quantity: Math.max(1, Math.floor(Number(entry.quantity))),
        });
      }
    });

    return result;
  }

  Kerteriz.Cart = {
    subscribe: function (fn) {
      listeners.push(fn);
      return function () {
        listeners = listeners.filter(function (item) {
          return item !== fn;
        });
      };
    },

    getItems: function () {
      return getHydratedItems();
    },

    getTotalItems: function () {
      return getHydratedItems().reduce(function (sum, item) {
        return sum + item.quantity;
      }, 0);
    },

    getSubtotal: function () {
      return getHydratedItems().reduce(function (sum, item) {
        return sum + item.product.price * item.quantity;
      }, 0);
    },

    getItemQuantity: function (productId) {
      var found = readItems().find(function (entry) {
        return entry.productId === productId;
      });
      return found ? Number(found.quantity) : 0;
    },

    addItem: function (productId, quantity) {
      var qty = Math.max(1, Math.floor(Number(quantity) || 1));
      var items = readItems();
      var existing = items.find(function (entry) {
        return entry.productId === productId;
      });

      if (existing) {
        existing.quantity = Math.min(99, existing.quantity + qty);
      } else {
        items.push({ productId: productId, quantity: Math.min(99, qty) });
      }

      writeItems(items);

      var product = Kerteriz.getProductById(productId);
      if (product && typeof Kerteriz.showCartToast === 'function') {
        Kerteriz.showCartToast(product.name, qty);
      }
    },

    updateQuantity: function (productId, nextQuantity) {
      var qty = Math.floor(Number(nextQuantity) || 0);
      var items = readItems();
      if (qty <= 0) {
        items = items.filter(function (entry) {
          return entry.productId !== productId;
        });
      } else {
        items = items.map(function (entry) {
          if (entry.productId === productId) {
            return { productId: productId, quantity: Math.min(99, qty) };
          }
          return entry;
        });
      }
      writeItems(items);
    },

    removeItem: function (productId) {
      var items = readItems().filter(function (entry) {
        return entry.productId !== productId;
      });
      writeItems(items);
    },

    clear: function () {
      writeItems([]);
    },
  };
})(window);
