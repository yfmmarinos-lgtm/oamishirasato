'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Camera, Search, Menu, X, Crown, Images, MapPin, Bell, CalendarDays, User } from 'lucide-react';
import { useState, FormEvent } from 'react';

const MENU_LINKS = [
  { href: '/ranking', label: 'ランキング', icon: Crown },
  { href: '/photos', label: 'みんなの写真', icon: Images },
  { href: '/map', label: 'マップ', icon: MapPin },
  { href: '/news', label: 'お知らせ', icon: Bell },
  { href: '/events', label: 'イベント', icon: CalendarDays },
];

export default function MobileHeader() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    router.push(q ? `/photos?q=${encodeURIComponent(q)}` : '/photos');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-white/95 backdrop-blur md:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-light p-1">
            <Image
              src="/images/brand/city-logo.png"
              alt="大網白里市 市章"
              width={36}
              height={36}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight">
              <span className="text-brand-blue">BEST OF</span>
            </span>
            <span className="-mt-0.5 block text-sm font-extrabold text-brand-navy">大網白里市</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="検索"
            className="flex flex-col items-center gap-0.5 text-brand-navy/70"
          >
            <Search className="h-5 w-5" />
            <span className="text-[10px] font-bold">検索</span>
          </button>
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="メニュー"
            className="flex flex-col items-center gap-0.5 text-brand-navy/70"
          >
            <Menu className="h-5 w-5" />
            <span className="text-[10px] font-bold">メニュー</span>
          </button>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={onSearch} className="border-t border-surface-border px-4 py-3 animate-fade-in">
          <div className="flex items-center gap-2 rounded-pill border border-surface-border bg-surface-soft px-4 py-2.5">
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              type="text"
              placeholder="写真や場所を検索"
              className="w-full bg-transparent text-sm text-brand-navy placeholder:text-brand-navy/40 focus:outline-none"
            />
            <button type="submit" aria-label="検索実行" className="text-brand-navy/40">
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>
      )}

      {menuOpen && (
        <div className="fixed inset-0 z-[90] animate-fade-in bg-brand-navy/40" onClick={() => setMenuOpen(false)}>
          <div
            className="ml-auto flex h-full w-72 max-w-[85%] flex-col bg-white p-5 shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-brand-navy">メニュー</span>
              <button onClick={() => setMenuOpen(false)} aria-label="閉じる" className="p-1 text-brand-navy/50">
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-1">
              {MENU_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-brand-navy hover:bg-surface-soft"
                >
                  <item.icon className="h-5 w-5 text-brand-blue" />
                  {item.label}
                </Link>
              ))}
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold text-brand-navy hover:bg-surface-soft"
              >
                <User className="h-5 w-5 text-brand-blue" />
                ログイン
              </Link>
            </nav>

            <Link
              href="/post"
              onClick={() => setMenuOpen(false)}
              className="mt-auto flex items-center justify-center gap-2 rounded-pill bg-brand-blue py-3 text-sm font-bold text-white shadow-pop"
            >
              <Camera className="h-4 w-4" />
              写真を投稿する
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
