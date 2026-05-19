import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTWD(amount: number): string {
  return new Intl.NumberFormat('zh-TW', {
    style: 'currency',
    currency: 'TWD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(n: number): string {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}萬`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

export function formatCommission(rate: number): string {
  return `${rate.toFixed(1)}%`;
}

export function calcEstimatedEarn(price: number, commissionRate: number): number {
  return Math.round(price * commissionRate / 100);
}

export function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return '剛剛更新';
  if (hours < 24) return `${hours} 小時前更新`;
  return `${Math.floor(hours / 24)} 天前更新`;
}

export function rankBadgeColor(rank: number): string {
  if (rank === 1) return 'text-yellow-400 border-yellow-400';
  if (rank === 2) return 'text-slate-300 border-slate-300';
  if (rank === 3) return 'text-amber-600 border-amber-600';
  return 'text-slate-500 border-slate-600';
}
