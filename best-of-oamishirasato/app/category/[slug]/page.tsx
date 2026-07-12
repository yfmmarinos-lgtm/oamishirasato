import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import photosData from '@/data/photos.json';
import categoriesData from '@/data/categories.json';
import { Photo, Category } from '@/types';
import PhotoGrid from '@/components/photo/PhotoGrid';
import { getCategoryIcon } from '@/components/ui/categoryIcon';
import { getCategoryColorClasses } from '@/components/ui/categoryColor';

const photos = photosData as Photo[];
const categories = categoriesData as Category[];

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories.find((c) => c.slug === params.slug);
  if (!category) notFound();

  const list = photos.filter((p) => p.category === category.slug);
  const Icon = getCategoryIcon(category.icon);
  const colors = getCategoryColorClasses(category.color);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 md:py-8">
      <Link
        href="/photos"
        className="mb-4 inline-flex items-center gap-1 text-sm font-bold text-brand-navy/50 hover:text-brand-blue"
      >
        <ChevronLeft className="h-4 w-4" />
        写真一覧に戻る
      </Link>

      <div className="mb-6 flex items-center gap-3">
        <span className={`flex h-12 w-12 items-center justify-center rounded-full ${colors.bg} ${colors.text}`}>
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-xl font-bold text-brand-navy md:text-2xl">{category.name}</h1>
          <p className="text-xs text-brand-navy/50">{list.length}件の写真</p>
        </div>
      </div>

      <PhotoGrid photos={list} />
    </div>
  );
}
