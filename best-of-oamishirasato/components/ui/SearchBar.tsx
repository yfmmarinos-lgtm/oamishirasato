'use client';

import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';

interface SearchBarProps {
  className?: string;
  placeholder?: string;
}

export default function SearchBar({
  className,
  placeholder = '写真や場所を検索',
}: SearchBarProps) {
  const router = useRouter();
  const [value, setValue] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    router.push(value ? `/photos?q=${encodeURIComponent(value)}` : '/photos');
  };

  return (
    <form onSubmit={onSubmit} className={className}>
      <div className="flex items-center gap-2 rounded-pill border border-surface-border bg-surface-soft px-4 py-2.5 transition focus-within:border-brand-blue focus-within:bg-white">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          type="text"
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-brand-navy placeholder:text-brand-navy/40 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="検索"
          className="text-brand-navy/50 hover:text-brand-blue"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
