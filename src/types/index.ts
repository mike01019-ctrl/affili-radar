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

// GraphQL response fields from Shopee Affiliate Open API (camelCase)
export interface ShopeeApiProduct {
  itemId: number;
  shopId: number;
  productName: string;
  priceMin: number;   // unit: NTD * 100000
  priceMax: number;
  commissionRate: string; // e.g. "6.50"
  sales: string;      // cumulative sold count
  imageUrl: string;
  shopName: string;
  catId: number;
  productLink: string;
  offerLink: string;  // affiliate link with site tracking code
  periodStartTime: number;
  periodEndTime: number;
  ratingStar: number;
}
