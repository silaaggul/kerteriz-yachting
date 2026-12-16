export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Yacht {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  image: string;
  guests: number;
  cabins: number;
  lengthMeters: number;
  crewCount: number;
  dailyPriceFormatted: string;
  homePort: string;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  deliverables: string[];
  ctaLabel: string;
}

export interface MarketProduct {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: 'Denizcilik Ekipmanı' | 'Yat Aksesuarı' | 'Güvenlik Ekipmanı';
  shortSpec: string;
  description: string;
  priceFormatted: string;
  image: string;
  availabilityLabel: string;
}

export interface WhyPillar {
  id: string;
  index: string;
  bearing: string;
  title: string;
  description: string;
}

export interface MarmarisAnchorage {
  id: string;
  name: string;
  coordinates: string;
  distanceNm: string;
  atmosphere: string;
}

export type ModalTopic =
  | { type: 'yacht'; yacht: Yacht }
  | { type: 'service'; service: ServiceItem }
  | { type: 'market'; product?: MarketProduct };
