'use client';

import { FormEvent } from 'react';
import Link from 'next/link';
import { Camera, LogIn } from 'lucide-react';
import { useUI } from '@/components/ui/UIProvider';
import Button from '@/components/ui/Button';

export default function LoginPage() {
  const { showModal } = useUI();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    showModal('ログイン', 'このデモではログイン機能は実装していません。');
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-10 md:px-8">
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue-light">
          <Camera className="h-7 w-7 text-brand-blue" />
        </span>
        <h1 className="text-xl font-bold text-brand-navy">
          <span className="text-brand-blue">BEST OF</span> 大網白里市
        </h1>
        <p className="text-sm text-brand-navy/50">ログインして写真投稿やいいねを楽しもう</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 rounded-card bg-white p-6 shadow-card md:p-7">
        <div>
          <label className="mb-2 block text-sm font-bold text-brand-navy">メールアドレス</label>
          <input
            type="email"
            placeholder="example@oamishirasato.jp"
            className="w-full rounded-2xl border border-surface-border bg-white px-4 py-3 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-bold text-brand-navy">パスワード</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full rounded-2xl border border-surface-border bg-white px-4 py-3 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>

        <Button type="submit" fullWidth size="lg" icon={<LogIn className="h-5 w-5" />}>
          ログイン
        </Button>

        <p className="text-center text-xs text-brand-navy/40">
          アカウントをお持ちでない方も、このデモでは自由にご覧いただけます。
        </p>
      </form>

      <Link href="/" className="mt-6 text-center text-sm font-bold text-brand-blue hover:underline">
        トップページに戻る
      </Link>
    </div>
  );
}
