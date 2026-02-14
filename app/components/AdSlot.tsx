'use client';

export default function AdSlot({ slot, className = '' }: { slot: string; className?: string }) {
  return (
    <div className={`w-full flex items-center justify-center bg-gray-100/50 dark:bg-gray-800/30 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 py-6 text-xs text-gray-400 ${className}`}>
      광고 영역 (AdSense: {slot})
    </div>
  );
}
