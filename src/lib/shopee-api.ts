import crypto from 'crypto';
import type { ShopeeApiProduct, Product, CommissionTier } from '@/types';
import { calcEstimatedEarn } from './utils';

const APP_ID = process.env.SHOPEE_APP_ID ?? '';
const SECRET  = process.env.SHOPEE_SECRET  ?? '';
const API_BASE = 'https://open-api.affiliate.shopee.tw/graphql';

// 蝦皮台灣分類 ID 對照
export const SHOPEE_CAT_ID: Record<string, number[]> = {
  all:         [0],
  beauty:      [18],          // 個人護理及美容
  electronics: [11, 12],      // 手機與3C、電腦與周邊
  fashion:     [3, 4],        // 女性服裝、男性服裝
  home:        [6],           // 家居
  food:        [14],          // 食品與飲料
};

// 分類 ID → 中文路徑
const CAT_NAME: Record<number, string[]> = {
  18: ['美妝保養'],
  11: ['3C電子', '手機'],
  12: ['3C電子', '電腦'],
  3:  ['流行服飾', '女裝'],
  4:  ['流行服飾', '男裝'],
  6:  ['居家生活'],
  14: ['食品飲料'],
};

function buildSignature(payload: string, timestamp: number): string {
  const raw = `${APP_ID}${timestamp}${payload}`;
  return crypto.createHmac('sha256', SECRET).update(raw).digest('hex');
}

async function shopeeGraphQL<T>(
  query: string,
  variables: Record<string, unknown>
): Promise<T> {
  const timestamp = Math.floor(Date.now() / 1000);
  const body      = JSON.stringify({ query, variables });
  const signature = buildSignature(body, timestamp);

  const resp = await fetch(API_BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `SHA256 Credential=${APP_ID},Timestamp=${timestamp},Signature=${signature}`,
    },
    body,
    next: { revalidate: 21600 }, // 6h ISR cache
  });

  if (!resp.ok) throw new Error(`Shopee API ${resp.status}`);
  const json = await resp.json();
  if (json.errors?.length) throw new Error(json.errors[0].message);
  return json.data as T;
}

const PRODUCT_OFFER_QUERY = `
  query GetProductOfferV2($input: GetProductOfferV2Input!) {
    getProductOfferV2(input: $input) {
      nodes {
        itemId
        shopId
        productName
        priceMin
        priceMax
        commissionRate
        sales
        imageUrl
        shopName
        catId
        productLink
        offerLink
        periodStartTime
        periodEndTime
        ratingStar
      }
      pageInfo { hasNextPage endCursor }
    }
  }
`;

export async function fetchShopeeProducts(
  catIds: number[],
  sortType: 1 | 2 | 4 = 2, // 1=popular 2=sales 4=commissionRate
  limit = 20
): Promise<ShopeeApiProduct[]> {
  // 若多個子分類，分別抓取後合併去重
  const results = await Promise.all(
    catIds.map((catId) =>
      shopeeGraphQL<{ getProductOfferV2: { nodes: ShopeeApiProduct[] } }>(
        PRODUCT_OFFER_QUERY,
        { input: { catId: catId === 0 ? undefined : catId, sortType, limit, page: 1 } }
      ).then((d) => d.getProductOfferV2.nodes)
    )
  );

  const seen = new Set<number>();
  return results.flat().filter((p) => {
    if (seen.has(p.itemId)) return false;
    seen.add(p.itemId);
    return true;
  });
}

function commissionTier(rate: number): CommissionTier {
  if (rate >= 9)  return 'ams_boosted';
  if (rate >= 7)  return 'limited_promo';
  return 'standard';
}

export function normalizeShopeeProduct(raw: ShopeeApiProduct, index: number): Product {
  const price          = Math.round(raw.priceMin / 100000);
  const commissionRate = parseFloat(raw.commissionRate ?? '0');
  const categoryPath   = CAT_NAME[raw.catId] ?? ['蝦皮購物'];

  return {
    id:             `shopee-${raw.itemId}`,
    platform:       'shopee',
    externalId:     String(raw.itemId),
    name:           raw.productName,
    imageUrl:       raw.imageUrl,
    originalUrl:    raw.productLink,
    affiliateUrl:   raw.offerLink,
    currentPrice:   price,
    currency:       'TWD',
    shopName:       raw.shopName,
    categoryPath,
    commissionRate,
    commissionTier: commissionTier(commissionRate),
    cookieDays:     7, // Shopee 固定 7 天
    estimatedEarn:  calcEstimatedEarn(price, commissionRate),
    rankPosition:   index + 1,
    cumulativeSold: parseInt(raw.sales ?? '0', 10),
    score:          parseInt(raw.sales ?? '0', 10),
    lastSyncedAt:   new Date().toISOString(),
  };
}
