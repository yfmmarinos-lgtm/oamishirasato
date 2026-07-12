'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import photosData from '@/data/photos.json';
import categoriesData from '@/data/categories.json';
import { Photo, Category } from '@/types';
import PhotoGrid from '@/components/photo/PhotoGrid';
import { getCategoryIcon } from '@/components/ui/categoryIcon';
import { SlidersHorizontal } from 'lucide-react';
import clsx from 'clsx';

const photos = photosData as Photo[];
const categories = categoriesData as Category[];

type SortKey = 'new' | 'likes';

export default function PhotosPage() {
  return (
    <Suspense fallback={null}>
      <PhotosContent />
    </Suspense>
  );
}

function PhotosContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>('new');

  const filtered = useMemo(() => {
    let list = [...photos];
    if (activeCategory) list = list.filter((p) => p.category === activeCategory);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.userName.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) =>
      sort === 'likes' ? b.likes - a.likes : a.postedAt < b.postedAt ? 1 : -1
    );
    return list;
  }, [query, activeCategory, sort]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 md:py-8">
      <div className="mb-6 flex flex-col gap-1">
        <h1 className="text-xl font-bold text-brand-navy md:text-2xl">みんなの写真</h1>
        <p className="text-sm text-brand-navy/50">
          市内で撮影された {photos.length} 枚の写真が投稿されています
        </p>
      </div>

      {/* 検索 */}
      <div className="mb-5 flex items-center gap-2 rounded-pill border border-surface-border bg-white px-4 py-3 shadow-card">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          placeholder="写真のタイトル・場所・投稿者名で検索"
          className="w-full bg-transparent text-sm text-brand-navy placeholder:text-brand-navy/40 focus:outline-none"
        />
      </div>

      {/* カテゴリチップ */}
      <div className="scroll-row mb-4 pb-1">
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
        {categories.map((c) => {
          const Icon = getCategoryIcon(c.icon);
          const active = activeCategory === c.slug;
          return (
            <button
              key={c.slug}
              onClick={() => setActiveCategory(active ? null : c.slug)}
              className={clsx(
                'flex shrink-0 items-center gap-1.5 rounded-pill border px-4 py-1.5 text-xs font-bold transition',
                active
                  ? 'border-brand-blue bg-brand-blue text-white'
                  : 'border-surface-border bg-white text-brand-navy/60 hover:border-brand-blue'
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {c.name}
            </button>
          );
        })}
      </div>

      {/* 並び替え */}
      <div className="mb-5 flex items-center justify-between">
        <span className="text-xs text-brand-navy/40">{filtered.length}件</span>
        <div className="flex items-center gap-1.5 text-xs">
          <SlidersHorizontal className="h-3.5 w-3.5 text-brand-navy/40" />
          {(
            [
              { key: 'new', label: '新着順' },
              { key: 'likes', label: '人気順' },
            ] as { key: SortKey; label: string }[]
          ).map((s) => (
            <button
              key={s.key}
              onClick={() => setSort(s.key)}
              className={clsx(
                'rounded-pill px-3 py-1 font-bold transition',
                sort === s.key ? 'bg-brand-navy text-white' : 'text-brand-navy/50 hover:bg-surface-soft'
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <PhotoGrid photos={filtered} />
    </div>
  );
}
