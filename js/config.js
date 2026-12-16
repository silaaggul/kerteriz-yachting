/**
 * KERTERİZ YACHTING — Merkezi Marka ve İletişim Yapılandırması
 *
 * WhatsApp numarasını güncellemek için yalnızca aşağıdaki `whatsappNumber`
 * alanını ülke koduyla birlikte (boşluksuz ve "+" olmadan, örn. "905321234567")
 * değiştirmeniz yeterlidir. Tüm 4 sayfadaki WhatsApp bağlantıları otomatik güncellenir.
 */
(function (global) {
  'use strict';

  var Kerteriz = (global.Kerteriz = global.Kerteriz || {});

  Kerteriz.CONFIG = {
    brandName: 'KERTERİZ YACHTING',
    shortName: 'KERTERİZ',
    subtitle: 'MARMARİS · AKDENİZ',
    coordinates: '36°51\'12"K · 28°16\'24"D',
    bearing: 'BRG 214° SW — MARMARİS KÖRFEZİ',
    address: 'Tepe Mah. Barbaros Cad. Yat Marina Bulvarı No: 42, 48700 Marmaris / Muğla',
    marinaLocation: 'Netsel & Marmaris Yat Marina Bölgesi',
    phoneDisplay: '+90 (252) 412 84 90',
    phoneHref: 'tel:+902524128490',
    email: 'concierge@kerterizyachting.com',
    emailHref: 'mailto:concierge@kerterizyachting.com',
    vhfChannel: 'VHF Kanal 72 · Kerteriz Ops',
    workingHours: 'Her Gün · 08:30 – 21:00 (Sezon Boyu 7/24 Teknik Destek)',

    // WhatsApp iletişim yapılandırması (Örnek yer tutucu — gerçek işletme numaranızı buraya giriniz)
    whatsappNumber: '905XXXXXXXXX',
    whatsappDefaultMessage:
      'Merhaba Kerteriz Yachting, yatçılık hizmetleriniz ve Marine Market ürünleriniz hakkında bilgi almak istiyorum.',

    freeShippingThreshold: 15000,
    standardShippingFee: 450,
  };

  Kerteriz.getWhatsAppHref = function (customMessage) {
    var number = (Kerteriz.CONFIG.whatsappNumber || '').replace(/\D/g, '');
    var text = encodeURIComponent(customMessage || Kerteriz.CONFIG.whatsappDefaultMessage);
    if (number.length >= 10) {
      return 'https://wa.me/' + number + '?text=' + text;
    }
    return 'https://wa.me/?text=' + text;
  };

  Kerteriz.formatTRY = function (amount) {
    return '₺' + Number(amount || 0).toLocaleString('tr-TR');
  };
})(window);
