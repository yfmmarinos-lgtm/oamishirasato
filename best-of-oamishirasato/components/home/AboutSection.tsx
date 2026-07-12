import Image from 'next/image';
import { Camera } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden rounded-card bg-gradient-to-br from-brand-blue-light to-white p-6 md:p-10">
      <div className="flex items-start gap-3 md:max-w-xl">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-card">
          <Camera className="h-5 w-5 text-brand-blue" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-brand-navy md:text-xl">BEST OF 大網白里市とは？</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-navy/60">
            このサイトは、大網白里市の魅力をみんなで発見し、共有するためのフォトコンテストサイトです。
            <br className="hidden md:block" />
            あなたの写真が、誰かの「行ってみたい」につながります。
          </p>

          <div className="relative mt-5 inline-block rounded-2xl rounded-bl-none bg-white px-4 py-3 text-xs font-bold text-brand-navy shadow-card md:text-sm">
            九十九里の海からやってきたよ！みんなの投稿、待ってるね🐚
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-end justify-between gap-2 overflow-x-auto">
        {['海', '桜並木', '住宅街', '神社', '公園', '海辺'].map((label, i) => (
          <div key={label} className="flex shrink-0 flex-col items-center gap-1.5 opacity-70">
            <div
              className="h-10 w-10 rounded-full bg-brand-blue/10 md:h-12 md:w-12"
              style={{ opacity: 0.4 + (i % 3) * 0.15 }}
            />
            <span className="text-[10px] text-brand-navy/40">{label}</span>
          </div>
        ))}
      </div>

      {/* イメージキャラクター */}
      <Image
        src="/images/brand/mascot.png"
        alt="大網白里市 イメージキャラクター"
        width={200}
        height={385}
        className="pointer-events-none absolute -right-2 bottom-0 h-40 w-auto object-contain drop-shadow-lg sm:h-48 md:-right-4 md:h-64 lg:right-10"
      />
    </section>
  );
}
