'use client';
import { Subscription, getCostPerUse, getDaysUntilBilling } from '@/app/lib/store';
import { formatKRW } from '@/app/lib/utils';
import { Trash2, TrendingDown } from 'lucide-react';

interface Props {
  sub: Subscription;
  onDelete?: (id: string) => void;
  onUpdateUsage?: (id: string, usage: number) => void;
  showUsage?: boolean;
}

export default function SubscriptionCard({ sub, onDelete, onUpdateUsage, showUsage }: Props) {
  const daysUntil = getDaysUntilBilling(sub.billingDay);
  const costPerUse = getCostPerUse(sub);

  return (
    <div className="relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ backgroundColor: sub.color + '20' }}>
          {sub.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white truncate">{sub.name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">매월 {sub.billingDay}일 · {daysUntil}일 후 결제</p>
        </div>
        <div className="text-right">
          <p className="font-bold text-gray-900 dark:text-white">{formatKRW(sub.price)}</p>
          {costPerUse !== null && (
            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 justify-end">
              <TrendingDown size={12} /> 1회 {formatKRW(costPerUse)}
            </p>
          )}
        </div>
      </div>
      {showUsage && (
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700/50">
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">주간 사용 횟수</label>
          <input
            type="range" min="0" max="30" value={sub.weeklyUsage}
            onChange={(e) => onUpdateUsage?.(sub.id, parseInt(e.target.value))}
            className="w-full accent-amber-500"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>안 씀</span>
            <span className="font-medium text-amber-500">{sub.weeklyUsage}회/주</span>
            <span>매일</span>
          </div>
        </div>
      )}
      {onDelete && (
        <button onClick={() => onDelete(sub.id)} className="absolute top-3 right-3 p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
          <Trash2 size={16} />
        </button>
      )}
    </div>
  );
}
