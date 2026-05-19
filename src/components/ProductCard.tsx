'use client';

import Image from 'next/image';
import { ExternalLink, TrendingUp, Cookie, DollarSign, Tag, Clock } from 'lucide-react';
import type { Product, RadarMode } from '@/types';
import { formatTWD, formatNumber, formatCommission, rankBadgeColor, timeAgo, cn } from '@/lib/utils';

interface Props {
  product: Product;
  mode: RadarMode;
  onGenerateLink?: (product: Product) => void;
}

const TIER_LABEL: Record<string, { text: string; color: string }> = {
  ams_boosted: { text: 'AMS加碼', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  limited_promo: { text: '限時優惠', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  standard: { text: '標準分潤', color: 'bg-slate-700 text-slate-400 border-slate-600' },
  featured: { text: '精選商品', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
};

export function ProductCard({ product, mode, onGenerateLink }: Props) {
  const tier = TIER_LABEL[product.commissionTier] ?? TIER_LABEL.standard;
  const badgeColor = rankBadgeColor(product.rankPosition);

  return (
    <div className="group relative bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden hover:border-slate-500 hover:bg-slate-800 transition-all duration-200">
      {/* Rank badge */}
      <div className={cn(
        'absolute top-3 left-3 z-10 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold bg-slate-900',
        badgeColor
      )}>
        {product.rankPosition}
      </div>

      {/* Commission tier badge */}
      {mode === 'creator' && (
        <div className={cn(
          'absolute top-3 right-3 z-10 text-xs px-2 py-0.5 rounded-full border font-medium',
          tier.color
        )}>
          {tier.text}
        </div>
      )}

      {/* Product image */}
      <div className="relative h-44 bg-slate-900 overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 50vw, 25vw"
          unoptimized
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <p className="text-sm text-slate-200 font-medium line-clamp-2 leading-5 min-h-[2.5rem]">
          {product.name}
        </p>

        {product.shopName && (
          <p className="text-xs text-slate-500 truncate">{product.shopName}</p>
        )}

        {/* Mode-specific metrics */}
        {mode === 'creator' ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <DollarSign className="w-3.5 h-3.5" />
                <span className="text-xs text-slate-400">分潤率</span>
              </div>
              <span className="text-emerald-400 font-bold text-base">
                {formatCommission(product.commissionRate)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-yellow-400" />
                <span className="text-xs text-slate-400">預估單筆收益</span>
              </div>
              <span className="text-yellow-400 font-semibold text-sm">
                {formatTWD(product.estimatedEarn)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Cookie className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs text-slate-400">Cookie 天數</span>
              </div>
              <span className="text-slate-300 text-sm">{product.cookieDays} 天</span>
            </div>

            {product.dailyDelta !== undefined && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-red-400" />
                  <span className="text-xs text-slate-400">今日新增銷量</span>
                </div>
                <span className="text-red-400 font-semibold text-sm">
                  +{formatNumber(product.dailyDelta)}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">目前售價</span>
              <span className="text-white font-bold text-lg">
                {formatTWD(product.currentPrice)}
              </span>
            </div>

            {product.lowestPrice30d && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">30日最低</span>
                <span className="text-blue-400 text-sm">
                  {formatTWD(product.lowestPrice30d)}
                </span>
              </div>
            )}

            {product.couponInfo && (
              <div className="flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-orange-400" />
                <span className="text-orange-400 text-xs font-medium">
                  {product.couponInfo}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Update time */}
        <div className="flex items-center gap-1 pt-1 border-t border-slate-700/50">
          <Clock className="w-3 h-3 text-slate-600" />
          <span className="text-xs text-slate-600">{timeAgo(product.lastSyncedAt)}</span>
        </div>

        {/* Action buttons */}
        <div className={cn('grid gap-2', mode === 'creator' ? 'grid-cols-2' : 'grid-cols-1')}>
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all',
              mode === 'creator'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white'
                : 'bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500 hover:text-white'
            )}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {mode === 'creator' ? '查看商品' : '前往購買'}
          </a>

          {mode === 'creator' && onGenerateLink && (
            <button
              onClick={() => onGenerateLink(product)}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500 hover:text-black transition-all"
            >
              <DollarSign className="w-3.5 h-3.5" />
              一鍵生成連結
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
