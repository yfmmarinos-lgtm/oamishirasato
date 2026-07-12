'use client';

import { useMemo, useState } from 'react';
import { Crown } from 'lucide-react';
import clsx from 'clsx';
import photosData from '@/data/photos.json';
import categoriesData from '@/data/categories.json';
import { Photo, Category } from '@/types';
import RankingListItem from '@/components/ranking/RankingListItem';

const photos = photosData as Photo[];
const categories = categoriesData as Category[];

export default function RankingPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const ranked = useMemo(() => {
    const list = activeCategory ? photos.filter((p) => p.category === activeCategory) : photos;
    return [...list].sort((a, b) => b.likes - a.likes);
  }, [activeCategory]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:px-8 md:py-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/15">
          <Crown className="h-5 w-5 text-brand-gold" fill="currentColor" />
        </span>
        <div>
          <h1 className="text-xl font-bold text-brand-navy md:text-2xl">ランキング</h1>
          <p className="text-xs text-brand-navy/50">みんなの「いいね！」で決まる人気ランキング</p>
        </div>
      </div>

      <div className="scroll-row mb-6 pb-1">
        <button
          onClick={() => setActiveCategory(null)}
          className={clsx(
            'shrink-0 rounded-pill border px-4 py-1.5 text-xs font-bold transition',
            activeCategory === null
              ? 'border-brand-blue bg-brand-blue text-white'
              : 'border-surface-border bg-white text-brand-navy/60 hover:border-brand-blue'
          )}
        >
          総合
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

      <div className="space-y-3">
        {ranked.map((photo, i) => (
          <div key={photo.id} className="animate-fade-in-up" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
            <RankingListItem photo={photo} rank={i + 1} />
          </div>
        ))}
      </div>
    </div>
  );
}
