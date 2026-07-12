import Link from 'next/link';
import Image from 'next/image';

const LINKS = [
  { href: '/photos', label: 'みんなの写真' },
  { href: '/ranking', label: 'ランキング' },
  { href: '/map', label: 'マップ' },
  { href: '/events', label: 'イベント' },
  { href: '/news', label: 'お知らせ' },
  { href: '/post', label: '写真を投稿する' },
];

export default function Footer() {
  return (
    <footer className="relative mb-16 mt-10 overflow-hidden border-t border-surface-border bg-white md:mb-0">
      <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-light p-1">
                <Image
                  src="/images/brand/city-logo.png"
                  alt="大網白里市 市章"
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="text-base font-extrabold">
                <span className="text-brand-blue">BEST OF</span>{' '}
                <span className="text-brand-navy">大網白里市</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-brand-navy/50">
              あなたが見つけた、このまちの最高の一枚。
              市内で撮影したお気に入りの写真を投稿しよう。
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-brand-navy/70 sm:grid-cols-3">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-brand-blue">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-surface-border pt-6 text-xs leading-relaxed text-brand-navy/40">
          <p>
            本サイトは企画提案用デモサイトです。掲載されている写真・投稿・コメント・ランキングはすべてサンプルデータであり、実際の投稿ではありません。
          </p>
          <p className="mt-2">© 2026 BEST OF 大網白里市（企画提案用デモ）</p>
        </div>
      </div>

      {/* イメージキャラクターがひょっこり顔を出す演出 */}
      <Image
        src="/images/brand/mascot.png"
        alt="大網白里市 イメージキャラクター"
        width={90}
        height={173}
        className="pointer-events-none absolute -right-2 bottom-0 hidden h-24 w-auto object-contain opacity-90 sm:block md:h-28"
      />
    </footer>
  );
}
