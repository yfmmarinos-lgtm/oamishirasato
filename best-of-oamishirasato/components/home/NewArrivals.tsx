import Image from 'next/image';
import Link from 'next/link';
import photosData from '@/data/photos.json';
import { Photo } from '@/types';
import SectionHeader from '@/components/ui/SectionHeader';

const photos = photosData as Photo[];

export default function NewArrivals() {
  const latest = [...photos]
    .sort((a, b) => (a.postedAt < b.postedAt ? 1 : -1))
    .slice(0, 6);

  return (
    <div className="space-y-4">
      <SectionHeader title="新着写真" moreHref="/photos" />

      {/* モバイル：横スクロール */}
      <div className="scroll-row md:hidden">
        {latest.slice(0, 4).map((p) => (
          <Thumb key={p.id} photo={p} className="w-32 shrink-0" />
        ))}
      </div>

      {/* PC：3x2グリッド */}
      <div className="hidden grid-cols-3 gap-3 md:grid">
        {latest.map((p) => (
          <Thumb key={p.id} photo={p} />
        ))}
      </div>
    </div>
  );
}

function Thumb({ photo, className = '' }: { photo: Photo; className?: string }) {
  return (
    <Link
      href={`/photos/${photo.id}`}
      className={`card-hover img-shimmer group relative block aspect-square overflow-hidden rounded-card shadow-card ${className}`}
    >
      <Image
        src={photo.image}
        alt={photo.title}
        fill
        sizes="(max-width: 768px) 128px, 20vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </Link>
  );
}
