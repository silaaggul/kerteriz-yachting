/**
 * KERTERİZ YACHTING — Veri Katmanı
 * Yat filosu, hizmetler, Marmaris koyları ve 6 kategoride 27 Marine Market ürünü.
 */
(function (global) {
  'use strict';

  var Kerteriz = (global.Kerteriz = global.Kerteriz || {});

  var CATEGORIES = [
    'Emniyet',
    'Halat ve Bağlama',
    'Yelken Ekipmanları',
    'Bakım ve Temizlik',
    'Elektronik ve Navigasyon',
    'Güverte ve Yaşam',
  ];

  var PRODUCTS = [
    // =========================================================================
    // 1. EMNİYET (4 Ürün)
    // =========================================================================
    {
      id: 'krz-emn-01',
      slug: 'pro-offshore-275n-sisme-can-yelegi',
      code: 'KRZ · EMN-101',
      name: 'Pro-Offshore 275N Şişme Can Yeleği',
      category: 'Emniyet',
      price: 15650,
      stockCount: 14,
      stockLabel: 'Stokta · 14 Adet',
      image: 'img/product-lifejacket.jpg',
      featuredOnHome: true,
      shortDesc: 'ISO 12402-2 sertifikalı, hidrostatik otomatik tetiklemeli açık deniz can yeleği.',
      description:
        'Uzun mesafe Akdeniz ve açık deniz seyirleri için ergonomik yaka kesimi, paslanmaz 316L çift D-halka emniyet kemeri ve yağmur sıçramalarında yanlış şişmeyi önleyen hidrostatik otomatik tetikleme mekanizması ile geliştirilmiştir.',
      features: [
        '275 Newton kaldırma gücü ile tam teçhizatlı denizciyi saniyeler içinde sırtüstü çevirir',
        'Su basıncıyla devreye giren hidrostatik otomatik + manuel yedek tetikleme',
        'SOLAS onaylı yüksek yansıtıcılı reflektör bantlar ve suyla çalışan flaşör',
        'Yırtılmaya dayanıklı lacivert balistik marin kumaş ve şampanya dikiş detayı',
      ],
      specs: [
        { label: 'Kaldırma Gücü', value: '275N (Açık Deniz Sınıfı)' },
        { label: 'Sertifika', value: 'ISO 12402-2 & SOLAS' },
        { label: 'Tetikleme', value: 'Hidrostatik Otomatik + Manuel' },
        { label: 'Metal Aksam', value: 'AISI 316L Paslanmaz Çelik' },
      ],
    },
    {
      id: 'krz-emn-02',
      slug: 'solas-onayli-can-simidi',
      code: 'KRZ · EMN-102',
      name: 'SOLAS Onaylı Açık Deniz Can Simidi',
      category: 'Emniyet',
      price: 4850,
      stockCount: 18,
      stockLabel: 'Stokta · 18 Adet',
      image: 'img/product-lifejacket.jpg',
      shortDesc: 'Yüksek görünürlüklü UV dayanımlı gövde, 30 metre yüzer savlo uyumlu can simidi.',
      description:
        'Ticari ve özel yatların uluslararası sörvey gereksinimlerini karşılayan, darbe ve tuzlu suya dayanıklı yüksek yoğunluklu polietilen dış kabuklu ve poliüretan köpük dolgulu profesyonel can simidi.',
      features: [
        'SOLAS 74/96 uluslararası denizde can güvenliği normlarına tam uygunluk',
        '4 adet yüksek görünürlüklü gece reflektör bandı ve çevresel tutunma halatı',
        'UV ışınımına ve deniz suyuna karşı çatlama yapmayan dayanıklı gövde',
        'Vardavela braketleri ve 30m yüzer kurtarma halatı ile tam uyumlu çap',
      ],
      specs: [
        { label: 'Ağırlık', value: '2.5 kg (Standart Yat Tipi)' },
        { label: 'Dış / İç Çap', value: '720 mm / 440 mm' },
        { label: 'Sertifika', value: 'SOLAS / MED Onaylı' },
        { label: 'Dolgu', value: 'Kapalı Hücreli Poliüretan Köpük' },
      ],
    },
    {
      id: 'krz-emn-03',
      slug: 'paslanmaz-kilitli-emniyet-halati',
      code: 'KRZ · EMN-103',
      name: 'Çift Kancalı Güverte Emniyet Halatı',
      category: 'Emniyet',
      price: 3950,
      stockCount: 11,
      stockLabel: 'Stokta · 11 Adet',
      image: 'img/product-deck-kit.jpg',
      shortDesc: 'ISO 12401 standartlarında, çift kilitlemeli 316L paslanmaz kancalı esnek yaşam halatı.',
      description:
        'Gece vardiyalarında ve sert havalarda güverte üzerinde güvenli hareket imkânı sunan, aşırı yük göstergeli elastik dokuma şerit ve tek elle açılabilen çift emniyetli 316L paslanmaz çelik kancalardan oluşan yaşam halatı.',
      features: [
        'Kazara açılmayı önleyen çift emniyetli 316L paslanmaz kanca mekanizması',
        'Aşırı gerilmeye maruz kaldığında değişim zamanını gösteren yük indikatörü',
        'Elastik yapı sayesinde güverte üzerinde dolanmayı ve takılmayı azaltır',
        'Gece fener ışığında parlayan entegre reflektif iplik dokuması',
      ],
      specs: [
        { label: 'Uzunluk', value: '1.85 m (Esnek) + 1.0 m Kısa Kol' },
        { label: 'Standart', value: 'ISO 12401 Açık Deniz Güvenliği' },
        { label: 'Kopma Mukavemeti', value: '2.000 kgf' },
        { label: 'Kancalar', value: '3 Adet 316L Paslanmaz Emniyet Kancası' },
      ],
    },
    {
      id: 'krz-emn-04',
      slug: 'acik-deniz-ilk-yardim-cantasi',
      code: 'KRZ · EMN-104',
      name: 'Açık Deniz Su Geçirmez İlk Yardım Çantası',
      category: 'Emniyet',
      price: 5400,
      stockCount: 9,
      stockLabel: 'Stokta · 9 Adet',
      image: 'img/product-lifejacket.jpg',
      shortDesc: '12 kişilik seyirler için IP67 su geçirmez kutuda tam kapsamlı denizcilik ilk yardım seti.',
      description:
        'Yat ve tekne seyirlerinde karşılaşılabilecek yanık, kesik, deniz tutması ve acil travma durumları için hazırlanmış; su geçirmez yüzer kutu içinde 74 parçalık profesyonel marin ilk yardım kiti.',
      features: [
        'IP67 su geçirmez, yüzer ve darbelere dayanıklı contalı teknik çanta',
        'Steril pansuman, elastik bandaj, yanık jeli, termal acil battaniye ve makas',
        'Türkçe ve İngilizce resimli denizde ilk yardım müdahale rehberi',
        '12 kişiye kadar haftalık mavi yolculuk ve açık deniz seyirlerine uygun içerik',
      ],
      specs: [
        { label: 'İçerik', value: '74 Parça Sertifikalı Medikal Malzeme' },
        { label: 'Koruma Sınıfı', value: 'IP67 Su ve Toz Geçirmez' },
        { label: 'Kapasite', value: '12 Kişiye Kadar Mürettebat / Misafir' },
        { label: 'Boyutlar', value: '32 × 23 × 14 cm' },
      ],
    },

    // =========================================================================
    // 2. HALAT VE BAĞLAMA (5 Ürün)
    // =========================================================================
    {
      id: 'krz-hlt-01',
      slug: 'cift-orgu-lacivert-baglama-halati',
      code: 'KRZ · HLT-201',
      name: 'Çift Örgü Lacivert Bağlama Halatı (18mm)',
      category: 'Halat ve Bağlama',
      price: 6450,
      stockCount: 22,
      stockLabel: 'Stokta · 22 Adet',
      image: 'img/product-deck-kit.jpg',
      featuredOnHome: true,
      shortDesc: 'El örgüsü kasalı, UV dayanımlı ve şok emici 18mm yüksek mukavemetli palamar halatı.',
      description:
        'Marina bağlamalarında yumuşak tutuş, yüksek aşınma direnci ve gam yapmayan esnek yapı sunan; bir ucu el işçiliğiyle kasa örülmüş 15 metrelik Ege laciverti marin bağlama halatı.',
      features: [
        'Tuzlu suda sertleşmeyen yüksek mukavemetli çift örgü polyester yapı',
        '40 cm el örgüsü ve deri takviyeli profesyonel bağlama kasası',
        'Güneş ışığına karşı UV stabilize boyalı derin Ege laciverti renk',
        'Yüksek darbe sönümleme özelliği ile rıhtım çalkantısında koç boynuzunu korur',
      ],
      specs: [
        { label: 'Çap / Uzunluk', value: '18 mm · 15 Metre' },
        { label: 'Malzeme', value: 'Yüksek Mukavemetli Çift Örgü Polyester' },
        { label: 'Kopma Yükü', value: '6.400 kg' },
        { label: 'Kasa İşçiliği', value: 'El Örgüsü 40 cm Kasa + Kırbaç Dikiş' },
      ],
    },
    {
      id: 'krz-hlt-02',
      slug: 'el-dikisi-deri-usturmaca-seti',
      code: 'KRZ · HLT-202',
      name: 'Ağır Hizmet Marin Usturmaça & Deri Askı Seti',
      category: 'Halat ve Bağlama',
      price: 12900,
      stockCount: 8,
      stockLabel: 'Stokta · 8 Set',
      image: 'img/product-deck-kit.jpg',
      shortDesc: 'Çift cidarlı PVC usturmaça, lacivert kılıf ve küpeşte koruyucu İtalyan marin deri askı.',
      description:
        'Yat bordasını ve vernikli ahşap küpeşteleri rıhtım temasından ve çizilmelerden koruyan yüksek basınç dayanımlı marin usturmaça ile el dikişi kum beji marin deri askı seti.',
      features: [
        'Güneş ve sürtünmeye dayanıklı çıkarılabilir lacivert marin kılıf dahil',
        'Küpeşte boyasını ve tiki koruyan su itici kum beji İtalyan deri askı',
        'Tek yönlü pirinç hava supabı ile uzun süreli basınç koruması',
        '15–35 metre arası motor yat ve gulet bordaları için ideal ebat',
      ],
      specs: [
        { label: 'Boyut', value: 'Ø 30 cm × 85 cm (Ağır Hizmet)' },
        { label: 'Set İçeriği', value: '2 Adet Usturmaça + 2 Adet Deri Askı' },
        { label: 'Gövde', value: 'UV Stabilize Marine PVC' },
        { label: 'Kılıf', value: 'Yıkanabilir Lacivert Akrilik Örgü' },
      ],
    },
    {
      id: 'krz-hlt-03',
      slug: '316l-paslanmaz-ultra-capa-16kg',
      code: 'KRZ · HLT-203',
      name: '316L Paslanmaz Çelik Ultra Çapa (16 kg)',
      category: 'Halat ve Bağlama',
      price: 29400,
      stockCount: 4,
      stockLabel: 'Sınırlı Stok · 4 Adet',
      image: 'img/service-maintenance.jpg',
      shortDesc: 'Ayna polisajlı, kurşun dolgulu burun yapısıyla kum ve erişte zeminde anında tutunan çapa.',
      description:
        'Marmaris ve Göcek koylarının kum, çamur ve erişte tabanlarında ilk çekişte derine gömülen, kurşun ağırlıklı ucu sayesinde her zaman doğru açıda konumlanan 316L paslanmaz çelik çapa.',
      features: [
        'İçi kurşun dolgulu ağırlık merkezi ile deniz tabanında anında saplanma',
        'El polisajlı AISI 316L paslanmaz çelik ile korozyona karşı ömür boyu dayanım',
        'Rüzgâr yönü değiştiğinde tarama yapmadan kendi ekseninde yeniden tutunma',
        'Baş makarası üzerinde estetik ve sarsıntısız oturuş sağlayan geometri',
      ],
      specs: [
        { label: 'Ağırlık', value: '16 kg' },
        { label: 'Tekne Boyu Uyumu', value: '11 m – 15 m Yatlar' },
        { label: 'Malzeme', value: 'AISI 316L Paslanmaz Çelik (Ayna Polisaj)' },
        { label: 'Garanti', value: 'Ömür Boyu Kırılma Garantisi' },
      ],
    },
    {
      id: 'krz-hlt-04',
      slug: 'kalibreli-galvanizli-demir-zinciri-10mm',
      code: 'KRZ · HLT-204',
      name: 'Kalibreli Sıcak Daldırma Demir Zinciri (10mm · 50m)',
      category: 'Halat ve Bağlama',
      price: 19800,
      stockCount: 6,
      stockLabel: 'Stokta · 6 Rulo',
      image: 'img/service-maintenance.jpg',
      shortDesc: 'DIN 766 / ISO 4565 kalibreli, ırgat barbotinlerine tam uyumlu Grade 40 marin zincir.',
      description:
        'Elektrikli ve hidrolik ırgat barbotinlerinde atlama yapmadan sessiz çalışan, sıcak daldırma galvaniz kaplamalı yüksek çekme mukavemetli 10mm kalibreli tekne demir zinciri.',
      features: [
        'DIN 766 ve ISO 4565 uluslararası ırgat kalibrasyon standartlarına tam uyum',
        'Yüksek çinko kalınlıklı sıcak daldırma galvaniz ile uzun korozyon ömrü',
        'Her 10 metrede kolay mesafe takibi için renkli derinlik işaretleyicileri hediye',
        'Sertifikalı çekme testi raporu ile Marmaris depomuzdan sevkiyat',
      ],
      specs: [
        { label: 'Bakla Çapı', value: '10 mm (Grade 40)' },
        { label: 'Uzunluk', value: '50 Metre (Tek Parça)' },
        { label: 'Standart', value: 'DIN 766 / ISO 4565 Kalibreli' },
        { label: 'Kopma Yükü', value: '6.300 kg' },
      ],
    },
    {
      id: 'krz-hlt-05',
      slug: '316l-paslanmaz-kilit-mapa-seti',
      code: 'KRZ · HLT-205',
      name: '316L Dövme Paslanmaz Yaylı Kilit & Mapa Seti',
      category: 'Halat ve Bağlama',
      price: 3650,
      stockCount: 26,
      stockLabel: 'Stokta · 26 Set',
      image: 'img/product-deck-kit.jpg',
      shortDesc: 'Ağır yük dayanımlı dövme 316L D-kilit, omega kilit ve fırdöndülü yaylı kilit seti.',
      description:
        'Çapa bağlantıları, palamar hatları ve yelken iskotaları için dövme AISI 316L deniz çeliğinden üretilmiş, emniyet pimli ve yüksek çalışma yüküne sahip 4 parçalık profesyonel kilit seti.',
      features: [
        'Döküm değil sıcak dövme AISI 316L çelik ile üstün darbe ve yorulma direnci',
        'Kendiliğinden gevşemeyi önleyen içten alyanlı / kilitli pim tasarımı',
        'Ayna polisajlı yüzey sayesinde tuz birikimini ve korozyonu minimize eder',
        '10mm–14mm zincir ve halat sistemleri için 4 farklı kilit tipi tek sette',
      ],
      specs: [
        { label: 'Set İçeriği', value: '2 Omega Kilit · 1 D-Kilit · 1 Fırdöndülü Kilit' },
        { label: 'Malzeme', value: 'Dövme AISI 316L Paslanmaz' },
        { label: 'Çalışma Yükü (SWL)', value: '1.850 kg' },
        { label: 'Pim Çapı', value: '12 mm' },
      ],
    },

    // =========================================================================
    // 3. YELKEN EKİPMANLARI (4 Ürün)
    // =========================================================================
    {
      id: 'krz-ylk-01',
      slug: 'rulmanli-aluminyum-yelken-makarasi',
      code: 'KRZ · YLK-301',
      name: 'Rulmanlı Alüminyum Ana Yelken Makarası (60mm)',
      category: 'Yelken Ekipmanları',
      price: 5750,
      stockCount: 13,
      stockLabel: 'Stokta · 13 Adet',
      image: 'img/yacht-gulet.jpg',
      shortDesc: 'Düşük sürtünmeli Delrin bilyalı rulman, sert anodize alüminyum yanak ve fırdöndülü başlık.',
      description:
        'Ana yelken iskotası ve mandar hatlarında yüksek yük altında dahi parmak ucuyla akıcı trim imkânı sunan, sert anodize deniz alüminyumu yanaklı ve çift sıralı rulmanlı profesyonel makara.',
      features: [
        'UV korumalı Delrin bilyalı rulman sistemi ile minimum sürtünme kaybı',
        '360° dönebilen veya sabitlenebilen paslanmaz çelik fırdöndü başlık',
        'Tuz kristallerinin kolayca yıkanmasını sağlayan açık temizleme kanalları',
        '8mm ile 14mm arası modern yelken halatlarına tam uyum',
      ],
      specs: [
        { label: 'Makara Çapı', value: '60 mm' },
        { label: 'Maks. Halat Çapı', value: '14 mm' },
        { label: 'Çalışma Yükü (MWL)', value: '950 kg' },
        { label: 'Gövde', value: 'Sert Anodize 6061-T6 Marin Alüminyum' },
      ],
    },
    {
      id: 'krz-ylk-02',
      slug: 'kilitlemeli-paslanmaz-vinc-kolu',
      code: 'KRZ · YLK-302',
      name: 'Kilitlemeli Paslanmaz Çelik Vinç Kolu (250mm)',
      category: 'Yelken Ekipmanları',
      price: 4950,
      stockCount: 15,
      stockLabel: 'Stokta · 15 Adet',
      image: 'img/service-maintenance.jpg',
      shortDesc: 'Tek elle açılan kilit mandallı, bilyalı tutma saplı ve yüzer alüminyum/çelik vinç kolu.',
      description:
        'Sert rüzgârda tramola ve kavança manevralarında hızlı güç aktarımı sağlayan, başparmak mandallı emniyet kilidi ve rulmanlı çift kavramalı tutma topuzuna sahip 10 inç marin vinç kolu.',
      features: [
        'Tek hareketle takılıp çıkarılabilen başparmak kilit mekanizması',
        'Bilek yorgunluğunu azaltan bilyalı, serbest dönen ergonomik tutma kolu',
        'Harken, Lewmar ve Andersen standart yıldız yuvalarına tam uyumlu',
        'Korozyona dayanıklı sert anodize gövde ve paslanmaz kilit mekanizması',
      ],
      specs: [
        { label: 'Uzunluk', value: '250 mm (10 inç)' },
        { label: 'Uyumluluk', value: 'Evrensel 8 Köşe Yıldız Vinç Yuvası' },
        { label: 'Ağırlık', value: '520 gr (Hafif Dövme Alaşım)' },
        { label: 'Kilit Tipi', value: 'Başparmak Mandallı Emniyet Kilidi' },
      ],
    },
    {
      id: 'krz-ylk-03',
      slug: 'dyneema-cekirdekli-yelken-halati',
      code: 'KRZ · YLK-303',
      name: 'Dyneema Çekirdekli Yelken Halatı (12mm · 30m)',
      category: 'Yelken Ekipmanları',
      price: 9200,
      stockCount: 10,
      stockLabel: 'Stokta · 10 Rulo',
      image: 'img/product-deck-kit.jpg',
      shortDesc: 'Sıfıra yakın esneme payı, yüksek ısı ve sürtünme dirençli profesyonel mandar/iskota halatı.',
      description:
        'Yelken formunu yüksek rüzgâr basınçlarında dahi sabit tutan Dyneema SK78 iç çekirdekli ve stoperlerde kaymayı önleyen 24 örgü polyester dış mantolu performans yelken halatı.',
      features: [
        '%1.5 altında son derece düşük uzama oranı ile keskin yelken trimi',
        'Vinç tamburu ve halat stoperlerinde maksimum kavrama sağlayan dış manto',
        'Su emmeyen iç lif yapısı sayesinde ıslakken dahi hafif ve esnek kalır',
        'Mandar, ana yelken iskotası ve cenova hatları için çok yönlü kullanım',
      ],
      specs: [
        { label: 'Çap / Uzunluk', value: '12 mm · 30 Metre' },
        { label: 'Çekirdek', value: '12 Örgü Dyneema SK78' },
        { label: 'Kopma Yükü', value: '5.400 kg' },
        { label: 'Dış Manto', value: '24 Örgü UV Korumalı Polyester' },
      ],
    },
    {
      id: 'krz-ylk-04',
      slug: 'ripstop-profesyonel-yelken-tamir-bandi',
      code: 'KRZ · YLK-304',
      name: 'Ripstop Profesyonel Yelken Tamir Bandı & Dikiş Kiti',
      category: 'Yelken Ekipmanları',
      price: 1850,
      stockCount: 30,
      stockLabel: 'Stokta · 30 Adet',
      image: 'img/yacht-gulet.jpg',
      shortDesc: 'Dacron ve balon yelken yırtıklarına denizde anında müdahale için kendinden yapışkanlı kit.',
      description:
        'Seyir sırasında oluşabilecek küçük yırtıkların büyümesini anında durduran yüksek tutunma güçlü kendinden yapışkanlı Dacron & Ripstop tamir bandı, mumlu iplik ve yelken iğnesi seti.',
      features: [
        'Tuzlu su ve rüzgâr gerilimine dayanıklı akrilik marin yapıştırıcı tabaka',
        'Hem Dacron ana yelken hem de Ripstop spinnaker kumaşları için çift rulo',
        'El dikişi takviyesi için mumlu polyester iplik, yelken yüksüğü ve 3 iğne',
        'Harita masası çekmecesine sığan kompakt koruyucu tüp ambalaj',
      ],
      specs: [
        { label: 'Bant Ölçüsü', value: '50 mm × 4.5 Metre (2 Rulo)' },
        { label: 'Malzeme', value: 'Dacron & Ripstop Naylon' },
        { label: 'Renk', value: 'Kırık Beyaz (Klasik Yelken Tonu)' },
        { label: 'Ek İçerik', value: 'Mumlu İplik, 3 Yelken İğnesi, Dikiş Yüksüğü' },
      ],
    },

    // =========================================================================
    // 4. BAKIM VE TEMİZLİK (5 Ürün)
    // =========================================================================
    {
      id: 'krz-bkm-01',
      slug: 'bakir-bazli-zehirli-boya-2-5l',
      code: 'KRZ · BKM-401',
      name: 'Kendinden Parlatmalı Marin Zehirli Boya (2.5L)',
      category: 'Bakım ve Temizlik',
      price: 7900,
      stockCount: 16,
      stockLabel: 'Stokta · 16 Kutu',
      image: 'img/service-maintenance.jpg',
      shortDesc: 'Doğu Akdeniz sıcak sularına özel kekamoz ve yosun önleyici lacivert antifouling boya.',
      description:
        'Marmaris ve Ege’nin yüksek su sıcaklığına sahip koylarında kekamoz, midye ve yosun oluşumunu sezon boyu önleyen, seyir halinde gövde sürtünmesini azaltan kendini yenileyen (self-polishing) zehirli boya.',
      features: [
        'Akdeniz ve Ege’nin yoğun biyolojik kirlilik koşullarına özel güçlü formül',
        'Fiberglas, ahşap ve çelik tekneler için pürüzsüz hidrodinamik kaplama',
        'Rulo ve havasız sprey uygulama ile yüksek kapatıcılık (10 m²/L)',
        'Sezon sonunda ağır kazıma gerektirmeyen kontrollü aşınma teknolojisi',
      ],
      specs: [
        { label: 'Hacim', value: '2.5 Litre' },
        { label: 'Renk', value: 'Derin Ege Laciverti' },
        { label: 'Kaplama Alanı', value: 'Yaklaşık 25 m² (Tek Kat)' },
        { label: 'Koruma Süresi', value: '12 – 18 Ay Etkin Koruma' },
      ],
    },
    {
      id: 'krz-bkm-02',
      slug: 'birmanya-tiki-dogal-tik-yagi',
      code: 'KRZ · BKM-402',
      name: 'Birmanya Tiki UV Korumalı Doğal Tik Yağı (2L)',
      category: 'Bakım ve Temizlik',
      price: 4250,
      stockCount: 19,
      stockLabel: 'Stokta · 19 Adet',
      image: 'img/brand-heritage.jpg',
      shortDesc: 'Sika derz dostu, kayganlık yapmayan ve ahşabın doğal altın tonunu koruyan marin tik yağı.',
      description:
        'Güneşin kurutucu etkisine karşı tik güverte ve küpeşte ahşaplarını derinlemesine besleyen, yüksek UV filtreli, küf önleyici ve ıslak zeminde kayma yapmayan nefes alan doğal tik yağı.',
      features: [
        'Poliüretan ve MS polimer güverte derzlerine zarar vermeyen nötr formül',
        'Ahşabın doğal sıcak bal tonunu canlandırır, kararma ve grileşmeyi geciktirir',
        'Yüzeyde yapay vernik tabakası oluşturmaz; soyulma veya kabarma yapmaz',
        'Fırça veya tüy bırakmayan pamuklu bez ile zahmetsiz uygulama',
      ],
      specs: [
        { label: 'Hacim', value: '2 Litre' },
        { label: 'Kapsama Alanı', value: '18 – 24 m²' },
        { label: 'Kuruma Süresi', value: '4 – 6 Saat (Dokunma Kuruluğu)' },
        { label: 'UV Koruma', value: 'Yüksek Akdeniz UV-A / UV-B Filtreli' },
      ],
    },
    {
      id: 'krz-bkm-03',
      slug: 'tuz-cozucu-biyobozunur-tekne-sampuani',
      code: 'KRZ · BKM-403',
      name: 'Tuz Çözücü Biyobozunur Tekne Şampuanı (2L)',
      category: 'Bakım ve Temizlik',
      price: 1650,
      stockCount: 34,
      stockLabel: 'Stokta · 34 Adet',
      image: 'img/brand-heritage.jpg',
      shortDesc: 'Cilayı sökmeden tuz kristallerini çözen, deniz yaşamına zararsız konsantre yıkama şampuanı.',
      description:
        'Seyir sonrası gövde, cam, tik ve paslanmaz yüzeylerde biriken tuz kalıntılarını jelkot cilasına zarar vermeden nazikçe temizleyen pH nötr, %100 biyobozunur konsantre marin şampuan.',
      features: [
        'pH nötr yapısı sayesinde mevcut seramik kaplama ve wax katmanını korur',
        '1 kapak konsantre ürün 10 litre tatlı su ile yoğun temizleme gücü sağlar',
        'Deniz ekosistemine zarar vermeyen fosfatsız biyobozunur içerik',
        'Durulama sonrası koyu renkli gövdelerde dahi su lekesi bırakmaz',
      ],
      specs: [
        { label: 'Hacim', value: '2 Litre (Konsantre Formül)' },
        { label: 'pH Değeri', value: '7.0 (Tam Nötr)' },
        { label: 'Uygun Yüzeyler', value: 'Jelkot, Boya, Tik, Krom, Cam' },
        { label: 'Çevre Standardı', value: 'OECD 301B Biyobozunur' },
      ],
    },
    {
      id: 'krz-bkm-04',
      slug: 'seramik-uv-korumali-tekne-cilasi',
      code: 'KRZ · BKM-404',
      name: 'SiO₂ UV Korumalı Seramik Tekne Cilası (1L)',
      category: 'Bakım ve Temizlik',
      price: 5350,
      stockCount: 12,
      stockLabel: 'Stokta · 12 Adet',
      image: 'img/yacht-sovereign.jpg',
      shortDesc: 'Yüksek hidrofobik su iticilik ve 12 aya kadar güneş oksidasyon kalkanı sunan jelkot cilası.',
      description:
        'Jelkot ve poliüretan yat boyalarında ayna derinliğinde parlaklık sağlayan, su ve tuzun yüzeyden akıp gitmesini sağlayan SiO₂ seramik polimer destekli profesyonel marin koruma cilası.',
      features: [
        'Akdeniz güneşinin yol açtığı tebeşirlenme ve sararmaya karşı güçlü UV kalkanı',
        'Su itici hidrofobik katman sayesinde tekne yıkama süresini yarıya indirir',
        'Hem el ile hem de orbital polisaj makinesi ile kolay uygulanabilir',
        'Mikro kılcal çizikleri doldurarak derin ıslak parlaklık kazandırır',
      ],
      specs: [
        { label: 'Hacim', value: '1 Litre' },
        { label: 'Koruma Ömrü', value: '9 – 12 Ay' },
        { label: 'Teknoloji', value: 'SiO₂ Hibrit Seramik Polimer' },
        { label: 'Uygulama Alanı', value: 'Yaklaşık 35 – 45 m² Gövde' },
      ],
    },
    {
      id: 'krz-bkm-05',
      slug: 'paslanmaz-celik-krom-parlatici',
      code: 'KRZ · BKM-405',
      name: '316L Paslanmaz Çelik & Krom Parlatıcı (500ml)',
      category: 'Bakım ve Temizlik',
      price: 1950,
      stockCount: 25,
      stockLabel: 'Stokta · 25 Adet',
      image: 'img/service-maintenance.jpg',
      shortDesc: 'Vardavela, koç boynuzu ve krom donanımlardaki yüzey pasını gideren koruyucu krem.',
      description:
        'Tuzlu deniz havasının paslanmaz çelik vardavela, merdiven, koç boynuzu ve baba yüzeylerinde oluşturduğu pas lekelerini ve matlaşmayı çizmeden temizleyip ince koruyucu film bırakan marin parlatıcı.',
      features: [
        'Yüzeysel pas noktalarını ve kireç izlerini metali çizmeden anında çözer',
        'Uygulama sonrasında tuz nemine karşı su itici koruyucu bariyer oluşturur',
        'Paslanmaz çelik, krom, pirinç ve alüminyum deniz donanımlarında güvenli',
        'Damlama yapmayan krem kıvamı ile tik güverteye bulaşmadan temiz çalışma',
      ],
      specs: [
        { label: 'Hacim', value: '500 ml' },
        { label: 'Form', value: 'Mikro Aşındırıcılı Koruyucu Krem' },
        { label: 'Uyumlu Metaller', value: '316L Paslanmaz, Krom, Pirinç' },
        { label: 'Etki', value: 'Temizleme + Ayna Parlatma + Koruma' },
      ],
    },

    // =========================================================================
    // 5. ELEKTRONİK VE NAVİGASYON (5 Ürün)
    // =========================================================================
    {
      id: 'krz-elk-01',
      slug: 'su-gecirmez-yuzer-el-telsizi-vhf',
      code: 'KRZ · ELK-501',
      name: 'Su Geçirmez Yüzer Deniz El Telsizi VHF (6W)',
      category: 'Elektronik ve Navigasyon',
      price: 16200,
      stockCount: 9,
      stockLabel: 'Stokta · 9 Adet',
      image: 'img/service-consultancy.jpg',
      shortDesc: 'IPX8 su geçirmez, yüzer gövdeli, dahili GPS ve DSC acil çağrı özellikli 6W VHF el telsizi.',
      description:
        'Marina giriş-çıkışları, tender bot haberleşmesi ve açık deniz acil durumları için tasarlanmış; suya düştüğünde yüzeyde kalan ve otomatik flaşör yakan dahili GPS/DSC destekli profesyonel VHF telsiz.',
      features: [
        '6 Watt yüksek çıkış gücü ve kristal netliğinde aktif gürültü engelleyici ses',
        'Dahili GPS alıcısı ve tek tuşla konum gönderen DSC acil durum çağrısı',
        'Denize düştüğünde batmayan yüzer tasarım ve otomatik kırmızı flaş ışığı',
        '14 saate kadar kesintisiz çalışma sunan yüksek kapasiteli Li-Ion batarya',
      ],
      specs: [
        { label: 'Çıkış Gücü', value: '6W / 3W / 1W Seçilebilir' },
        { label: 'Su Koruması', value: 'IPX8 (1.5 m Derinlik · 30 Dk) & Yüzer' },
        { label: 'Navigasyon', value: 'Dahili GPS + DSC Sınıf D' },
        { label: 'Batarya', value: '2.200 mAh Li-Ion + 12V/220V Şarj Yuvası' },
      ],
    },
    {
      id: 'krz-elk-02',
      slug: 'offshore-manyetik-guverte-pusulasi',
      code: 'KRZ · ELK-502',
      name: 'Offshore Manyetik Güverte Pusulası',
      category: 'Elektronik ve Navigasyon',
      price: 18400,
      stockCount: 7,
      stockLabel: 'Stokta · 7 Adet',
      image: 'img/product-compass.jpg',
      featuredOnHome: true,
      shortDesc: 'Anodize deniz alüminyumu gövde, şampanya pirinç bilezik ve 12V/24V gece aydınlatması.',
      description:
        'Açık deniz seyirleri için yüksek sönümlemeli sıvı kapsül, UV dayanımlı safir kubbe ve 45° eğime kadar titreşim emici gimbal dengeleme mekanizması ile üretilmiş profesyonel kerteriz pusulası.',
      features: [
        '45° eğime kadar kusursuz çalışan dahili gimbal dengeleme mekanizması',
        'Tuzlu su ve yoğun UV ışınımına dayanıklı çizilmez kristal kubbe',
        'Gece seyirleri için göz yormayan kısılabilir kehribar LED aydınlatma',
        'Köprüüstü ve açık dümen mahalli montajına uygun IP68 sızdırmaz gövde',
      ],
      specs: [
        { label: 'Gövde', value: 'Anodize Deniz Alüminyumu & Pirinç' },
        { label: 'Kadran Çapı', value: '115 mm (5° Hassasiyetli)' },
        { label: 'Su Koruması', value: 'IP68 Tam Sızdırmaz' },
        { label: 'Aydınlatma', value: '12V / 24V Amber LED' },
      ],
    },
    {
      id: 'krz-elk-03',
      slug: 'led-seyir-feneri-seti',
      code: 'KRZ · ELK-503',
      name: 'COLREG Onaylı Paslanmaz LED Seyir Feneri Seti',
      category: 'Elektronik ve Navigasyon',
      price: 8450,
      stockCount: 14,
      stockLabel: 'Stokta · 14 Set',
      image: 'img/service-consultancy.jpg',
      shortDesc: '2 deniz mili görünürlüklü, 316L paslanmaz gövdeli sancak-iskele ve pupa LED seyir feneri.',
      description:
        'Düşük akü tüketimi ve 50.000 saat LED ömrü sunan, uluslararası COLREG-72 denizde çatışmayı önleme tüzüğüne uygun, tamamen sızdırmaz paslanmaz çelik gövdeli seyir feneri seti.',
      features: [
        '2 deniz mili görüş mesafesi ile 20 metreye kadar teknelerde tam uyumluluk',
        'Geleneksel ampullere kıyasla %85 daha düşük enerji tüketimi (1.5W)',
        'Epoksi dolgulu IP67 sızdırmaz elektronik devre ve darbe dayanımlı lens',
        'Sancak (yeşil), İskele (kırmızı) ve Pupa (beyaz) 3’lü tam set',
      ],
      specs: [
        { label: 'Görünürlük', value: '2 Deniz Mili (COLREG-72 Onaylı)' },
        { label: 'Voltaj', value: '12V / 24V Çoklu Voltaj Uyumlu' },
        { label: 'Gövde', value: 'AISI 316L Ayna Polisajlı Paslanmaz' },
        { label: 'LED Ömrü', value: '50.000 Saat' },
      ],
    },
    {
      id: 'krz-elk-04',
      slug: 'esnek-monokristal-marin-gunes-paneli-150w',
      code: 'KRZ · ELK-504',
      name: 'Esnek Monokristal Marin Güneş Paneli (150W)',
      category: 'Elektronik ve Navigasyon',
      price: 14750,
      stockCount: 8,
      stockLabel: 'Stokta · 8 Adet',
      image: 'img/yacht-azurea.jpg',
      shortDesc: 'ETFE kaymaz yüzeyli, üzerinde yürünebilen yüksek verimli (%23.4) esnek tekne güneş paneli.',
      description:
        'Koy konaklamalarında jeneratör çalıştırmadan sessiz enerji bağımsızlığı sağlayan; bimini tentesi veya kavisli güverte üst yapısına kolayca uyarlanabilen ince ve hafif marin monokristal güneş paneli.',
      features: [
        'Yüksek verimli arka kontaklı (Back-Contact) monokristal hücre teknolojisi',
        'Tuzlu suya, doluya ve ayak basmasına dayanıklı dokulu ETFE ön yüzey',
        '30° kavis alabilen esnek yapı ve yalnızca 2.4 kg ultra hafif gövde',
        'Su geçirmez IP68 bağlantı kutusu ve MC4 marin konnektörleri hazır',
      ],
      specs: [
        { label: 'Nominal Güç', value: '150W (12V / 24V MPPT Uyumlu)' },
        { label: 'Hücre Verimliliği', value: '%23.4 Monokristal' },
        { label: 'Ölçüler', value: '1320 × 540 × 3 mm' },
        { label: 'Ağırlık', value: '2.4 kg' },
      ],
    },
    {
      id: 'krz-elk-05',
      slug: 'otomatik-yuksek-debili-sintine-pompasi',
      code: 'KRZ · ELK-505',
      name: 'Otomatik Şamandıralı Yüksek Debili Sintine Pompası',
      category: 'Elektronik ve Navigasyon',
      price: 6350,
      stockCount: 17,
      stockLabel: 'Stokta · 17 Adet',
      image: 'img/service-maintenance.jpg',
      shortDesc: '2000 GPH yüksek tahliye kapasiteli, dahili sensörlü ve paslanmaz milli sessiz sintine pompası.',
      description:
        'Sintinede su seviyesi yükseldiğinde otomatik devreye giren, kuru çalışmaya karşı termal korumalı, paslanmaz çelik şaftlı ve kolay temizlenebilir hızlı sökülür süzgeç tabanlı ağır hizmet pompası.',
      features: [
        'Saatte 7.570 litre (2000 GPH) yüksek acil durum tahliye kapasitesi',
        'Hareketli parça içermeyen dahili elektronik seviye sensörü ile takılma yapmaz',
        'Korozyona dayanıklı 316 paslanmaz çelik motor mili ve kıvılcım koruması',
        'Süzgeç temizliği için tek dokunuşla ayrılan kilitli taban tasarımı',
      ],
      specs: [
        { label: 'Kapasite', value: '2000 GPH (7.570 Litre / Saat)' },
        { label: 'Çalışma Voltajı', value: '12V DC (24V Seçeneği Mevcut)' },
        { label: 'Hortum Çıkışı', value: '29 mm (1-1/8 inç)' },
        { label: 'Koruma', value: 'ISO 8846 Kıvılcım Korumalı' },
      ],
    },

    // =========================================================================
    // 6. GÜVERTE VE YAŞAM (4 Ürün)
    // =========================================================================
    {
      id: 'krz-gvr-01',
      slug: 'kaymaz-tabanli-deri-tekne-ayakkabisi',
      code: 'KRZ · GVR-601',
      name: 'El Dikişi Kaymaz Tabanlı Deri Tekne Ayakkabısı',
      category: 'Güverte ve Yaşam',
      price: 7450,
      stockCount: 15,
      stockLabel: 'Stokta · 15 Çift',
      image: 'img/brand-heritage.jpg',
      shortDesc: 'Tik güvertede iz bırakmayan jilet kesimli kauçuk taban, tuzlu suya dayanıklı nubuk deri.',
      description:
        'Islak tik ve jelkot güvertelerde üstün tutuş sağlayan beyaz iz bırakmaz (non-marking) kauçuk tabanlı, el dikişi mokasen işçilikli ve tuzlu suya dayanıklı hakiki deri klasik yat ayakkabısı.',
      features: [
        'Islak zeminde suyu tahliye eden jilet kesimli (razor-cut) kaymaz taban',
        'Tik güvertelerde kesinlikle siyah iz bırakmayan açık krem kauçuk bileşim',
        '360° ham deri bağcık sistemi ve paslanmaz pirinç bağcık halkaları',
        'Yalınayak kullanımda dahi terleme yapmayan nefes alan deri iç astar',
      ],
      specs: [
        { label: 'Üst Malzeme', value: 'Su İtici Hakiki Marin Deri' },
        { label: 'Taban', value: 'Non-Marking Jilet Kesim Doğal Kauçuk' },
        { label: 'Numara Aralığı', value: '38 – 46 (Unisex Klasik Kalıp)' },
        { label: 'Renk', value: 'Ege Laciverti & Kum Beji Dikiş' },
      ],
    },
    {
      id: 'krz-gvr-02',
      slug: 'kevlar-takviyeli-yelken-eldiveni',
      code: 'KRZ · GVR-602',
      name: 'Kevlar Takviyeli Parmaksız Yelken Eldiveni',
      category: 'Güverte ve Yaşam',
      price: 2450,
      stockCount: 24,
      stockLabel: 'Stokta · 24 Çift',
      image: 'img/product-deck-kit.jpg',
      shortDesc: 'Avuç içi Kevlar dikişli, nefes alan hızlı kuruyan kumaşlı profesyonel halat eldiveni.',
      description:
        'İskota, mandar ve palamar halatlarıyla çalışırken elleri sürtünme yanıklarından koruyan, baş ve işaret parmağı açık tasarımıyla düğüm ve kilit kullanımında hassasiyet sağlayan yelken eldiveni.',
      features: [
        'Yüksek sürtünmeye dayanıklı Amara sentetik deri ve Kevlar takviyeli avuç içi',
        'Düğüm atma ve kilit açmada maksimum his için 3/4 parmaksız tasarım',
        'Islanınca sertleşmeyen, güneş altında hızla kuruyan esnek üst örgü',
        'Saat kullanımını engellemeyen düşük profilli cırtlı neopren bilek bandı',
      ],
      specs: [
        { label: 'Avuç İçi', value: 'Çift Kat Amara + Kevlar İplik Dikiş' },
        { label: 'Bedenler', value: 'S / M / L / XL' },
        { label: 'Model', value: 'Short Finger (Parmaksız)' },
        { label: 'Renk', value: 'Gece Laciverti & Antrasit' },
      ],
    },
    {
      id: 'krz-gvr-03',
      slug: 'ip67-su-gecirmez-deniz-cantasi-30l',
      code: 'KRZ · GVR-603',
      name: 'IP67 Tam Sızdırmaz 30L Su Geçirmez Deniz Çantası',
      category: 'Güverte ve Yaşam',
      price: 4650,
      stockCount: 20,
      stockLabel: 'Stokta · 20 Adet',
      image: 'img/product-lifejacket.jpg',
      shortDesc: 'Yüksek frekans kaynak dikişli, yüzer gövdeli ve çıkarılabilir omuz askılı teknik dry-bag.',
      description:
        'Tender bot transferlerinde, koy keşiflerinde ve yağışlı seyirlerde elektronik cihazlarınızı, seyir evraklarınızı ve kıyafetlerinizi tamamen kuru tutan 30 litrelik profesyonel su geçirmez çanta.',
      features: [
        '500D TPU lamine marin kumaş ve sıfır dikiş delikli yüksek frekans kaynak',
        'Üç katlamalı roll-top kapanış sistemi ile suya düşse dahi tam sızdırmazlık',
        'Çıkarılabilir ergonomik sırt askıları ve yan taşıma kulpu',
        'Karanlıkta kolay görünürlük sağlayan minimalist şampanya reflektif şerit',
      ],
      specs: [
        { label: 'Hacim', value: '30 Litre' },
        { label: 'Koruma Sınıfı', value: 'IP67 Tam Su Geçirmez & Yüzer' },
        { label: 'Malzeme', value: '500D Çift Yüzlü TPU Marin Kumaş' },
        { label: 'Renk', value: 'Mat Ege Laciverti' },
      ],
    },
    {
      id: 'krz-gvr-04',
      slug: 'sunbrella-uv-dayanimli-guverte-minderi',
      code: 'KRZ · GVR-604',
      name: 'UV Dayanımlı Sunbrella Lüks Güverte Minderi',
      category: 'Güverte ve Yaşam',
      price: 8900,
      stockCount: 11,
      stockLabel: 'Stokta · 11 Adet',
      image: 'img/yacht-azurea.jpg',
      shortDesc: 'Hızlı kuruyan kapalı hücre marin süngerli, leke tutmaz kum beji Sunbrella güverte minderi.',
      description:
        'Güneşlenme güvertesi ve kokpit oturma grupları için solmaya, küfe ve tuzlu suya karşı garantili orijinal Sunbrella akrilik kumaş ve hızlı su tahliyeli (Quick-Dry) marin süngerle üretilmiştir.',
      features: [
        '5 yıl solmazlık garantili nefes alan kum beji Sunbrella marin kumaşı',
        'Yağmur ve deniz suyu sonrası dakikalar içinde kuruyan açık hücreli Quick-Dry sünger',
        'Rüzgârda kaymayı önleyen alt yüzey dokusu ve gizli paslanmaz bağlama kulakları',
        'Fermuarlı çıkarılabilir ve kolayca yıkanabilir dış kılıf',
      ],
      specs: [
        { label: 'Ölçüler', value: '190 × 65 × 7 cm (Güneşlenme Formu)' },
        { label: 'Kumaş', value: 'Orijinal Sunbrella %100 Solution-Dyed Akrilik' },
        { label: 'İç Dolgu', value: 'Quick-Dry Marin Sünger' },
        { label: 'Renk', value: 'Akdeniz Kum Beji & Lacivert Biye' },
      ],
    },
  ];

  var YACHTS = [
    {
      id: 'my-sovereign',
      name: 'M/Y Kerteriz Sovereign',
      category: 'Lüks Motor Yat',
      tagline: 'Çağdaş İtalyan gövde mimarisi, panoramik ana salon ve kusursuz seyir konforu.',
      image: 'img/yacht-sovereign.jpg',
      guests: 10,
      cabins: 5,
      lengthMeters: 34,
      crewCount: 6,
      dailyPriceFormatted: '€7.800 / gün',
      homePort: 'Marmaris Yat Marina',
      highlights: [
        'Tam boy master süit ve tik kaplı panoramik güneşlenme güvertesi',
        'Sıfır hız stabilizatör sistemi ile demirde mutlak sarsıntısız konfor',
        'Özel şef, kaptan ve 6 kişilik deneyimli denizci mürettebat',
        'Seabob, tender bot ve su sporları donanımı dahil',
      ],
    },
    {
      id: 'sy-aegean-whisper',
      name: 'S/Y Aegean Whisper',
      category: 'Özel Yapım Lüks Gulet',
      tagline: 'El işçiliği maun ve tik güverte geleneğini modern Akdeniz zarafetiyle buluşturan klasik seri.',
      image: 'img/yacht-gulet.jpg',
      guests: 12,
      cabins: 6,
      lengthMeters: 29,
      crewCount: 5,
      dailyPriceFormatted: '€4.600 / gün',
      homePort: 'Marmaris · Bozburun',
      highlights: [
        'Geniş kıç güvertede 12 kişilik açık hava şef sofrası',
        'Yelken seyri deneyimi ve sessiz koy demirlemeleri için ideal',
        'Her biri özel banyolu ve klimalı 6 ferah misafir kamarası',
        'Bozburun, Selimiye ve Hisarönü Körfezi özel rota planlaması',
      ],
    },
    {
      id: 'my-azurea-68',
      name: 'M/Y Azurea 68',
      category: 'Sport Flybridge Yat',
      tagline: 'Bakir koylara çevik erişim, ferah flybridge yaşam alanı ve rafine yaz estetiği.',
      image: 'img/yacht-azurea.jpg',
      guests: 8,
      cabins: 4,
      lengthMeters: 21,
      crewCount: 3,
      dailyPriceFormatted: '€3.450 / gün',
      homePort: 'Marmaris Marina',
      highlights: [
        'Hidrolik yüzme platformu ve deniz seviyesinde beach-club deneyimi',
        'Sığ turkuaz koylara yakın demirlemeye uygun çevik su kesimi',
        'Günübirlik VIP seyir veya haftalık mavi yolculuk seçenekleri',
        'Kaptan, aşçı ve güverte görevlisinden oluşan 3 kişilik ekip',
      ],
    },
  ];

  var SERVICES = [
    {
      id: 'yat-kiralama',
      number: '01',
      title: 'Yat Kiralama',
      subtitle: 'Kişiye Özel Rotalar & Mürettebatlı Ayrıcalık',
      description:
        'Marmaris, Göcek, Bozburun ve Ege adaları hattında, beklentilerinize göre seçilmiş motor yat, lüks gulet ve yelkenli filomuzla kişiye özel mavi yolculuklar tasarlıyoruz. Kumanya planlamasından gizli koy demirlemelerine kadar her ayrıntı özel concierge ekibimizce yönetilir.',
      image: 'img/yacht-sovereign.jpg',
      deliverables: [
        'Mürettebatlı haftalık ve özel dönem lüks yat kiralama',
        'Kişiye özel gastronomi, şef ve kumanya organizasyonu',
        'Marmaris, Hisarönü, Datça ve Göcek özel rota mühendisliği',
        'VIP havalimanı–marina transfer ve 7/24 seyir asistanlığı',
      ],
      ctaLabel: 'Kiralama Danışmanlığı Alın',
    },
    {
      id: 'yat-bakim-onarim',
      number: '02',
      title: 'Yat Bakım ve Onarım',
      subtitle: 'Uluslararası Tersane Standartlarında Teknik Mükemmeliyet',
      description:
        'Yatınızın deniz kondisyonunu ve yatırım değerini korumak için periyodik makine bakımı, tik güverte yenileme, gövde ozmoz/zehirli boya uygulamaları, elektrik-elektronik sistem entegrasyonu ve kapsamlı refit projelerini Marmaris teknik ekibimizle yürütüyoruz.',
      image: 'img/service-maintenance.jpg',
      deliverables: [
        'Periyodik ana makine, jeneratör ve şaft-pervane bakımları',
        'Birmanya tiki güverte döşeme, arma ve paslanmaz krom işçiliği',
        'Sezon öncesi kara bakımı, antifouling ve polisaj uygulamaları',
        'Şeffaf teknik raporlama ve kışlama / refit proje yönetimi',
      ],
      ctaLabel: 'Teknik Servis Planlayın',
    },
    {
      id: 'denizcilik-danismanligi',
      number: '03',
      title: 'Denizcilik Danışmanlığı',
      subtitle: 'Ekspertiz, Bayrak Tescili & Filo Yönetimi',
      description:
        'Yat satın alma öncesi bağımsız teknik sörvey ve değerleme, bayrak tescili, sigorta ve liman işlemleri, mürettebat seçimi ile ticari charter yönetiminde uluslararası denizcilik mevzuatına hâkim uzman kadromuzla stratejik danışmanlık sunuyoruz.',
      image: 'img/service-consultancy.jpg',
      deliverables: [
        'Satın alma öncesi teknik sörvey (pre-purchase survey) ve deniz testi',
        'Yerli ve yabancı bayrak tescil, transitlog ve mevzuat yönetimi',
        'Yat alım-satım aracılığı ve yatırım fizibilite analizi',
        'Yıllık bütçe, marina bağlama ve profesyonel mürettebat yönetimi',
      ],
      ctaLabel: 'Danışmanlarımızla Görüşün',
    },
  ];

  Kerteriz.DATA = {
    categories: CATEGORIES,
    products: PRODUCTS,
    yachts: YACHTS,
    services: SERVICES,
  };

  Kerteriz.getProductBySlug = function (slug) {
    return PRODUCTS.find(function (p) {
      return p.slug === slug;
    });
  };

  Kerteriz.getProductById = function (id) {
    return PRODUCTS.find(function (p) {
      return p.id === id;
    });
  };

  Kerteriz.getRelatedProducts = function (product, limit) {
    var max = limit || 3;
    var same = PRODUCTS.filter(function (p) {
      return p.id !== product.id && p.category === product.category;
    });
    var others = PRODUCTS.filter(function (p) {
      return p.id !== product.id && p.category !== product.category;
    });
    return same.concat(others).slice(0, max);
  };
})(window);
