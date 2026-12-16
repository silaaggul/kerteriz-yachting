import { MarmarisAnchorage, WhyPillar } from '../types/yachting';

export const WHY_KERTERIZ_PILLARS: WhyPillar[] = [
  {
    id: 'local-mastery',
    index: 'I',
    bearing: '36°51′N',
    title: 'Marmaris Merkezli Yerel Uzmanlık',
    description:
      'Hisarönü’nden Göcek’e kadar her koyun rüzgâr rejimi, demir tutma yapısı ve sakin saatlerini avucunun içi gibi bilen yerel kaptan ve teknik kadro.',
  },
  {
    id: 'technical-precision',
    index: 'II',
    bearing: '090°E',
    title: 'Uluslararası Standartta Profesyonel Hizmet',
    description:
      'Sörvey kontrollerinden seyir güvenliğine, servis protokollerinden teknik bakıma kadar her aşamada kayıtlı, ölçülebilir ve denetlenebilir kalite.',
  },
  {
    id: 'unwavering-trust',
    index: 'III',
    bearing: '180°S',
    title: 'Mutlak Güvenilirlik ve Şeffaflık',
    description:
      'Gizli maliyet barındırmayan sözleşmeler, açık teknik raporlama ve yat sahiplerine sezon boyu kesintisiz bilgi akışı sağlayan güven odaklı yaklaşım.',
  },
  {
    id: 'bespoke-concierge',
    index: 'IV',
    bearing: '270°W',
    title: 'Kişiye Özel Denizcilik Çözümleri',
    description:
      'Hazır paketler yerine misafir profilinize, seyir temponuza ve teknenizin mühendislik ihtiyaçlarına göre terzi işi kurgulanan butik hizmet.',
  },
];

export const MARMARIS_ANCHORAGES: MarmarisAnchorage[] = [
  {
    id: 'bozburun',
    name: 'Bozburun & Dirsekbükü',
    coordinates: "36°41'N · 28°04'E",
    distanceNm: '22 Deniz Mili',
    atmosphere: 'Sabah dinginliğinde cam berraklığında turkuaz sular ve geleneksel ahşap gulet mirası.',
  },
  {
    id: 'selimiye',
    name: 'Selimiye & Kameriye Adası',
    coordinates: "36°42'N · 28°05'E",
    distanceNm: '26 Deniz Mili',
    atmosphere: 'Çam ve zeytin ağaçlarıyla çevrili korunaklı koylar, gün batımında seçkin sahil gastronomisi.',
  },
  {
    id: 'kumlubuk',
    name: 'Kumlubük & Çiftlik Koyu',
    coordinates: "36°45'N · 28°16'E",
    distanceNm: '9 Deniz Mili',
    atmosphere: 'Marmaris çıkışında zümrüt yeşili yamaçların derin safir mavisiyle buluştuğu ilk durak.',
  },
  {
    id: 'gocek-ekincik',
    name: 'Ekincik & Göcek Adaları Hattı',
    coordinates: "36°49'N · 28°33'E",
    distanceNm: '34 Deniz Mili',
    atmosphere: 'Akdeniz’in dünyaca ünlü mavi yolculuk koridorunda rüzgâra kapalı özel demirleme noktaları.',
  },
];
