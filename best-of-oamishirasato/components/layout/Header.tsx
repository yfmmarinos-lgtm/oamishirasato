'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { Camera, Crown, Images, MapPin, Bell, CalendarDays, User, Search } from 'lucide-react';
import { useState, FormEvent } from 'react';
import clsx from 'clsx';

const NAV = [
  { href: '/', label: 'ホーム', icon: null },
  { href: '/ranking', label: 'ランキング', icon: Crown },
  { href: '/photos', label: 'みんなの写真', icon: Images },
  { href: '/map', label: 'マップ', icon: MapPin },
  { href: '/news', label: 'お知らせ', icon: Bell },
  { href: '/events', label: 'イベント', icon: CalendarDays },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [q, setQ] = useState('');

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    router.push(q ? `/photos?q=${encodeURIComponent(q)}` : '/photos');
  };

  return (
    <header className="sticky top-0 z-50 hidden border-b border-surface-border bg-white/95 backdrop-blur md:block">
      <div className="mx-auto flex max-w-[1440px] items-center gap-8 px-8 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-blue-light p-1.5">
            <Image
              src="/images/brand/city-logo.png"
              alt="大網白里市 市章"
              width={40}
              height={40}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight">
              <span className="text-brand-blue">BEST OF</span>{' '}
              <span className="text-brand-navy">大網白里市</span>
            </span>
            <span className="block text-[11px] text-brand-navy/50">
              あなたが見つけた、このまちの最高の一枚。
            </span>
          </span>
        </Link>

        <nav className="flex flex-1 items-center gap-7">
          {NAV.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'flex flex-col items-center gap-1 text-xs font-bold transition-colors',
                  active ? 'text-brand-blue' : 'text-brand-navy/70 hover:text-brand-blue'
                )}
              >
                {Icon ? <Icon className="h-5 w-5" strokeWidth={2} /> : <span className="h-5 w-5" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <form onSubmit={onSearch} className="w-64 shrink-0">
          <div className="flex items-center gap-2 rounded-pill border border-surface-border bg-surface-soft px-4 py-2.5 transition focus-within:border-brand-blue focus-within:bg-white">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              type="text"
              placeholder="写真や場所を検索"
              className="w-full bg-transparent text-sm text-brand-navy placeholder:text-brand-navy/40 focus:outline-none"
            />
            <button type="submit" aria-label="検索" className="text-brand-navy/40 hover:text-brand-blue">
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>

        <Link
          href="/post"
          className="flex shrink-0 items-center gap-2 rounded-pill bg-brand-blue px-5 py-2.5 text-sm font-bold text-white shadow-pop transition hover:bg-brand-blue-dark"
        >
          <Camera className="h-4 w-4" />
          写真を投稿する
        </Link>

        <Link
          href="/login"
          className="flex shrink-0 items-center gap-1.5 text-sm font-bold text-brand-navy/70 hover:text-brand-blue"
        >
          <User className="h-5 w-5" />
          ログイン
        </Link>
      </div>
    </header>
  );
}
