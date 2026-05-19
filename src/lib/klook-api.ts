import type { Product, CommissionTier } from '@/types';
import { calcEstimatedEarn } from './utils';

const API_KEY      = process.env.KLOOK_API_KEY ?? '';
const PUBLISHER_ID = process.env.KLOOK_PUBLISHER_ID ?? '';
const API_BASE     = 'https://affiliate.klook.com/api/v1';

export const KLOOK_CATEGORIES = [
  { value: 'all',          label: '全部行程' },
  { value: 'attraction',   label: '景點門票' },
  { value: 'tours',        label: '一日遊/行程' },
  { value: 'transport',    label: '交通接駁' },
  { value: 'food',         label: '美食體驗' },
  { value: 'outdoor',      label: '戶外冒險' },
] as const;

export type KlookCategory = typeof KLOOK_CATEGORIES[number]['value'];

// Klook API response shape
interface KlookActivity {
  activity_id:      number;
  title:            string;
  url:              string;
  cover_image_url:  string;
  original_price:   number;
  price:            number;
  currency:         string;
  commission_rate:  number;  // percentage
  review_amount:    number;
  review_score:     number;
  country:          string;
  city:             string;
  category:         string;
  sales_volume:     number;
}

interface KlookApiResp {
  result: {
    code:    number;
    msg:     string;
    data: {
      activities: KlookActivity[];
      total:      number;
    };
  };
}

export async function fetchKlookActivities(
  category: KlookCategory,
  sortBy: 'sales' | 'commission' = 'sales',
  limit = 20
): Promise<KlookActivity[]> {
  const params = new URLSearchParams({
    api_key:      API_KEY,
    publisher_id: PUBLISHER_ID,
    country_code: 'TW',
    language:     'zh-TW',
    currency:     'TWD',
    sort:         sortBy === 'commission' ? 'commission_rate' : 'sales_volume',
    limit:        String(limit),
    page:         '1',
    ...(category !== 'all' ? { category } : {}),
  });

  const resp = await fetch(`${API_BASE}/activities?${params}`, {
    next: { revalidate: 21600 },
  });

  if (!resp.ok) throw new Error(`Klook API ${resp.status}`);
  const json: KlookApiResp = await resp.json();
  if (json.result.code !== 0) throw new Error(json.result.msg);
  return json.result.data.activities;
}

function commissionTier(rate: number): CommissionTier {
  if (rate >= 7) return 'ams_boosted';
  if (rate >= 5) return 'limited_promo';
  return 'standard';
}

export function normalizeKlookActivity(raw: KlookActivity, index: number): Product {
  const commissionRate = raw.commission_rate ?? 5;
  return {
    id:             `klook-${raw.activity_id}`,
    platform:       'klook',
    externalId:     String(raw.activity_id),
    name:           raw.title,
    imageUrl:       raw.cover_image_url,
    originalUrl:    raw.url,
    affiliateUrl:   `${raw.url}?aff_id=${PUBLISHER_ID}&aff_sub=affiliradar`,
    currentPrice:   raw.price,
    currency:       'TWD',
    shopName:       raw.city ? `${raw.country} · ${raw.city}` : raw.country,
    categoryPath:   ['旅遊票券', raw.category ?? '景點'],
    commissionRate,
    commissionTier: commissionTier(commissionRate),
    cookieDays:     30,
    estimatedEarn:  calcEstimatedEarn(raw.price, commissionRate),
    rankPosition:   index + 1,
    cumulativeSold: raw.sales_volume,
    score:          raw.sales_volume,
    lastSyncedAt:   new Date().toISOString(),
  };
}
