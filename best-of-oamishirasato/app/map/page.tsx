'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, X, Heart } from 'lucide-react';
import clsx from 'clsx';
import photosData from '@/data/photos.json';
import categoriesData from '@/data/categories.json';
import { Photo, Category } from '@/types';
import DummyMapBackground from '@/components/map/DummyMapBackground';
import { projectToMap } from '@/components/map/projectToMap';
import { getCategoryColorClasses } from '@/components/ui/categoryColor';

const photos = photosData as Photo[];
const categories = categoriesData as Category[];

export default function MapPage() {
  const [activeId, setActiveId] = useState<string | null>(photos[0]?.id ?? null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const visible = activeCategory ? photos.filter((p) => p.category === activeCategory) : photos;
  const active = photos.find((p) => p.id === activeId) ?? null;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 md:py-8">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-brand-navy md:text-2xl">みんなの写真マップ</h1>
        <p className="text-xs text-brand-navy/50">ピンをタップすると、その場所で撮影された写真を確認できます</p>
      </div>

      <div className="scroll-row mb-5 pb-1">
        <button
          onClick={() => setActiveCategory(null)}
          className={clsx(
            'shrink-0 rounded-pill border px-4 py-1.5 text-xs font-bold transition',
            activeCategory === null
              ? 'border-brand-blue bg-brand-blue text-white'
              : 'border-surface-border bg-white text-brand-navy/60 hover:border-brand-blue'
          )}
        >
          すべて
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => setActiveCategory(activeCategory === c.slug ? null : c.slug)}
            className={clsx(
              'shrink-0 rounded-pill border px-4 py-1.5 text-xs font-bold transition',
              activeCategory === c.slug
                ? 'border-brand-blue bg-brand-blue text-white'
                : 'border-surface-border bg-white text-brand-navy/60 hover:border-brand-blue'
            )}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <div className="relative h-[420px] overflow-hidden rounded-card shadow-card sm:h-[520px]">
          <DummyMapBackground />

          {/* 「大網白里市」だとひと目でわかるバッジ */}
          <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-pill bg-white/90 px-3 py-1.5 text-xs font-bold text-brand-navy shadow-card backdrop-blur">
            <MapPin className="h-3.5 w-3.5 text-brand-blue" />
            千葉県 大網白里市（イメージ図）
          </div>

          {visible.map((p) => {
            const pos = projectToMap(p.lat, p.lng);
            const isActive = p.id === activeId;
            return (
              <button
                key={p.id}
                style={pos}
                onClick={() => setActiveId(p.id)}
                aria-label={p.title}
                className={clsx(
                  'absolute -translate-x-1/2 -translate-y-full transition-transform',
                  isActive ? 'z-10 scale-125' : 'hover:scale-110'
                )}
              >
                <MapPin
                  className={clsx('h-7 w-7 drop-shadow', isActive ? 'text-red-500' : 'text-brand-blue')}
                  fill="white"
                  strokeWidth={2}
                />
                <span
                  className={clsx(
                    'pointer-events-none absolute left-1/2 top-full mt-0.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5 text-[10px] font-bold shadow-sm',
                    isActive ? 'bg-red-500 text-white' : 'bg-white/95 text-brand-navy'
                  )}
                >
                  {p.location}
                </span>
              </button>
            );
          })}

          {active && (
            <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:w-72">
              <div className="relative flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xl animate-fade-in-up">
                <button
                  onClick={() => setActiveId(null)}
                  aria-label="閉じる"
                  className="absolute right-2 top-2 rounded-full bg-white/80 p-1 text-brand-navy/40 hover:text-brand-navy"
                >
                  <X className="h-4 w-4" />
                </button>
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-surface-soft">
                  <Image src={active.image} alt={active.title} fill sizes="64px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-brand-navy">{active.title}</span>
                  <span className="block truncate text-xs text-brand-navy/50">{active.location}</span>
                  <span className="mt-1 flex items-center gap-1 text-xs font-bold text-red-500">
                    <Heart className="h-3.5 w-3.5" fill="currentColor" />
                    {active.likes.toLocaleString()}
                  </span>
                </span>
                <Link
                  href={`/photos/${active.id}`}
                  className="shrink-0 rounded-pill bg-brand-blue px-3 py-2 text-xs font-bold text-white hover:bg-brand-blue-dark"
                >
                  詳細
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* PC：右側に一覧リスト */}
        <div className="hidden max-h-[520px] flex-col gap-2 overflow-y-auto rounded-card bg-white p-3 shadow-card lg:flex">
          {visible.map((p) => {
            const category = categories.find((c) => c.slug === p.category);
            const colors = category ? getCategoryColorClasses(category.color) : null;
            return (
              <button
                key={p.id}
                onClick={() => setActiveId(p.id)}
                className={clsx(
                  'flex items-center gap-3 rounded-xl p-2 text-left transition hover:bg-surface-soft',
                  activeId === p.id && 'bg-brand-blue-light'
                )}
              >
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-surface-soft">
                  <Image src={p.image} alt={p.title} fill sizes="48px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-bold text-brand-navy">{p.title}</span>
                  <span className="block truncate text-[11px] text-brand-navy/40">{p.location}</span>
                </span>
                {category && colors && (
                  <span className={clsx('h-2 w-2 shrink-0 rounded-full', colors.solid)} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
