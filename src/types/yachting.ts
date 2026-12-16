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

export type MarketCategory =
  | 'Güverte ekipmanları'
  | 'Navigasyon ürünleri'
  | 'Güvenlik ekipmanları'
  | 'Tekne bakım ürünleri'
  | 'Aksesuarlar';

export type MarketSortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface MarketProduct {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: MarketCategory;
  shortSpec: string;
  description: string;
  price: number;
  priceFormatted: string;
  image: string;
  availabilityLabel: string;
  featuredOnHome?: boolean;
  featuredOrder: number;
  features: string[];
  specs: ProductSpec[];
  shippingNote: string;
}

export interface CartItem {
  product: MarketProduct;
  quantity: number;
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
