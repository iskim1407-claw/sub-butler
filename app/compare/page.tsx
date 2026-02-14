'use client';
import { PRESET_SERVICES, CATEGORY_LABELS } from '@/app/data/presets';
import { formatKRW } from '@/app/lib/utils';
import { useState } from 'react';

export default function ComparePage() {
  const categories = [...new Set(PRESET_SERVICES.map(s => s.category))];
  const [selectedCat, setSelectedCat] = useState(categories[0]);
  const services = PRESET_SERVICES.filter(s => s.category === selectedCat).sort((a, b) => a.price - b.price);

  const maxPrice = Math.max(...services.map(s => s.plans ? Math.max(...s.plans.map(p => p.price)) : s.price));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">서비스 비교 ⚖️</h1>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button key={cat} onClick={() => setSelectedCat(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCat === cat ? 'bg-amber-500 text-white' : 'bg-white/60 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700'}`}>
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {services.map(service => (
          <div key={service.id} className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{service.icon}</span>
              <div>
                <h3 className="font-semibold">{service.name}</h3>
                <p className="text-sm text-gray-500">{formatKRW(service.price)}/월~</p>
              </div>
            </div>
            {service.plans ? (
              <div className="space-y-2">
                {service.plans.map((plan, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 w-24 shrink-0">{plan.name}</span>
                    <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${(plan.price / maxPrice) * 100}%`, backgroundColor: service.color }} />
                    </div>
                    <span className="text-xs font-medium w-20 text-right">{formatKRW(plan.price)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 w-24 shrink-0">기본</span>
                <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(service.price / maxPrice) * 100}%`, backgroundColor: service.color }} />
                </div>
                <span className="text-xs font-medium w-20 text-right">{formatKRW(service.price)}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
