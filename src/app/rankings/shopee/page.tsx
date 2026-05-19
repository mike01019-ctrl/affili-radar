import type { Metadata } from 'next';
import type { RadarMode } from '@/types';
import { RankingsClient } from './RankingsClient';

export const metadata: Metadata = {
  title: '蝦皮爆款帶貨排行｜今日分潤率 & 銷量爆衝榜',
  description:
    '每日更新！蝦皮聯盟行銷高分潤商品排行，查看 AMS 加碼分潤、Cookie 天數、預估單筆收益。創作者必看的蝦皮帶貨爆款數據。',
  keywords: [
    '蝦皮聯盟行銷', '蝦皮分潤', '蝦皮帶貨', 'AMS加碼', '蝦皮爆款',
    '聯盟行銷排行', '高分潤商品', '今日熱銷', '蝦皮推廣',
  ],
};

interface Props {
  searchParams: Promise<{ mode?: string }>;
}

export default async function ShopeRankingsPage({ searchParams }: Props) {
  const params = await searchParams;
  const initialMode = (params.mode === 'consumer' ? 'consumer' : 'creator') as RadarMode;

  return (
    <div>
      {/* SEO header */}
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              🛒 蝦皮爆款帶貨排行榜
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              每6小時更新・追蹤銷量爆衝商品・顯示聯盟行銷分潤率與 AMS 加碼資訊
            </p>
          </div>
        </div>
      </div>

      <RankingsClient initialMode={initialMode} />
    </div>
  );
}
