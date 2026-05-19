import { NextRequest, NextResponse } from 'next/server';
import { getMockShopeeProducts } from '@/lib/mock-data';
import { fetchShopeeHotProducts, normalizeShopeeProduct } from '@/lib/shopee-api';

const SHOPEE_CATEGORY_MAP: Record<string, number> = {
  'all': 0,
  'beauty': 18,
  'electronics': 11,
  'fashion': 3,
  'home': 6,
  'food': 14,
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category') ?? 'all';
  const sortBy = (searchParams.get('sort') ?? 'sales_growth') as 'sales_growth' | 'commission_rate' | 'roi';

  // 若未設定 Shopee API 憑證則使用 Mock 資料
  const hasCredentials = !!(process.env.SHOPEE_APP_ID && process.env.SHOPEE_SECRET);

  try {
    let products;

    if (hasCredentials) {
      const categoryId = SHOPEE_CATEGORY_MAP[category] ?? 0;
      const raw = await fetchShopeeHotProducts(categoryId, 30);
      products = raw.map(normalizeShopeeProduct);
    } else {
      products = getMockShopeeProducts(sortBy);
    }

    // 依前端選擇的排序方式重新排列
    const sorted = [...products].sort((a, b) => {
      if (sortBy === 'commission_rate') return b.commissionRate - a.commissionRate;
      if (sortBy === 'roi') return b.estimatedEarn - a.estimatedEarn;
      return (b.dailyDelta ?? 0) - (a.dailyDelta ?? 0);
    }).map((p, i) => ({ ...p, rankPosition: i + 1 }));

    return NextResponse.json({
      platform: 'shopee',
      category,
      rankType: sortBy,
      rankedDate: new Date().toISOString().split('T')[0],
      products: sorted,
      totalCount: sorted.length,
      updatedAt: new Date().toISOString(),
      isLiveData: hasCredentials,
    }, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
      },
    });
  } catch (err) {
    console.error('Rankings API error:', err);
    const fallback = getMockShopeeProducts(sortBy);
    return NextResponse.json({
      platform: 'shopee',
      category,
      rankType: sortBy,
      rankedDate: new Date().toISOString().split('T')[0],
      products: fallback,
      totalCount: fallback.length,
      updatedAt: new Date().toISOString(),
      isLiveData: false,
      error: 'Using cached data',
    });
  }
}
