export type RadarMode = 'creator' | 'consumer';

export type Platform = 'shopee' | 'momo' | 'pchome' | 'klook' | 'kkday' | 'agoda';
export type Category = 'ecommerce' | 'travel' | 'saas';
export type CommissionTier = 'standard' | 'ams_boosted' | 'limited_promo' | 'featured';

export interface Product {
  id: string;
  platform: Platform;
  externalId: string;
  name: string;
  imageUrl: string;
  originalUrl: string;
  affiliateUrl: string;
  currentPrice: number;
  currency: 'TWD' | 'USD';
  shopName?: string;
  categoryPath: string[];
  // Creator mode fields
  commissionRate: number;
  commissionTier: CommissionTier;
  cookieDays: number;
  estimatedEarn: number;
  // Consumer mode fields
  lowestPrice30d?: number;
  couponInfo?: string;
  // Ranking fields
  rankPosition: number;
  cumulativeSold?: number;
  dailyDelta?: number;
  score: number;
  lastSyncedAt: string;
}

export interface RankingResponse {
  platform: Platform;
  category: string;
  rankType: 'sales_growth' | 'commission_rate' | 'roi';
  rankedDate: string;
  products: Product[];
  totalCount: number;
  updatedAt: string;
}

export interface ShopeeApiProduct {
  itemid: number;
  shopid: number;
  name: string;
  price: number;
  price_max: number;
  commission_rate: string;
  sales: string;
  image: string;
  shop_name: string;
  category_id: number;
  product_link: string;
  affiliate_link: string;
  offer_link: string;
  period: number;
}
