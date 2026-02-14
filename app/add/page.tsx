'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PRESET_SERVICES, CATEGORY_LABELS, PresetService } from '@/app/data/presets';
import { addSubscription } from '@/app/lib/store';
import { formatKRW } from '@/app/lib/utils';
import { PlusCircle, ChevronRight } from 'lucide-react';
import AdSlot from '@/app/components/AdSlot';

export default function AddPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'select' | 'preset' | 'custom'>('select');
  const [selected, setSelected] = useState<PresetService | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<number>(0);
  const [billingDay, setBillingDay] = useState(15);
  const [customName, setCustomName] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [customCategory, setCustomCategory] = useState('Other');
  const [customIcon, setCustomIcon] = useState('📦');

  const categories = [...new Set(PRESET_SERVICES.map(s => s.category))];

  const handleAddPreset = () => {
    if (!selected) return;
    const price = selected.plans ? selected.plans[selectedPlan].price : selected.price;
    addSubscription({ name: selected.name, category: selected.category, price, currency: 'KRW', billingDay, icon: selected.icon, color: selected.color, weeklyUsage: 3, presetId: selected.id });
    router.push('/list');
  };

  const handleAddCustom = () => {
    if (!customName || !customPrice) return;
    addSubscription({ name: customName, category: customCategory, price: parseInt(customPrice), currency: 'KRW', billingDay, icon: customIcon, color: '#F59E0B', weeklyUsage: 3 });
    router.push('/list');
  };

  if (mode === 'select') {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">구독 추가 ➕</h1>
        <div className="space-y-3">
          {categories.map(cat => (
            <div key={cat}>
              <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">{CATEGORY_LABELS[cat]}</h2>
              <div className="space-y-2">
                {PRESET_SERVICES.filter(s => s.category === cat).map(service => (
                  <button key={service.id} onClick={() => { setSelected(service); setSelectedPlan(0); setMode('preset'); }}
                    className="w-full flex items-center gap-3 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-xl p-3 border border-gray-200/50 dark:border-gray-700/50 hover:border-amber-400 transition-colors text-left">
                    <span className="text-2xl">{service.icon}</span>
                    <div className="flex-1">
                      <p className="font-medium">{service.name}</p>
                      <p className="text-xs text-gray-500">{formatKRW(service.price)}{service.plans ? ' ~' : ''}/월</p>
                    </div>
                    <ChevronRight size={16} className="text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <AdSlot slot="add-bottom" />
        <button onClick={() => setMode('custom')} className="w-full flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-xl p-4 font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <PlusCircle size={18} /> 직접 입력하기
        </button>
      </div>
    );
  }

  if (mode === 'preset' && selected) {
    return (
      <div className="space-y-6">
        <button onClick={() => setMode('select')} className="text-sm text-amber-500">← 뒤로</button>
        <div className="text-center">
          <span className="text-5xl">{selected.icon}</span>
          <h1 className="text-xl font-bold mt-3">{selected.name}</h1>
        </div>
        {selected.plans && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-500">요금제 선택</label>
            {selected.plans.map((plan, i) => (
              <button key={i} onClick={() => setSelectedPlan(i)}
                className={`w-full text-left p-3 rounded-xl border transition-colors ${i === selectedPlan ? 'border-amber-400 bg-amber-50 dark:bg-amber-500/10' : 'border-gray-200 dark:border-gray-700 bg-white/60 dark:bg-gray-800/60'}`}>
                <p className="font-medium">{plan.name}</p>
                <p className="text-sm text-gray-500">{formatKRW(plan.price)}/월</p>
              </button>
            ))}
          </div>
        )}
        <div>
          <label className="text-sm font-medium text-gray-500 block mb-2">결제일</label>
          <input type="number" min="1" max="31" value={billingDay} onChange={e => setBillingDay(parseInt(e.target.value) || 1)}
            className="w-full bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-xl p-3 border border-gray-200/50 dark:border-gray-700/50 focus:border-amber-400 outline-none" />
        </div>
        <button onClick={handleAddPreset} className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-amber-500/20">
          추가하기
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button onClick={() => setMode('select')} className="text-sm text-amber-500">← 뒤로</button>
      <h1 className="text-2xl font-bold">직접 입력 ✏️</h1>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-500 block mb-1">아이콘</label>
          <div className="flex gap-2 flex-wrap">
            {['📦','🎮','📚','🏋️','💼','🎓','🔒','📱'].map(e => (
              <button key={e} onClick={() => setCustomIcon(e)} className={`text-2xl p-2 rounded-lg ${customIcon === e ? 'bg-amber-100 dark:bg-amber-500/20' : ''}`}>{e}</button>
            ))}
          </div>
        </div>
        <input placeholder="서비스 이름" value={customName} onChange={e => setCustomName(e.target.value)}
          className="w-full bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-xl p-3 border border-gray-200/50 dark:border-gray-700/50 focus:border-amber-400 outline-none" />
        <input type="number" placeholder="월 요금 (원)" value={customPrice} onChange={e => setCustomPrice(e.target.value)}
          className="w-full bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-xl p-3 border border-gray-200/50 dark:border-gray-700/50 focus:border-amber-400 outline-none" />
        <select value={customCategory} onChange={e => setCustomCategory(e.target.value)}
          className="w-full bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-xl p-3 border border-gray-200/50 dark:border-gray-700/50 focus:border-amber-400 outline-none">
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <input type="number" min="1" max="31" placeholder="결제일" value={billingDay} onChange={e => setBillingDay(parseInt(e.target.value) || 1)}
          className="w-full bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-xl p-3 border border-gray-200/50 dark:border-gray-700/50 focus:border-amber-400 outline-none" />
      </div>
      <button onClick={handleAddCustom} disabled={!customName || !customPrice}
        className="w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-amber-500/20">
        추가하기
      </button>
    </div>
  );
}
