import Image from 'next/image';
import { CalendarDays, MapPin } from 'lucide-react';
import { EventItem } from '@/types';

function formatDate(date: string) {
  const d = new Date(date);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

export default function EventCard({ event }: { event: EventItem }) {
  return (
    <div className="card-hover overflow-hidden rounded-card bg-white shadow-card">
      <div className="relative aspect-[16/9] w-full bg-surface-soft">
        <Image src={event.image} alt={event.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
        <span className="absolute left-3 top-3 rounded-pill bg-white/90 px-3 py-1 text-[11px] font-bold text-brand-blue">
          {event.category}
        </span>
      </div>
      <div className="space-y-2 p-4">
        <h3 className="text-sm font-bold leading-snug text-brand-navy md:text-base">{event.title}</h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-brand-navy/50">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-brand-blue" />
            {formatDate(event.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brand-blue" />
            {event.location}
          </span>
        </div>
        <p className="line-clamp-2 text-xs leading-relaxed text-brand-navy/60">{event.description}</p>
      </div>
    </div>
  );
}
