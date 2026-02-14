'use client';
import { useEffect, useState } from 'react';
import { Subscription, getSubscriptions, deleteSubscription, updateSubscription } from '@/app/lib/store';
import SubscriptionCard from '@/app/components/SubscriptionCard';
import AdSlot from '@/app/components/AdSlot';

export default function ListPage() {
  const [subs, setSubs] = useState<Subscription[]>([]);
  useEffect(() => { setSubs(getSubscriptions()); }, []);

  const handleDelete = (id: string) => { setSubs(deleteSubscription(id)); };
  const handleUsage = (id: string, usage: number) => { setSubs(updateSubscription(id, { weeklyUsage: usage })); };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">내 구독 목록 📋</h1>
      {subs.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p>등록된 구독이 없습니다</p>
        </div>
      ) : (
        <div className="space-y-3">
          {subs.map(s => (
            <SubscriptionCard key={s.id} sub={s} onDelete={handleDelete} onUpdateUsage={handleUsage} showUsage />
          ))}
        </div>
      )}
      <AdSlot slot="list-bottom" />
    </div>
  );
}
