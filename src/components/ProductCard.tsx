'use client';

import { useState } from 'react';
import { ExternalLink, TrendingUp, Cookie, DollarSign, Tag, Clock } from 'lucide-react';
import type { Product, RadarMode } from '@/types';
import { formatTWD, formatNumber, formatCommission, timeAgo, cn } from '@/lib/utils';

interface Props {
  product: Product;
  mode: RadarMode;
  onGenerateLink?: (product: Product) => void;
}

const TIER_LABEL: Record<string, { text: string; color: string }> = {
  ams_boosted:   { text: 'AMS加碼',  color: 'bg-orange-500/20 text-orange-400 border-orange-500/40' },
  limited_promo: { text: '限時優惠', color: 'bg-red-500/20 text-red-400 border-red-500/40' },
  standard:      { text: '標準分潤', color: 'bg-slate-700/60 text-slate-400 border-slate-600' },
  featured:      { text: '精選商品', color: 'bg-purple-500/20 text-purple-400 border-purple-500/40' },
};

const RANK_STYLE: Record<number, string> = {
  1: 'bg-yellow-400 text-black font-black',
  2: 'bg-slate-300 text-black font-black',
  3: 'bg-amber-600 text-white font-black',
};

// 依分類名稱產生漸層背景佔位圖
const CATEGORY_GRADIENT: Record<string, string> = {
  '美妝保養': 'from-pink-900/60 to-rose-800/40',
  '3C電子':   'from-blue-900/60 to-cyan-800/40',
  '流行服飾': 'from-purple-900/60 to-violet-800/40',
  '居家生活': 'from-green-900/60 to-emerald-800/40',
  '食品飲料': 'from-orange-900/60 to-amber-800/40',
  '旅遊票券': 'from-sky-900/60 to-blue-800/40',
};

const CATEGORY_EMOJI: Record<string, string> = {
  '美妝保養': '💄',
  '3C電子':   '📱',
  '流行服飾': '👟',
  '居家生活': '🏠',
  '食品飲料': '🧃',
  '旅遊票券': '✈️',
};

function ProductImage({ product }: { product: Product }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const category = product.categoryPath[0] ?? '';
  const gradient = CATEGORY_GRADIENT[category] ?? 'from-slate-800 to-slate-700';
  const emoji = CATEGORY_EMOJI[category] ?? '🛒';

  return (
    <div className={`relative w-full h-36 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
      {!error && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.imageUrl}
          alt={product.name}
          className={cn(
            'w-full h-full object-contain p-2 transition-opacity duration-300',
            loaded ? 'opacity-100' : 'opacity-0'
          )}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
        />
      )}
      {(error || !loaded) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
          <span className="text-4xl">{emoji}</span>
          <span className="text-[10px] text-slate-400 font-medium">{category}</span>
        </div>
      )}
    </div>
  );
}

export function ProductCard({ product, mode, onGenerateLink }: Props) {
  const tier = TIER_LABEL[product.commissionTier] ?? TIER_LABEL.standard;
  const rankStyle = RANK_STYLE[product.rankPosition] ?? 'bg-slate-700 text-slate-300 font-bold';

  return (
    <div className="flex flex-col bg-slate-800/60 border border-slate-700/50 rounded-2xl overflow-hidden hover:border-slate-500 hover:shadow-lg hover:shadow-black/30 transition-all duration-200 group">

      {/* ── 頂部：排名 + 標籤 ── */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-700/40">
        <span className={cn('w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0', rankStyle)}>
          {product.rankPosition}
        </span>

        {mode === 'creator' && (
          <span className={cn('text-[10px] px-2 py-0.5 rounded-full border font-semibold', tier.color)}>
            {tier.text}
          </span>
        )}

        {mode === 'consumer' && product.couponInfo && (
          <span className="flex items-center gap-0.5 text-[10px] px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/30 font-semibold">
            <Tag className="w-2.5 h-2.5" />
            {product.couponInfo}
          </span>
        )}
      </div>

      {/* ── 商品圖片 ── */}
      <ProductImage product={product} />

      {/* ── 商品名稱 + 店家 ── */}
      <div className="px-3 pt-3 pb-1">
        <p className="text-sm text-slate-100 font-medium leading-5 line-clamp-2 min-h-[2.5rem] group-hover:text-white transition-colors">
          {product.name}
        </p>
        {product.shopName && (
          <p className="text-[11px] text-slate-500 mt-1 truncate">{product.shopName}</p>
        )}
      </div>

      {/* ── 數據區 ── */}
      <div className="px-3 py-2 space-y-1.5 flex-1">
        {mode === 'creator' ? (
          <>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <DollarSign className="w-3 h-3" />分潤率
              </span>
              <span className="text-emerald-400 font-bold text-base leading-none">
                {formatCommission(product.commissionRate)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />單筆收益
              </span>
              <span className="text-yellow-400 font-semibold text-sm">
                {formatTWD(product.estimatedEarn)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Cookie className="w-3 h-3" />Cookie
              </span>
              <span className="text-slate-300 text-sm">{product.cookieDays} 天</span>
            </div>

            {product.dailyDelta !== undefined && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-red-400" />今日增量
                </span>
                <span className="text-red-400 font-semibold text-sm">
                  +{formatNumber(product.dailyDelta)}
                </span>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">目前售價</span>
              <span className="text-white font-bold text-base">{formatTWD(product.currentPrice)}</span>
            </div>

            {product.lowestPrice30d && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">30日最低</span>
                <span className="text-blue-400 text-sm">{formatTWD(product.lowestPrice30d)}</span>
              </div>
            )}

            {product.dailyDelta !== undefined && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">今日熱銷</span>
                <span className="text-orange-400 text-sm font-semibold">+{formatNumber(product.dailyDelta)}</span>
              </div>
            )}
          </>
        )}
      </div>

      {/* ── 更新時間 ── */}
      <div className="px-3 pb-2 flex items-center gap-1">
        <Clock className="w-2.5 h-2.5 text-slate-600" />
        <span className="text-[10px] text-slate-600">{timeAgo(product.lastSyncedAt)}</span>
      </div>

      {/* ── 按鈕區 ── */}
      <div className={cn('grid gap-2 px-3 pb-3', mode === 'creator' ? 'grid-cols-2' : 'grid-cols-1')}>
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all',
            mode === 'creator'
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white'
              : 'bg-blue-500/15 text-blue-400 border border-blue-500/30 hover:bg-blue-500 hover:text-white'
          )}
        >
          <ExternalLink className="w-3.5 h-3.5" />
          {mode === 'creator' ? '查看商品' : '前往購買'}
        </a>

        {mode === 'creator' && onGenerateLink && (
          <button
            onClick={() => onGenerateLink(product)}
            className="flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold bg-yellow-500/15 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500 hover:text-black transition-all"
          >
            <DollarSign className="w-3.5 h-3.5" />
            生成連結
          </button>
        )}
      </div>
    </div>
  );
}
