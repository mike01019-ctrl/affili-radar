import type { Metadata } from 'next';
import type { RadarMode } from '@/types';
import { TravelRankingsClient } from './TravelRankingsClient';

export const metadata: Metadata = {
  title: '旅遊票券高佣金排行｜Klook KKday 熱銷行程分潤榜',
  description:
    '每日更新！Klook、KKday 熱銷景點門票、一日遊、交通接駁分潤排行，佣金最高 8%，Cookie 30 天。創作者必看的旅遊聯盟行銷數據。',
  keywords: [
    'Klook聯盟', 'KKday分潤', '旅遊聯盟行銷', '景點門票分潤', '旅遊佣金',
    '高分潤旅遊', '旅遊帶貨', 'Klook排行', '旅遊票券推薦', 'AffiliRadar',
  ],
};

interface Props {
  searchParams: Promise<{ mode?: string }>;
}

export default async function TravelRankingsPage({ searchParams }: Props) {
  const params      = await searchParams;
  const initialMode = (params.mode === 'consumer' ? 'consumer' : 'creator') as RadarMode;

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            ✈️ 旅遊票券高佣金排行榜
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            整合 Klook・KKday 每日更新・Cookie 30天・佣金最高 8%・景點/一日遊/交通/美食/冒險
          </p>
        </div>
      </div>

      <TravelRankingsClient initialMode={initialMode} />
    </div>
  );
}
