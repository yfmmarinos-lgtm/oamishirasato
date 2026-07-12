import Link from 'next/link';
import Image from 'next/image';
import { Photo } from '@/types';
import LikeButton from './LikeButton';

interface PhotoCardProps {
  photo: Photo;
  rank?: number;
  showMeta?: boolean;
  priority?: boolean;
}

const RANK_STYLE: Record<number, string> = {
  1: 'bg-brand-gold text-white',
  2: 'bg-slate-400 text-white',
  3: 'bg-amber-700 text-white',
};

export default function PhotoCard({ photo, rank, showMeta = true, priority = false }: PhotoCardProps) {
  return (
    <Link
      href={`/photos/${photo.id}`}
      className="card-hover group block overflow-hidden rounded-card bg-white shadow-card"
    >
      <div className="img-shimmer animate-shimmer relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={photo.image}
          alt={photo.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {rank && (
          <span
            className={`absolute left-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold shadow ${
              RANK_STYLE[rank] ?? 'bg-white text-brand-navy'
            }`}
          >
            {rank}
          </span>
        )}
      </div>
      {showMeta && (
        <div className="p-3">
          <p className="truncate text-sm font-bold text-brand-navy">{photo.title}</p>
          <div className="mt-1.5 flex items-center justify-between">
            <span className="truncate text-xs text-brand-navy/50">by {photo.userName}</span>
            <LikeButton initialLikes={photo.likes} size="sm" />
          </div>
        </div>
      )}
    </Link>
  );
}
