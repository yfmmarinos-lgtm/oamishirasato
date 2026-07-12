import { Photo } from '@/types';
import PhotoCard from './PhotoCard';

interface PhotoGridProps {
  photos: Photo[];
  columns?: 'grid2' | 'grid3' | 'grid4';
}

const COLS: Record<string, string> = {
  grid2: 'grid-cols-2',
  grid3: 'grid-cols-2 sm:grid-cols-3',
  grid4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
};

export default function PhotoGrid({ photos, columns = 'grid4' }: PhotoGridProps) {
  if (photos.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-surface-border bg-white py-16 text-center">
        <p className="text-sm text-brand-navy/50">該当する写真が見つかりませんでした。</p>
      </div>
    );
  }

  return (
    <div className={`grid gap-3 md:gap-4 ${COLS[columns]}`}>
      {photos.map((photo, i) => (
        <div key={photo.id} className="animate-fade-in-up" style={{ animationDelay: `${(i % 8) * 40}ms` }}>
          <PhotoCard photo={photo} />
        </div>
      ))}
    </div>
  );
}
