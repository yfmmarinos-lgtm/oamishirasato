'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Crown, Camera, MapPin, User } from 'lucide-react';
import clsx from 'clsx';

const ITEMS = [
  { href: '/', label: 'ホーム', icon: Home },
  { href: '/ranking', label: 'ランキング', icon: Crown },
  { href: '/post', label: '投稿する', icon: Camera, primary: true },
  { href: '/map', label: 'マップ', icon: MapPin },
  { href: '/login', label: 'マイページ', icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-surface-border bg-white/95 backdrop-blur md:hidden">
      <div className="flex items-center justify-between px-2 pb-[max(6px,env(safe-area-inset-bottom))] pt-2">
        {ITEMS.map((item) => {
          const active = pathname === item.href;
          if (item.primary) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-1 flex-col items-center gap-1"
              >
                <span className="flex h-12 w-12 -translate-y-3 items-center justify-center rounded-full bg-brand-blue text-white shadow-pop transition active:scale-95">
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="-mt-2 text-[10px] font-bold text-brand-blue">{item.label}</span>
              </Link>
            );
          }
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'flex flex-1 flex-col items-center gap-1 py-1 text-[10px] font-bold',
                active ? 'text-brand-blue' : 'text-brand-navy/50'
              )}
            >
              <item.icon className="h-5 w-5" strokeWidth={2} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
