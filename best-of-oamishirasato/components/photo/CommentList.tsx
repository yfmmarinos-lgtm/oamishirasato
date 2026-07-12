'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';
import { Send } from 'lucide-react';
import commentsData from '@/data/comments.json';
import { Comment } from '@/types';
import { useUI } from '@/components/ui/UIProvider';

const allComments = commentsData as Comment[];

export default function CommentList({ photoId }: { photoId: string }) {
  const { showToast } = useUI();
  const [comments, setComments] = useState(allComments.filter((c) => c.photoId === photoId));
  const [text, setText] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const newComment: Comment = {
      id: `local-${Date.now()}`,
      photoId,
      userName: 'ゲスト',
      userAvatar: 'https://picsum.photos/seed/guest-user/100/100',
      text: text.trim(),
      postedAt: '今',
    };
    setComments((prev) => [...prev, newComment]);
    setText('');
    showToast('コメントを投稿しました', '※企画提案用デモのため保存されません。', 'info');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-bold text-brand-navy">コメント（{comments.length}）</h2>

      <div className="space-y-4">
        {comments.map((c) => (
          <div key={c.id} className="flex gap-3">
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-surface-soft">
              <Image src={c.userAvatar} alt={c.userName} fill sizes="36px" className="object-cover" />
            </span>
            <div className="flex-1 rounded-2xl bg-surface-soft px-4 py-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-navy">{c.userName}</span>
                <span className="text-[10px] text-brand-navy/40">{c.postedAt}</span>
              </div>
              <p className="mt-0.5 text-sm leading-relaxed text-brand-navy/80">{c.text}</p>
            </div>
          </div>
        ))}
        {comments.length === 0 && (
          <p className="text-sm text-brand-navy/40">まだコメントはありません。最初のコメントを投稿してみましょう。</p>
        )}
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-surface-border pt-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          type="text"
          placeholder="コメントを入力..."
          className="w-full rounded-pill border border-surface-border bg-white px-4 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
        />
        <button
          type="submit"
          aria-label="コメントを送信"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white transition hover:bg-brand-blue-dark"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
