import { useState } from 'react';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { FEATURED_EVENTS, type EventItem } from '../data/siteData';
import { Reveal } from './Reveal';

type EventFilter = 'upcoming' | 'past' | 'all';

interface EventsSectionProps {
  onViewEvent: (event: EventItem) => void;
  onRegisterEvent: (event: EventItem) => void;
}

const TABS: { id: EventFilter; label: string }[] = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past' },
  { id: 'all', label: 'All Events' },
];

export function EventsSection({ onViewEvent, onRegisterEvent }: EventsSectionProps) {
  const [filter, setFilter] = useState<EventFilter>('upcoming');

  const visibleEvents =
    filter === 'all'
      ? FEATURED_EVENTS
      : FEATURED_EVENTS.filter((event) => event.status === filter);

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="border-t border-[#3B3B3B] bg-transparent py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="from-left">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF6200]">
                03 / Featured Events
              </p>
              <h2
                id="events-heading"
                className="font-mono text-2xl font-normal tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl"
              >
                Sessions built for laptops open,{' '}
                <span className="text-[#A3A3A3]">not just slides.</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter events by status"
              className="flex shrink-0 items-center gap-1 overflow-x-auto no-scrollbar border-b border-[#3B3B3B]"
            >
              {TABS.map((tab) => {
                const selected = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`events-tab-${tab.id}`}
                    aria-selected={selected}
                    onClick={() => setFilter(tab.id)}
                    className={`sbg-tab shrink-0 cursor-pointer px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                      selected ? 'text-white' : 'text-[#A3A3A3] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`events-tab-${filter}`}
            className="mt-10 grid gap-px bg-[#3B3B3B] border border-[#3B3B3B] md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleEvents.map((event) => (
              <article
                key={event.id}
                className="bg-[#080808] transition-colors hover:bg-[#121212] flex flex-col"
              >
                {/* Thumbnail visual */}
                <div
                  className={`relative h-32 bg-gradient-to-br ${event.bannerGradient} border-b border-[#3B3B3B] p-4 flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-[#242424] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#F9F9F9]">
                      {event.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
                        event.status === 'upcoming'
                          ? 'bg-[#FF6200] text-[#080808]'
                          : 'bg-[#242424] text-[#34D399]'
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-[#F9F9F9] flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-[#FF6200]" aria-hidden="true" />
                    {event.date}
                  </p>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-5 gap-5">
                  <div className="space-y-2">
                    <h3 className="font-mono text-lg font-normal leading-snug text-white">
                      {event.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A3A3A3]">{event.description}</p>
                    <p className="flex items-center gap-1.5 font-mono text-xs text-[#737373] pt-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {event.location}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onViewEvent(event)}
                      className="inline-flex cursor-pointer items-center gap-1.5 border border-[#3B3B3B] bg-[#080808] px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:border-white"
                    >
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {event.status === 'upcoming' && (
                      <button
                        type="button"
                        onClick={() => onRegisterEvent(event)}
                        className="inline-flex cursor-pointer items-center gap-1.5 border border-white bg-white px-3.5 py-1.5 text-sm font-medium text-[#080808] transition-colors hover:bg-[#FF6200] hover:border-[#FF6200]"
                      >
                        Register
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
