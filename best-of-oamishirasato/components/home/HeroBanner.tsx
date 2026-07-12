'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Camera, Crown, Heart } from 'lucide-react';
import clsx from 'clsx';
import photosData from '@/data/photos.json';
import { Photo } from '@/types';

const photos = photosData as Photo[];
const SLIDE_IDS = ['p1', 'p2', 'p8', 'p4'];
const slides = SLIDE_IDS.map((id) => photos.find((p) => p.id === id)!).filter(Boolean);
const weeklyBest = photos.find((p) => p.id === 'p1')!;

export default function HeroBanner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden bg-brand-navy md:mx-8 md:mt-6 md:rounded-card">
      <div className="relative h-[420px] w-full sm:h-[460px] md:h-[520px]">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={clsx(
              'absolute inset-0 transition-opacity duration-[1200ms] ease-out',
              i === index ? 'opacity-100' : 'opacity-0'
            )}
          >
            <Image
              src={s.image}
              alt={s.title}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent md:bg-gradient-to-r md:from-brand-navy/70 md:via-brand-navy/20 md:to-transparent" />

        {/* キャッチコピー・投稿ボタン */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 md:max-w-xl md:p-12">
          <h1 className="animate-fade-in-up text-2xl font-extrabold leading-tight text-white drop-shadow sm:text-3xl md:text-[2.5rem]">
            あなたの一枚が、
            <br />
            大網白里市の宝物になる。
          </h1>
          <p
            className="animate-fade-in-up text-xs leading-relaxed text-white/85 sm:text-sm"
            style={{ animationDelay: '120ms' }}
          >
            市内で撮影したお気に入りの写真を投稿して、
            <br className="hidden sm:block" />
            みんなの「いいね！」でランキングを競おう！
          </p>
          <div className="animate-fade-in-up" style={{ animationDelay: '220ms' }}>
            <Link
              href="/post"
              className="inline-flex items-center gap-2 rounded-pill bg-white px-6 py-3 text-sm font-bold text-brand-blue shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <Camera className="h-4 w-4" />
              写真を投稿する
            </Link>
          </div>
        </div>

        {/* スライドドット */}
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 md:left-auto md:right-8 md:translate-x-0">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIndex(i)}
              aria-label={`スライド${i + 1}`}
              className={clsx(
                'h-1.5 rounded-full transition-all',
                i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/40'
              )}
            />
          ))}
        </div>

        {/* 今週の1枚バッジ（モバイル・タブレット：右上に小さく表示） */}
        <div className="absolute right-4 top-4 lg:hidden">
          <Link
            href={`/photos/${weeklyBest.id}`}
            className="flex h-28 w-28 flex-col items-center justify-center gap-0.5 rounded-full bg-white p-3 text-center shadow-2xl transition active:scale-95 sm:h-32 sm:w-32"
          >
            <Crown className="h-4 w-4 text-brand-gold" fill="currentColor" />
            <span className="text-[9px] font-bold text-brand-navy/50">今週の1枚</span>
            <span className="text-[10px] font-extrabold leading-tight text-brand-navy line-clamp-1">
              {weeklyBest.title}
            </span>
            <span className="text-[9px] text-brand-navy/50">by {weeklyBest.userName}</span>
            <span className="mt-0.5 flex items-center gap-0.5 text-[10px] font-bold text-red-500">
              <Heart className="h-3 w-3" fill="currentColor" />
              {weeklyBest.likes.toLocaleString()}
            </span>
          </Link>
        </div>

        {/* 今週の1枚バッジ（PCのみ：右側にポラロイド風カード） */}
        <div className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 items-center gap-6 lg:flex">
          <WeeklyBestBadge />
          <Link
            href={`/photos/${weeklyBest.id}`}
            className="pointer-events-auto w-72 rotate-3 rounded-lg bg-white p-3 pb-8 shadow-2xl transition hover:rotate-0 hover:scale-[1.02]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded">
              <Image src={weeklyBest.image} alt={weeklyBest.title} fill sizes="288px" className="object-cover" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function WeeklyBestBadge() {
  return (
    <Link
      href={`/photos/${weeklyBest.id}`}
      className="pointer-events-auto flex h-40 w-40 shrink-0 flex-col items-center justify-center gap-1 rounded-full bg-white p-4 text-center shadow-2xl transition hover:scale-105"
    >
      <Crown className="h-5 w-5 text-brand-gold" fill="currentColor" />
      <span className="mt-1 text-[11px] font-bold text-brand-navy/50">今週の1枚</span>
      <span className="text-xs font-extrabold leading-tight text-brand-navy">{weeklyBest.title}</span>
      <span className="text-[11px] text-brand-navy/50">by {weeklyBest.userName}</span>
      <span className="mt-1 flex items-center gap-1 text-xs font-bold text-red-500">
        <Heart className="h-3.5 w-3.5" fill="currentColor" />
        {weeklyBest.likes.toLocaleString()}
      </span>
    </Link>
  );
}
