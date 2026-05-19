import { NextRequest, NextResponse } from 'next/server';
import { getMockShopeeProducts } from '@/lib/mock-data';
import { fetchShopeeProducts, normalizeShopeeProduct, SHOPEE_CAT_ID } from '@/lib/shopee-api';

type SortBy = 'sales_growth' | 'commission_rate' | 'roi';

// sortBy → Shopee API sortType
const SORT_TYPE_MAP: Record<SortBy, 1 | 2 | 4> = {
  sales_growth:    2, // by sales
  commission_rate: 4, // by commission rate
  roi:             2, // by sales，前端再依 estimatedEarn 排
};

function rerank(products: ReturnType<typeof normalizeShopeeProduct>[], sortBy: SortBy) {
  return [...products]
    .sort((a, b) => {
      if (sortBy === 'commission_rate') return b.commissionRate - a.commissionRate;
      if (sortBy === 'roi')             return b.estimatedEarn  - a.estimatedEarn;
      return (b.cumulativeSold ?? 0) - (a.cumulativeSold ?? 0);
    })
    .slice(0, 20)
    .map((p, i) => ({ ...p, rankPosition: i + 1 }));
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category') ?? 'all';
  const sortBy   = (searchParams.get('sort') ?? 'sales_growth') as SortBy;

  const hasCredentials = !!(process.env.SHOPEE_APP_ID && process.env.SHOPEE_SECRET);

  try {
    let products;

    if (hasCredentials) {
      const catIds  = SHOPEE_CAT_ID[category] ?? SHOPEE_CAT_ID.all;
      const apiSort = SORT_TYPE_MAP[sortBy];
      const raw     = await fetchShopeeProducts(catIds, apiSort, 30);
      products      = rerank(raw.map(normalizeShopeeProduct), sortBy);
    } else {
      products = getMockShopeeProducts(category, sortBy, 20);
    }

    return NextResponse.json({
      platform:    'shopee',
      category,
      rankType:    sortBy,
      rankedDate:  new Date().toISOString().split('T')[0],
      products,
      totalCount:  products.length,
      updatedAt:   new Date().toISOString(),
      isLiveData:  hasCredentials,
    }, {
      headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600' },
    });

  } catch (err) {
    console.error('[shopee/rankings]', err);
    // API 失敗 → 降級到 mock
    const fallback = getMockShopeeProducts(category, sortBy, 20);
    return NextResponse.json({
      platform:   'shopee',
      category,
      rankType:   sortBy,
      rankedDate: new Date().toISOString().split('T')[0],
      products:   fallback,
      totalCount: fallback.length,
      updatedAt:  new Date().toISOString(),
      isLiveData: false,
      error:      'API unavailable, showing cached data',
    });
  }
}
