import Link from 'next/link';
import { Radar } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <Radar className="w-7 h-7 text-emerald-400 group-hover:rotate-12 transition-transform duration-300" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          </div>
          <div>
            <span className="text-white font-bold text-lg leading-none">AffiliRadar</span>
            <span className="block text-[10px] text-emerald-400 font-medium tracking-wider leading-none">
              聯盟行銷雷達
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/rankings/shopee" className="text-sm text-slate-400 hover:text-white transition-colors">
            蝦皮排行榜
          </Link>
          <Link href="#" className="text-sm text-slate-400 hover:text-white transition-colors opacity-50 cursor-not-allowed" title="即將推出">
            旅遊榜 <span className="text-[10px] text-emerald-500 ml-1">即將推出</span>
          </Link>
          <Link href="#" className="text-sm text-slate-400 hover:text-white transition-colors opacity-50 cursor-not-allowed" title="即將推出">
            SaaS 工具榜 <span className="text-[10px] text-emerald-500 ml-1">即將推出</span>
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            每日即時更新
          </span>
        </div>
      </div>
    </header>
  );
}
