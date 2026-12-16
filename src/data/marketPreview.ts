import { MARKET_CATALOG } from './marketCatalog';
import { MarketProduct } from '../types/yachting';

export const MARKET_PREVIEW_PRODUCTS: MarketProduct[] = MARKET_CATALOG.filter(
  (product) => product.featuredOnHome
);
