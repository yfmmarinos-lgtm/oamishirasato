import photosData from '@/data/photos.json';
import { Photo } from '@/types';
import PhotoCard from '@/components/photo/PhotoCard';
import SectionHeader from '@/components/ui/SectionHeader';

const photos = photosData as Photo[];

export default function RankingTop3() {
  const top3 = photos
    .filter((p) => p.rank)
    .sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99))
    .slice(0, 3);

  return (
    <div className="space-y-4">
      <SectionHeader title="総合ランキング TOP3" moreHref="/ranking" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {top3.map((photo) => (
          <PhotoCard key={photo.id} photo={photo} rank={photo.rank} />
        ))}
      </div>
    </div>
  );
}
