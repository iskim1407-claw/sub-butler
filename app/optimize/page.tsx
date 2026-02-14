'use client';
import { useEffect, useState } from 'react';
import { Subscription, getSubscriptions, getCostPerUse } from '@/app/lib/store';
import { formatKRW } from '@/app/lib/utils';
import { PRESET_SERVICES } from '@/app/data/presets';
import { AlertTriangle, Sparkles } from 'lucide-react';

export default function OptimizePage() {
  const [subs, setSubs] = useState<Subscription[]>([]);
  useEffect(() => { setSubs(getSubscriptions().filter(s => s.active)); }, []);

  const lowUsage = subs.filter(s => s.weeklyUsage <= 1).sort((a, b) => a.weeklyUsage - b.weeklyUsage);
  const highCostPerUse = subs.filter(s => { const c = getCostPerUse(s); return c !== null && c > 3000; }).sort((a, b) => (getCostPerUse(b) || 0) - (getCostPerUse(a) || 0));

  const getAlternatives = (sub: Subscription) => {
    return PRESET_SERVICES.filter(p => p.category === sub.category && p.id !== sub.presetId).slice(0, 3);
  };

  const potentialSavings = lowUsage.reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">구독 최적화 ✨</h1>

      {potentialSavings > 0 && (
        <div className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl p-4 text-white shadow-lg">
          <Sparkles size={20} className="mb-1" />
          <p className="text-sm opacity-90">절약 가능 금액</p>
          <p className="text-2xl font-bold">{formatKRW(potentialSavings)}/월</p>
          <p className="text-xs opacity-75 mt-1">사용 빈도가 낮은 구독 해지 시</p>
        </div>
      )}

      {lowUsage.length > 0 && (
        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50">
          <h2 className="font-semibold mb-3 flex items-center gap-2 text-red-500"><AlertTriangle size={18} /> 해지 추천</h2>
          <div className="space-y-4">
            {lowUsage.map(s => (
              <div key={s.id}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{s.icon}</span>
                  <div className="flex-1">
                    <p className="font-medium">{s.name}</p>
                    <p className="text-xs text-gray-500">주 {s.weeklyUsage}회 사용 · 1회당 {getCostPerUse(s) !== null ? formatKRW(getCostPerUse(s)!) : '∞'}</p>
                  </div>
                  <p className="font-semibold text-red-500">{formatKRW(s.price)}</p>
                </div>
                {getAlternatives(s).length > 0 && (
                  <div className="mt-2 ml-9">
                    <p className="text-xs text-gray-400 mb-1">대체 서비스</p>
                    {getAlternatives(s).map(alt => (
                      <div key={alt.id} className="text-xs flex items-center gap-2 py-1">
                        <span>{alt.icon}</span>
                        <span>{alt.name}</span>
                        <span className="text-gray-400">{formatKRW(alt.price)}/월</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {highCostPerUse.length > 0 && (
        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50">
          <h2 className="font-semibold mb-3">💸 1회당 비용이 높은 구독</h2>
          <div className="space-y-2">
            {highCostPerUse.map(s => (
              <div key={s.id} className="flex items-center gap-3">
                <span className="text-xl">{s.icon}</span>
                <span className="flex-1 text-sm">{s.name}</span>
                <span className="text-sm font-medium text-orange-500">1회 {formatKRW(getCostPerUse(s)!)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {subs.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🔍</p>
          <p>구독을 먼저 등록하세요</p>
        </div>
      )}

      {subs.length > 0 && lowUsage.length === 0 && highCostPerUse.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🎉</p>
          <p className="font-medium">완벽한 구독 관리!</p>
          <p className="text-sm mt-1">모든 구독을 효율적으로 사용하고 있어요</p>
        </div>
      )}
    </div>
  );
}
