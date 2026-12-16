import { NavItem } from '../types/yachting';

export const BRAND_INFO = {
  name: 'KERTERİZ YACHTING',
  shortName: 'KERTERİZ',
  subtitle: 'MARMARİS · AKDENİZ',
  coordinates: "36°51'12\"K · 28°16'24\"D",
  bearing: 'BRG 214° SW — MARMARİS KÖRFEZİ',
  address: 'Tepe Mah. Barbaros Cad. Yat Marina Bulvarı No: 42, 48700 Marmaris / Muğla',
  marinaLocation: 'Netsel & Marmaris Yat Marina Bölgesi',
  phoneDisplay: '+90 (252) 412 84 90',
  phoneHref: 'tel:+902524128490',
  conciergeDisplay: '+90 (532) 648 19 24',
  conciergeHref: 'tel:+905326481924',
  email: 'concierge@kerterizyachting.com',
  emailHref: 'mailto:concierge@kerterizyachting.com',
  vhfChannel: 'VHF Kanal 72 · Kerteriz Ops',
  workingHours: 'Her Gün · 08:30 – 21:00 (Sezon Boyu 7/24 Teknik Destek)',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Ana Sayfa', href: '#ana-sayfa' },
  { id: 'charter', label: 'Yat Kiralama', href: '#yat-kiralama' },
  { id: 'services', label: 'Hizmetlerimiz', href: '#hizmetlerimiz' },
  { id: 'market', label: 'Market', href: '#market' },
  { id: 'about', label: 'Hakkımızda', href: '#hakkimizda' },
  { id: 'contact', label: 'İletişim', href: '#iletisim' },
];

export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', href: '#iletisim', handle: '@kerterizyachting' },
  { id: 'linkedin', label: 'LinkedIn', href: '#iletisim', handle: 'Kerteriz Yachting' },
  { id: 'youtube', label: 'YouTube', href: '#iletisim', handle: 'Kerteriz Voyages' },
];
