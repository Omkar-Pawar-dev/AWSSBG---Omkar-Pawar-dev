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
    <section id="events" aria-labelledby="events-heading" className="border-t border-[#E1E1E1] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0073BB]">
                03 / Featured Events
              </p>
              <h2
                id="events-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl"
              >
                Sessions built for laptops open,{' '}
                <span className="text-[#6B7280]">not just slides.</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter events by status"
              className="flex shrink-0 items-center gap-1 overflow-x-auto no-scrollbar border-b border-[#E1E1E1]"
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
                    className={`sbg-tab shrink-0 cursor-pointer px-4 py-2.5 text-sm font-medium transition-colors ${
                      selected ? 'text-[#0073BB] font-semibold' : 'text-[#6B7280] hover:text-[#080808]'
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
            className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleEvents.map((event) => (
              <article
                key={event.id}
                className="builder-card builder-card-hover overflow-hidden rounded-lg flex flex-col"
              >
                {/* Thumbnail visual */}
                <div
                  className={`relative h-32 bg-gradient-to-br ${event.bannerGradient} border-b border-[#E1E1E1] p-4 flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded border border-[#D1D5DB] bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#374151]">
                      {event.category}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        event.status === 'upcoming'
                          ? 'border border-[#0073BB]/30 bg-[#0073BB]/10 text-[#005A94]'
                          : 'border border-[#0D7A5F]/30 bg-[#EBF7F4] text-[#0D7A5F]'
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <p className="font-mono text-xs font-medium text-[#080808] flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-[#0073BB]" aria-hidden="true" />
                    {event.date}
                  </p>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-5 gap-5">
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-semibold leading-snug text-[#080808]">
                      {event.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B5563]">{event.description}</p>
                    <p className="flex items-center gap-1.5 text-xs text-[#6B7280] pt-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#6B7280]" aria-hidden="true" />
                      {event.location}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onViewEvent(event)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#C5CBD3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#080808] transition-colors hover:border-[#080808] hover:bg-[#F9F9F9]"
                    >
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {event.status === 'upcoming' && (
                      <button
                        type="button"
                        onClick={() => onRegisterEvent(event)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#080808] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0073BB]"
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
