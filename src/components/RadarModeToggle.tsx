'use client';

import { Zap, ShoppingBag } from 'lucide-react';
import type { RadarMode } from '@/types';
import { cn } from '@/lib/utils';

interface Props {
  mode: RadarMode;
  onChange: (mode: RadarMode) => void;
}

export function RadarModeToggle({ mode, onChange }: Props) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-800 border border-slate-700">
      <button
        onClick={() => onChange('creator')}
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200',
          mode === 'creator'
            ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
            : 'text-slate-400 hover:text-slate-200'
        )}
      >
        <Zap className="w-4 h-4" />
        創作者模式
      </button>
      <button
        onClick={() => onChange('consumer')}
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200',
          mode === 'consumer'
            ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20'
            : 'text-slate-400 hover:text-slate-200'
        )}
      >
        <ShoppingBag className="w-4 h-4" />
        消費者模式
      </button>
    </div>
  );
}
