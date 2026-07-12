'use client';

import { useRef, useState, FormEvent, ChangeEvent } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Camera, ImagePlus, X } from 'lucide-react';
import categoriesData from '@/data/categories.json';
import { Category } from '@/types';
import { useUI } from '@/components/ui/UIProvider';
import Button from '@/components/ui/Button';
import { getCategoryIcon } from '@/components/ui/categoryIcon';
import clsx from 'clsx';

const categories = categoriesData as Category[];

export default function UploadForm() {
  const { showToast } = useUI();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>('sea');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('タイトルを入力してください', undefined, 'info');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      showToast('投稿ありがとうございました。', '※企画提案用デモのため保存されません。');
      setTitle('');
      setLocation('');
      setDescription('');
      setPreview(null);
      router.push('/');
    }, 700);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* 画像アップロード */}
      <div>
        <label className="mb-2 block text-sm font-bold text-brand-navy">写真</label>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={onFileChange}
          className="hidden"
        />
        {preview ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card bg-surface-soft">
            <Image src={preview} alt="プレビュー" fill className="object-cover" />
            <button
              type="button"
              onClick={() => setPreview(null)}
              aria-label="画像を削除"
              className="absolute right-3 top-3 rounded-full bg-brand-navy/60 p-1.5 text-white hover:bg-brand-navy/80"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-card border-2 border-dashed border-surface-border bg-white text-brand-navy/40 transition hover:border-brand-blue hover:text-brand-blue"
          >
            <ImagePlus className="h-8 w-8" />
            <span className="text-sm font-bold">タップして写真を選択</span>
            <span className="text-xs">JPG・PNG（デモのため保存はされません）</span>
          </button>
        )}
      </div>

      {/* タイトル */}
      <div>
        <label className="mb-2 block text-sm font-bold text-brand-navy">タイトル</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="例：白里海岸の朝日"
          className="w-full rounded-2xl border border-surface-border bg-white px-4 py-3 text-sm focus:border-brand-blue focus:outline-none"
        />
      </div>

      {/* カテゴリ */}
      <div>
        <label className="mb-2 block text-sm font-bold text-brand-navy">カテゴリ</label>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const Icon = getCategoryIcon(c.icon);
            const active = category === c.slug;
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCategory(c.slug)}
                className={clsx(
                  'flex items-center gap-1.5 rounded-pill border px-4 py-2 text-xs font-bold transition',
                  active
                    ? 'border-brand-blue bg-brand-blue text-white'
                    : 'border-surface-border bg-white text-brand-navy/60 hover:border-brand-blue'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* 撮影場所 */}
      <div>
        <label className="mb-2 block text-sm font-bold text-brand-navy">撮影場所</label>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          type="text"
          placeholder="例：白里海岸"
          className="w-full rounded-2xl border border-surface-border bg-white px-4 py-3 text-sm focus:border-brand-blue focus:outline-none"
        />
      </div>

      {/* コメント */}
      <div>
        <label className="mb-2 block text-sm font-bold text-brand-navy">コメント</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          placeholder="撮影エピソードやおすすめポイントを書いてみましょう"
          className="w-full resize-none rounded-2xl border border-surface-border bg-white px-4 py-3 text-sm focus:border-brand-blue focus:outline-none"
        />
      </div>

      <Button type="submit" fullWidth size="lg" icon={<Camera className="h-5 w-5" />} disabled={submitting}>
        {submitting ? '投稿中...' : '写真を投稿する'}
      </Button>
    </form>
  );
}
