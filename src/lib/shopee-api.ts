import crypto from 'crypto';
import type { ShopeeApiProduct, Product } from '@/types';
import { calcEstimatedEarn } from './utils';

const APP_ID = process.env.SHOPEE_APP_ID ?? '';
const SECRET = process.env.SHOPEE_SECRET ?? '';
const API_BASE = 'https://open-api.affiliate.shopee.tw/graphql';

function buildSignature(payload: string, timestamp: number): string {
  const raw = `${APP_ID}${timestamp}${payload}`;
  return crypto.createHmac('sha256', SECRET).update(raw).digest('hex');
}

async function shopeeGraphQL<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  const timestamp = Math.floor(Date.now() / 1000);
  const payload = JSON.stringify({ query, variables });
  const signature = buildSignature(payload, timestamp);

  const resp = await fetch(API_BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `SHA256 Credential=${APP_ID},Timestamp=${timestamp},Signature=${signature}`,
    },
    body: payload,
    next: { revalidate: 21600 }, // 6 hours cache
  });

  if (!resp.ok) throw new Error(`Shopee API error: ${resp.status}`);
  const json = await resp.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data as T;
}

// 取得分類熱銷商品（依銷量排序）
export async function fetchShopeeHotProducts(
  categoryId: number,
  limit = 30
): Promise<ShopeeApiProduct[]> {
  const query = `
    query GetProductOfferV2($input: GetProductOfferV2Input!) {
      getProductOfferV2(input: $input) {
        nodes {
          itemId
          shopId
          productName
          priceMax
          priceMin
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
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `;

  const variables = {
    input: {
      catId: categoryId,
      sortType: 2, // 2 = by sales
      limit,
      page: 1,
    },
  };

  const data = await shopeeGraphQL<{ getProductOfferV2: { nodes: ShopeeApiProduct[] } }>(
    query, variables
  );
  return data.getProductOfferV2.nodes;
}

export function normalizeShopeeProduct(
  raw: ShopeeApiProduct,
  index: number
): Product {
  const price = Math.round(raw.price / 100000);
  const commissionRate = parseFloat(raw.commission_rate ?? '0');
  return {
    id: `shopee-${raw.itemid}`,
    platform: 'shopee',
    externalId: String(raw.itemid),
    name: raw.name,
    imageUrl: raw.image,
    originalUrl: raw.product_link ?? raw.offer_link,
    affiliateUrl: raw.affiliate_link ?? raw.offer_link,
    currentPrice: price,
    currency: 'TWD',
    shopName: raw.shop_name,
    categoryPath: ['蝦皮購物'],
    commissionRate,
    commissionTier: commissionRate >= 6 ? 'ams_boosted' : 'standard',
    cookieDays: raw.period ?? 7,
    estimatedEarn: calcEstimatedEarn(price, commissionRate),
    rankPosition: index + 1,
    cumulativeSold: parseInt(raw.sales ?? '0', 10),
    score: parseInt(raw.sales ?? '0', 10),
    lastSyncedAt: new Date().toISOString(),
  };
}
