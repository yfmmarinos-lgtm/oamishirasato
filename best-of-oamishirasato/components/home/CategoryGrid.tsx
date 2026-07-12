import Link from 'next/link';
import categoriesData from '@/data/categories.json';
import { Category } from '@/types';
import SectionHeader from '@/components/ui/SectionHeader';
import { getCategoryIcon } from '@/components/ui/categoryIcon';
import { getCategoryColorClasses } from '@/components/ui/categoryColor';

const categories = categoriesData as Category[];

export default function CategoryGrid() {
  return (
    <div className="space-y-4">
      <SectionHeader title="カテゴリから探す" moreHref="/photos" />

      {/* モバイル：横スクロール */}
      <div className="scroll-row md:hidden">
        {categories.map((c) => (
          <CategoryItem key={c.slug} category={c} className="w-16 shrink-0" />
        ))}
      </div>

      {/* PC：4列グリッド */}
      <div className="hidden grid-cols-4 gap-x-4 gap-y-5 md:grid lg:grid-cols-5">
        {categories.map((c) => (
          <CategoryItem key={c.slug} category={c} />
        ))}
      </div>
    </div>
  );
}

function CategoryItem({ category, className = '' }: { category: Category; className?: string }) {
  const Icon = getCategoryIcon(category.icon);
  const colors = getCategoryColorClasses(category.color);
  return (
    <Link
      href={`/category/${category.slug}`}
      className={`flex flex-col items-center gap-2 text-center transition hover:-translate-y-0.5 ${className}`}
    >
      <span
        className={`flex h-14 w-14 items-center justify-center rounded-full ${colors.bg} ${colors.text}`}
      >
        <Icon className="h-6 w-6" strokeWidth={2} />
      </span>
      <span className="text-xs font-bold text-brand-navy/80">{category.name}</span>
    </Link>
  );
}
