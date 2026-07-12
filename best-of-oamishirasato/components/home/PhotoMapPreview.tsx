import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Map as MapIcon } from 'lucide-react';
import photosData from '@/data/photos.json';
import { Photo } from '@/types';
import DummyMapBackground from '@/components/map/DummyMapBackground';
import { projectToMap } from '@/components/map/projectToMap';

const photos = photosData as Photo[];
const PIN_IDS = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p8', 'p9', 'p11'];
const FLOAT_IDS = ['p2', 'p1', 'p4'];

export default function PhotoMapPreview() {
  const pins = PIN_IDS.map((id) => photos.find((p) => p.id === id)!).filter(Boolean);
  const floats = FLOAT_IDS.map((id) => photos.find((p) => p.id === id)!).filter(Boolean);

  return (
    <div className="overflow-hidden rounded-card bg-white shadow-card md:flex md:items-stretch">
      <div className="flex flex-col justify-center gap-3 p-6 md:w-72 md:shrink-0 md:p-8">
        <h2 className="text-lg font-bold text-brand-navy md:text-xl">みんなの写真マップ</h2>
        <p className="text-sm leading-relaxed text-brand-navy/60">
          大網白里市の魅力を地図で発見しよう！
        </p>
        <Link
          href="/map"
          className="mt-1 inline-flex w-fit items-center gap-2 rounded-pill bg-brand-blue px-5 py-2.5 text-sm font-bold text-white shadow-pop transition hover:bg-brand-blue-dark"
        >
          <MapIcon className="h-4 w-4" />
          マップを見る
        </Link>
      </div>

      <div className="relative h-56 w-full overflow-hidden md:h-auto md:min-h-[260px] md:flex-1">
        <DummyMapBackground />

        <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-pill bg-white/90 px-2.5 py-1 text-[11px] font-bold text-brand-navy shadow-card backdrop-blur">
          <MapPin className="h-3 w-3 text-brand-blue" />
          大網白里市
        </div>

        {pins.map((p) => {
          const pos = projectToMap(p.lat, p.lng);
          return (
            <span
              key={p.id}
              style={pos}
              className="absolute -translate-x-1/2 -translate-y-full text-brand-blue drop-shadow"
            >
              <MapPin className="h-6 w-6" fill="white" strokeWidth={2} />
            </span>
          );
        })}

        {floats.map((p, i) => {
          const pos = projectToMap(p.lat, p.lng);
          return (
            <Link
              key={p.id}
              href={`/photos/${p.id}`}
              style={pos}
              className="absolute hidden -translate-x-1/2 -translate-y-[135%] flex-col items-center transition hover:scale-105 sm:flex"
            >
              <span className="relative block h-14 w-20 overflow-hidden rounded-lg border-2 border-white shadow-lg">
                <Image src={p.image} alt={p.title} fill sizes="80px" className="object-cover" />
              </span>
              <span className="mt-1 rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-bold text-brand-navy shadow-sm">
                {p.location}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
