import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Calendar, ChevronLeft } from 'lucide-react';
import photosData from '@/data/photos.json';
import categoriesData from '@/data/categories.json';
import { Photo, Category } from '@/types';
import LikeButton from '@/components/photo/LikeButton';
import CommentList from '@/components/photo/CommentList';
import PhotoGrid from '@/components/photo/PhotoGrid';
import { getCategoryColorClasses } from '@/components/ui/categoryColor';
import { getCategoryIcon } from '@/components/ui/categoryIcon';

const photos = photosData as Photo[];
const categories = categoriesData as Category[];

export function generateStaticParams() {
  return photos.map((p) => ({ id: p.id }));
}

export default function PhotoDetailPage({ params }: { params: { id: string } }) {
  const photo = photos.find((p) => p.id === params.id);
  if (!photo) notFound();

  const category = categories.find((c) => c.slug === photo.category);
  const CategoryIcon = category ? getCategoryIcon(category.icon) : null;
  const colors = category ? getCategoryColorClasses(category.color) : null;
  const related = photos.filter((p) => p.category === photo.category && p.id !== photo.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-8 md:py-8">
      <Link
        href="/photos"
        className="mb-4 inline-flex items-center gap-1 text-sm font-bold text-brand-navy/50 hover:text-brand-blue"
      >
        <ChevronLeft className="h-4 w-4" />
        写真一覧に戻る
      </Link>

      <div className="overflow-hidden rounded-card bg-white shadow-card md:grid md:grid-cols-5">
        <div className="img-shimmer relative aspect-[4/3] w-full md:col-span-3 md:aspect-auto">
          <Image
            src={photo.image}
            alt={photo.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-5 p-5 md:col-span-2 md:p-7">
          <div className="flex items-start justify-between gap-3">
            {category && CategoryIcon && colors && (
              <span
                className={`flex items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-bold ${colors.bg} ${colors.text}`}
              >
                <CategoryIcon className="h-3.5 w-3.5" />
                {category.name}
              </span>
            )}
            <LikeButton initialLikes={photo.likes} size="lg" />
          </div>

          <h1 className="text-xl font-bold leading-snug text-brand-navy md:text-2xl">{photo.title}</h1>

          <Link href="#" className="flex items-center gap-2.5">
            <span className="relative h-10 w-10 overflow-hidden rounded-full bg-surface-soft">
              <Image src={photo.userAvatar} alt={photo.userName} fill sizes="40px" className="object-cover" />
            </span>
            <span>
              <span className="block text-sm font-bold text-brand-navy">{photo.userName}</span>
              <span className="block text-xs text-brand-navy/40">投稿者</span>
            </span>
          </Link>

          <p className="text-sm leading-relaxed text-brand-navy/70">{photo.description}</p>

          <div className="space-y-2 rounded-2xl bg-surface-soft p-4 text-sm text-brand-navy/60">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-blue" />
              {photo.location}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-brand-blue" />
              {photo.postedAt}
            </div>
          </div>

          <div className="border-t border-surface-border pt-5">
            <CommentList photoId={photo.id} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-10 space-y-4">
          <h2 className="text-lg font-bold text-brand-navy">同じカテゴリの写真</h2>
          <PhotoGrid photos={related} />
        </div>
      )}
    </div>
  );
}
