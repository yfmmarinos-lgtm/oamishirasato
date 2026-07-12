import Image from 'next/image';
import Link from 'next/link';
import { Photo } from '@/types';
import LikeButton from '@/components/photo/LikeButton';
import clsx from 'clsx';

const RANK_BADGE: Record<number, string> = {
  1: 'bg-brand-gold text-white',
  2: 'bg-slate-400 text-white',
  3: 'bg-amber-700 text-white',
};

export default function RankingListItem({ photo, rank }: { photo: Photo; rank: number }) {
  return (
    <Link
      href={`/photos/${photo.id}`}
      className="card-hover flex items-center gap-4 rounded-card bg-white p-3 shadow-card md:p-4"
    >
      <span
        className={clsx(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold md:h-10 md:w-10',
          RANK_BADGE[rank] ?? 'bg-surface-soft text-brand-navy/60'
        )}
      >
        {rank}
      </span>

      <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-soft md:h-20 md:w-28">
        <Image src={photo.image} alt={photo.title} fill sizes="112px" className="object-cover" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold text-brand-navy md:text-base">{photo.title}</span>
        <span className="block truncate text-xs text-brand-navy/50">
          by {photo.userName} ・ {photo.location}
        </span>
      </span>

      <LikeButton initialLikes={photo.likes} className="shrink-0" />
    </Link>
  );
}
