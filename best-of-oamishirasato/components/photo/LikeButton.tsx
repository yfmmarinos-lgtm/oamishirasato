'use client';

import { Heart } from 'lucide-react';
import { useState, MouseEvent } from 'react';
import clsx from 'clsx';

interface LikeButtonProps {
  initialLikes: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function LikeButton({ initialLikes, size = 'md', className }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [pop, setPop] = useState(false);

  const onClick = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
    setPop(true);
    setTimeout(() => setPop(false), 350);
  };

  return (
    <button
      onClick={onClick}
      aria-pressed={liked}
      aria-label="いいね"
      className={clsx(
        'flex items-center gap-1.5 font-bold transition-colors',
        liked ? 'text-red-500' : 'text-brand-navy/60 hover:text-red-400',
        {
          'text-xs': size === 'sm',
          'text-sm': size === 'md',
          'text-base': size === 'lg',
        },
        className
      )}
    >
      <Heart
        className={clsx(
          {
            'h-3.5 w-3.5': size === 'sm',
            'h-4 w-4': size === 'md',
            'h-5 w-5': size === 'lg',
          },
          pop && 'animate-scale-pop'
        )}
        fill={liked ? 'currentColor' : 'none'}
        strokeWidth={2}
      />
      {likes.toLocaleString()}
    </button>
  );
}
