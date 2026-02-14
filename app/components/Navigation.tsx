'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, PlusCircle, List, Calendar, Sparkles, ArrowLeftRight } from 'lucide-react';
import { cn } from '@/app/lib/utils';

const NAV_ITEMS = [
  { href: '/', label: '대시보드', icon: LayoutDashboard },
  { href: '/add', label: '추가', icon: PlusCircle },
  { href: '/list', label: '목록', icon: List },
  { href: '/calendar', label: '캘린더', icon: Calendar },
  { href: '/optimize', label: '최적화', icon: Sparkles },
  { href: '/compare', label: '비교', icon: ArrowLeftRight },
];

export default function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-t border-gray-200 dark:border-gray-800 safe-bottom">
      <div className="max-w-lg mx-auto flex justify-around py-2">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className={cn(
              'flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-xs transition-colors',
              active ? 'text-amber-500' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
            )}>
              <Icon size={20} strokeWidth={active ? 2.5 : 1.5} />
              <span className="font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
