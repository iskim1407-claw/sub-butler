'use client';
import { useEffect, useState } from 'react';
import { Subscription, getSubscriptions } from '@/app/lib/store';
import { formatKRW } from '@/app/lib/utils';

export default function CalendarPage() {
  const [subs, setSubs] = useState<Subscription[]>([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  useEffect(() => { setSubs(getSubscriptions().filter(s => s.active)); }, []);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const days = Array.from({ length: 42 }, (_, i) => {
    const day = i - firstDay + 1;
    if (day < 1 || day > daysInMonth) return null;
    return day;
  });

  const subsOnDay = (day: number) => subs.filter(s => s.billingDay === day);

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">결제 캘린더 📅</h1>
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50">
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevMonth} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">←</button>
          <h2 className="font-semibold">{year}년 {monthNames[month]}</h2>
          <button onClick={nextMonth} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">→</button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-2">
          {['일', '월', '화', '수', '목', '금', '토'].map(d => <div key={d} className="py-1">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, i) => {
            if (day === null) return <div key={i} />;
            const daySubs = subsOnDay(day);
            const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
            return (
              <div key={i} className={`relative p-1 rounded-lg text-center min-h-[3rem] ${isToday ? 'bg-amber-100 dark:bg-amber-500/20 font-bold' : ''} ${daySubs.length > 0 ? 'bg-red-50 dark:bg-red-500/10' : ''}`}>
                <span className="text-xs">{day}</span>
                <div className="flex flex-wrap justify-center gap-0.5 mt-0.5">
                  {daySubs.map(s => <span key={s.id} className="text-[10px]" title={`${s.name} ${formatKRW(s.price)}`}>{s.icon}</span>)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Legend */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50">
        <h3 className="font-semibold mb-3">이번 달 결제 일정</h3>
        {subs.length === 0 ? <p className="text-sm text-gray-400">등록된 구독이 없습니다</p> : (
          <div className="space-y-2">
            {[...subs].sort((a, b) => a.billingDay - b.billingDay).map(s => (
              <div key={s.id} className="flex items-center gap-2 text-sm">
                <span>{s.icon}</span>
                <span className="flex-1">{s.name}</span>
                <span className="text-gray-500">{s.billingDay}일</span>
                <span className="font-medium">{formatKRW(s.price)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
