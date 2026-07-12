import { CalendarDays } from 'lucide-react';
import eventsData from '@/data/events.json';
import { EventItem } from '@/types';
import EventCard from '@/components/event/EventCard';

const events = eventsData as EventItem[];

export default function EventsPage() {
  const sorted = [...events].sort((a, b) => (a.date < b.date ? -1 : 1));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 md:px-8 md:py-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue-light">
          <CalendarDays className="h-5 w-5 text-brand-blue" />
        </span>
        <div>
          <h1 className="text-xl font-bold text-brand-navy md:text-2xl">イベント</h1>
          <p className="text-xs text-brand-navy/50">大網白里市内で開催されるイベント情報</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((e, i) => (
          <div key={e.id} className="animate-fade-in-up" style={{ animationDelay: `${(i % 6) * 60}ms` }}>
            <EventCard event={e} />
          </div>
        ))}
      </div>
    </div>
  );
}
