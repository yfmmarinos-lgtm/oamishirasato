import { NewsItem } from '@/types';
import clsx from 'clsx';

const CATEGORY_STYLE: Record<string, string> = {
  お知らせ: 'bg-brand-blue-light text-brand-blue',
  メンテナンス: 'bg-red-50 text-red-500',
  イベント: 'bg-category-event/10 text-category-event',
  キャンペーン: 'bg-category-sun/10 text-category-sun',
};

function formatDate(date: string) {
  const d = new Date(date);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
}

export default function NewsCard({ news }: { news: NewsItem }) {
  return (
    <div className="card-hover rounded-card bg-white p-5 shadow-card">
      <div className="flex items-center gap-3">
        <span
          className={clsx(
            'shrink-0 rounded-pill px-3 py-1 text-[11px] font-bold',
            CATEGORY_STYLE[news.category] ?? 'bg-surface-soft text-brand-navy/60'
          )}
        >
          {news.category}
        </span>
        <span className="text-xs text-brand-navy/40">{formatDate(news.date)}</span>
      </div>
      <h3 className="mt-2.5 text-sm font-bold leading-snug text-brand-navy md:text-base">{news.title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-brand-navy/60 md:text-sm">{news.body}</p>
    </div>
  );
}
