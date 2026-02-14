'use client';
import { useEffect, useState } from 'react';
import { Subscription, getSubscriptions, getTotalMonthly, getDaysUntilBilling } from '@/app/lib/store';
import { formatKRW } from '@/app/lib/utils';
import { CATEGORY_COLORS } from '@/app/data/presets';
import { Wallet, CalendarClock, TrendingUp } from 'lucide-react';
import AdSlot from '@/app/components/AdSlot';
import dynamic from 'next/dynamic';

const DonutChart = dynamic(() => import('@/app/components/DonutChart'), { ssr: false });

export default function Dashboard() {
  const [subs, setSubs] = useState<Subscription[]>([]);
  useEffect(() => { setSubs(getSubscriptions()); }, []);

  const total = getTotalMonthly(subs);
  const activeSubs = subs.filter(s => s.active);
  const upcoming = [...activeSubs].sort((a, b) => getDaysUntilBilling(a.billingDay) - getDaysUntilBilling(b.billingDay)).slice(0, 3);

  const categoryData = activeSubs.reduce((acc, s) => {
    acc[s.category] = (acc[s.category] || 0) + s.price;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(categoryData).map(([name, value]) => ({
    name, value, fill: CATEGORY_COLORS[name] || '#F59E0B'
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">구독비서 💰</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">구독료를 한눈에 관리하세요</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-4 text-white shadow-lg shadow-amber-500/20">
          <Wallet size={20} className="mb-2 opacity-80" />
          <p className="text-xs opacity-80">월 구독료</p>
          <p className="text-xl font-bold">{formatKRW(total)}</p>
        </div>
        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50">
          <TrendingUp size={20} className="mb-2 text-amber-500" />
          <p className="text-xs text-gray-500">연간 환산</p>
          <p className="text-xl font-bold">{formatKRW(total * 12)}</p>
        </div>
      </div>

      {/* Donut Chart */}
      {chartData.length > 0 && (
        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50">
          <h2 className="font-semibold mb-3">카테고리별 지출</h2>
          <DonutChart data={chartData} total={total} />
        </div>
      )}

      <AdSlot slot="dashboard-top" />

      {/* Upcoming Billing */}
      {upcoming.length > 0 && (
        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50">
          <h2 className="font-semibold mb-3 flex items-center gap-2"><CalendarClock size={18} /> 다가오는 결제</h2>
          <div className="space-y-3">
            {upcoming.map(s => {
              const days = getDaysUntilBilling(s.billingDay);
              return (
                <div key={s.id} className="flex items-center gap-3">
                  <span className="text-xl">{s.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{s.name}</p>
                    <p className="text-xs text-gray-500">{days === 0 ? '오늘' : `${days}일 후`}</p>
                  </div>
                  <p className="text-sm font-semibold">{formatKRW(s.price)}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeSubs.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p className="font-medium">등록된 구독이 없어요</p>
          <p className="text-sm mt-1">아래 + 버튼으로 구독을 추가하세요</p>
        </div>
      )}
    </div>
  );
}
