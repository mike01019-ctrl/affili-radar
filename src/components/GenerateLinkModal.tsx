'use client';

import { useState } from 'react';
import { X, Copy, Check, ExternalLink, Zap } from 'lucide-react';
import type { Product } from '@/types';

const PLATFORM_RULES: Record<string, (product: Product, affId: string) => string> = {
  shopee: (p, affId) =>
    `https://s.shopee.tw/${p.externalId}?af_id=${affId}&af_sub1=affilradar`,
  klook: (p, affId) =>
    `https://www.klook.com/activity/${p.externalId}/?aff_id=${affId}`,
  agoda: (p, affId) =>
    `https://www.agoda.com/partners/partnersearch.aspx?hotel_id=${p.externalId}&cid=${affId}`,
};

interface Props {
  product: Product | null;
  onClose: () => void;
}

export function GenerateLinkModal({ product, onClose }: Props) {
  const [affId, setAffId] = useState('');
  const [generated, setGenerated] = useState('');
  const [copied, setCopied] = useState(false);

  if (!product) return null;

  const handleGenerate = () => {
    if (!affId.trim()) return;
    const rule = PLATFORM_RULES[product.platform];
    if (rule) {
      setGenerated(rule(product, affId.trim()));
    } else {
      setGenerated(`${product.affiliateUrl}&sub_id=${affId.trim()}`);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-400" />
            <h3 className="text-white font-semibold">一鍵雷達轉址</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product preview */}
        <div className="p-5 border-b border-slate-700">
          <p className="text-sm text-slate-300 line-clamp-2">{product.name}</p>
          <div className="mt-2 flex items-center gap-3">
            <span className="text-emerald-400 font-bold">{product.commissionRate}% 分潤</span>
            <span className="text-slate-500">•</span>
            <span className="text-yellow-400">預估 NT${product.estimatedEarn.toLocaleString()}</span>
          </div>
        </div>

        {/* Input */}
        <div className="p-5 space-y-4">
          <div>
            <label className="text-sm text-slate-400 mb-2 block">
              輸入你的蝦皮聯盟 ID
            </label>
            <input
              type="text"
              value={affId}
              onChange={(e) => setAffId(e.target.value)}
              placeholder="例：abc123xyz"
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={!affId.trim()}
            className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors text-sm"
          >
            生成我的專屬推廣連結
          </button>

          {generated && (
            <div className="space-y-2">
              <label className="text-sm text-slate-400">你的推廣連結</label>
              <div className="flex gap-2">
                <input
                  readOnly
                  value={generated}
                  className="flex-1 px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-emerald-400 text-xs font-mono truncate"
                />
                <button
                  onClick={handleCopy}
                  className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-300" />
                  )}
                </button>
                <a
                  href={generated}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-slate-300" />
                </a>
              </div>
              {copied && (
                <p className="text-xs text-emerald-400">✓ 已複製到剪貼簿</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
