'use client';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { formatKRW } from '@/app/lib/utils';
import { CATEGORY_LABELS } from '@/app/data/presets';

interface ChartItem { name: string; value: number; fill: string; }

export default function DonutChart({ data, total }: { data: ChartItem[]; total: number }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-32 h-32 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="value" strokeWidth={2} stroke="transparent">
              {data.map((d, i) => <Cell key={i} fill={d.fill} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-[10px] text-gray-400">총합</p>
          <p className="text-xs font-bold">{formatKRW(total)}</p>
        </div>
      </div>
      <div className="flex-1 space-y-2">
        {data.map(d => (
          <div key={d.name} className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.fill }} />
            <span className="flex-1 text-gray-600 dark:text-gray-300">{CATEGORY_LABELS[d.name] || d.name}</span>
            <span className="font-medium">{formatKRW(d.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
