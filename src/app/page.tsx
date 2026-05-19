import type { Metadata } from 'next';
import Link from 'next/link';
import { Radar, TrendingUp, ShoppingBag, Plane, Zap, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '聯盟行銷雷達 AffiliRadar｜每日更新蝦皮高分潤商品排行',
};

const FEATURES = [
  {
    icon: TrendingUp,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    title: '蝦皮爆款帶貨榜',
    desc: '每日追蹤銷量增長，精準掌握爆品動態與 AMS 加碼分潤機會',
    href: '/rankings/shopee',
    badge: '上線中',
    badgeColor: 'bg-emerald-500/20 text-emerald-400',
  },
  {
    icon: Plane,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
    title: '旅遊票券高佣金榜',
    desc: 'Klook、KKday 熱銷行程即時分潤排行，最高 8% 佣金率',
    href: '#',
    badge: '即將推出',
    badgeColor: 'bg-slate-700 text-slate-400',
  },
  {
    icon: Zap,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10 border-yellow-500/20',
    title: 'SaaS 工具超高分潤榜',
    desc: 'Canva、NordVPN 等訂閱制工具，單筆推薦獎金最高 $150 美金',
    href: '#',
    badge: '即將推出',
    badgeColor: 'bg-slate-700 text-slate-400',
  },
];

const STATS = [
  { value: '10+', label: '串接平台' },
  { value: '每6小時', label: '資料更新' },
  { value: '雙模式', label: '創作者/消費者' },
  { value: '免費', label: '基本功能' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(52,211,153,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(52,211,153,0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-5 pointer-events-none">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="absolute inset-0 border border-emerald-400 rounded-full"
              style={{ transform: `scale(${i * 0.25})` }}
            />
          ))}
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            台灣聯盟行銷數據觀測第一站
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            <span className="text-emerald-400">雷達掃描</span>全台
            <br />
            最高分潤商品
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            每日自動追蹤蝦皮、Klook、momo 等平台的熱銷商品與分潤數據。
            <br className="hidden sm:block" />
            創作者找爆品，消費者找優惠，一站搞定。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/rankings/shopee"
              className="flex items-center gap-2 px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold rounded-xl transition-all shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40"
            >
              <Radar className="w-5 h-5" />
              查看蝦皮爆款榜
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/rankings/shopee?mode=consumer"
              className="flex items-center gap-2 px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 transition-all"
            >
              <ShoppingBag className="w-5 h-5" />
              找今日最低價
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto px-4 mb-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center p-5 bg-slate-800/50 border border-slate-700/50 rounded-2xl">
              <div className="text-2xl font-bold text-emerald-400 mb-1">{s.value}</div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature categories */}
      <section className="max-w-6xl mx-auto px-4 mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-10">雷達掃描範圍</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className={`group relative p-6 rounded-2xl border bg-slate-800/30 hover:bg-slate-800/60 transition-all duration-200 ${f.bg}`}
            >
              <div className="flex items-start justify-between mb-4">
                <f.icon className={`w-8 h-8 ${f.color}`} />
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${f.badgeColor}`}>
                  {f.badge}
                </span>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              {f.href !== '#' && (
                <div className="mt-4 flex items-center gap-1 text-emerald-400 text-sm font-medium group-hover:gap-2 transition-all">
                  立即查看 <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Dual mode explainer */}
      <section className="max-w-4xl mx-auto px-4 mb-20">
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl font-bold text-white text-center mb-8">一個平台，兩種身份</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-full">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 font-semibold text-sm">創作者模式</span>
              </div>
              <ul className="space-y-3">
                {['分潤率 % 一眼掌握', '預估單筆推廣收益', 'Cookie 有效天數', '一鍵生成追蹤連結', 'AMS 加碼分潤標示'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-slate-300 text-sm">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded-full">
                <ShoppingBag className="w-4 h-4 text-blue-400" />
                <span className="text-blue-400 font-semibold text-sm">消費者模式</span>
              </div>
              <ul className="space-y-3">
                {['目前最低售價', '30 日歷史價格走勢', '今日優惠券資訊', '人氣爆款推薦', '隱藏分潤機密'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-slate-300 text-sm">
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
