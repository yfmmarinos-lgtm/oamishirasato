import { Bell } from 'lucide-react';
import newsData from '@/data/news.json';
import { NewsItem } from '@/types';
import NewsCard from '@/components/news/NewsCard';

const news = newsData as NewsItem[];

export default function NewsPage() {
  const sorted = [...news].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 md:px-8 md:py-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue-light">
          <Bell className="h-5 w-5 text-brand-blue" />
        </span>
        <div>
          <h1 className="text-xl font-bold text-brand-navy md:text-2xl">お知らせ</h1>
          <p className="text-xs text-brand-navy/50">サイトからの重要なお知らせ・更新情報</p>
        </div>
      </div>

      <div className="space-y-3">
        {sorted.map((n, i) => (
          <div key={n.id} className="animate-fade-in-up" style={{ animationDelay: `${(i % 6) * 60}ms` }}>
            <NewsCard news={n} />
          </div>
        ))}
      </div>
    </div>
  );
}
