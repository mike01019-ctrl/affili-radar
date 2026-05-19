import { NextRequest, NextResponse } from 'next/server';
import { getMockTravelProducts } from '@/lib/travel-mock-data';
import { fetchKlookActivities, normalizeKlookActivity, KLOOK_CATEGORIES } from '@/lib/klook-api';

type SortBy = 'sales_growth' | 'commission_rate' | 'roi';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category') ?? 'all';
  const sortBy   = (searchParams.get('sort') ?? 'sales_growth') as SortBy;

  const hasCredentials = !!(process.env.KLOOK_API_KEY && process.env.KLOOK_PUBLISHER_ID);

  // validate category
  const validCategory = KLOOK_CATEGORIES.some((c) => c.value === category)
    ? category as typeof KLOOK_CATEGORIES[number]['value']
    : 'all';

  try {
    let products;

    if (hasCredentials) {
      const apiSort  = sortBy === 'commission_rate' ? 'commission' : 'sales';
      const raw      = await fetchKlookActivities(validCategory, apiSort, 30);
      const normalized = raw.map(normalizeKlookActivity);

      products = [...normalized]
        .sort((a, b) => {
          if (sortBy === 'commission_rate') return b.commissionRate - a.commissionRate;
          if (sortBy === 'roi')             return b.estimatedEarn  - a.estimatedEarn;
          return (b.cumulativeSold ?? 0) - (a.cumulativeSold ?? 0);
        })
        .slice(0, 20)
        .map((p, i) => ({ ...p, rankPosition: i + 1 }));
    } else {
      products = getMockTravelProducts(category, sortBy, 20);
    }

    return NextResponse.json({
      platform:   'klook_kkday',
      category,
      rankType:   sortBy,
      rankedDate: new Date().toISOString().split('T')[0],
      products,
      totalCount: products.length,
      updatedAt:  new Date().toISOString(),
      isLiveData: hasCredentials,
    }, {
      headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600' },
    });

  } catch (err) {
    console.error('[klook/rankings]', err);
    const fallback = getMockTravelProducts(category, sortBy, 20);
    return NextResponse.json({
      platform:   'klook_kkday',
      category,
      rankType:   sortBy,
      rankedDate: new Date().toISOString().split('T')[0],
      products:   fallback,
      totalCount: fallback.length,
      updatedAt:  new Date().toISOString(),
      isLiveData: false,
    });
  }
}
