import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  moreHref?: string;
}

export default function SectionHeader({ title, moreHref }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-bold text-brand-navy md:text-xl">{title}</h2>
      {moreHref && (
        <Link
          href={moreHref}
          className="flex items-center text-sm font-bold text-brand-blue hover:underline"
        >
          もっと見る
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
