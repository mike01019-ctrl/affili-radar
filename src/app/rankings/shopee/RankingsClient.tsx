'use client';

import { useState, useEffect, useCallback } from 'react';
import { RefreshCw, Filter } from 'lucide-react';
import type { Product, RadarMode } from '@/types';
import { RadarModeToggle } from '@/components/RadarModeToggle';
import { ProductCard } from '@/components/ProductCard';
import { GenerateLinkModal } from '@/components/GenerateLinkModal';
import { cn } from '@/lib/utils';

const SORT_OPTIONS = [
  { value: 'sales_growth', label: '今日銷量爆衝' },
  { value: 'commission_rate', label: '最高分潤率' },
  { value: 'roi', label: '最高單筆收益' },
] as const;

const CATEGORY_OPTIONS = [
  { value: 'all', label: '全部分類' },
  { value: 'beauty', label: '美妝保養' },
  { value: 'electronics', label: '3C電子' },
  { value: 'fashion', label: '流行服飾' },
  { value: 'home', label: '居家生活' },
  { value: 'food', label: '食品飲料' },
];

interface Props {
  initialMode: RadarMode;
}

export function RankingsClient({ initialMode }: Props) {
  const [mode, setMode] = useState<RadarMode>(initialMode);
  const [sortBy, setSortBy] = useState<'sales_growth' | 'commission_rate' | 'roi'>('sales_growth');
  const [category, setCategory] = useState('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatedAt, setUpdatedAt] = useState('');
  const [isLiveData, setIsLiveData] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const fetchRankings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ category, sort: sortBy });
      const res = await fetch(`/api/shopee/rankings?${params}`);
      const data = await res.json();
      setProducts(data.products);
      setUpdatedAt(data.updatedAt);
      setIsLiveData(data.isLiveData);
    } catch {
      console.error('Failed to fetch rankings');
    } finally {
      setLoading(false);
    }
  }, [category, sortBy]);

  useEffect(() => {
    fetchRankings();
  }, [fetchRankings]);

  return (
    <div>
      {/* Controls bar */}
      <div className="sticky top-16 z-30 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <RadarModeToggle mode={mode} onChange={setMode} />

            <div className="flex items-center gap-2 flex-wrap">
              {/* Category filter */}
              <div className="flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-slate-500" />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="text-xs bg-slate-800 border border-slate-700 text-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:border-emerald-500"
                >
                  {CATEGORY_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>

              {/* Sort tabs */}
              <div className="flex bg-slate-800 border border-slate-700 rounded-lg p-0.5">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSortBy(opt.value)}
                    className={cn(
                      'text-xs px-3 py-1.5 rounded-md transition-all font-medium',
                      sortBy === opt.value
                        ? 'bg-slate-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                onClick={fetchRankings}
                disabled={loading}
                className="p-1.5 text-slate-400 hover:text-white transition-colors disabled:opacity-50"
                title="重新整理"
              >
                <RefreshCw className={cn('w-4 h-4', loading && 'animate-spin')} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Data freshness indicator */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className={cn('w-1.5 h-1.5 rounded-full', isLiveData ? 'bg-emerald-400 animate-pulse' : 'bg-yellow-500')} />
          {isLiveData ? '即時數據' : '示範數據（申請 API 後自動切換）'}
          {updatedAt && (
            <span className="ml-2">更新於 {new Date(updatedAt).toLocaleTimeString('zh-TW')}</span>
          )}
        </div>
        <span className="text-xs text-slate-600">{products.length} 件商品</span>
      </div>

      {/* Rankings grid */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden">
                <div className="h-44 skeleton" />
                <div className="p-4 space-y-2 bg-slate-800/50">
                  <div className="h-4 skeleton rounded w-3/4" />
                  <div className="h-3 skeleton rounded w-1/2" />
                  <div className="h-8 skeleton rounded mt-3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                mode={mode}
                onGenerateLink={mode === 'creator' ? setSelectedProduct : undefined}
              />
            ))}
          </div>
        )}
      </div>

      {/* Generate link modal */}
      <GenerateLinkModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
