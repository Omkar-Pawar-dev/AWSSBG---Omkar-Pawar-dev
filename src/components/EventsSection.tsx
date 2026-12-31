import { useState } from 'react';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { FEATURED_EVENTS, type EventItem } from '../data/siteData';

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
      className="bg-paper-mint border-y-2 border-[#080808] py-20 text-[#080808] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="inline-block bg-[#080808] px-2 py-0.5 font-mono text-xs uppercase tracking-[0.2em] text-[#34D399]">
              03 / Featured Events
            </p>
            <h2
              id="events-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-[#080808] sm:text-4xl"
            >
              Sessions built for laptops open,{' '}
              <span className="text-[#40524C]">not just slides.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter events by status"
            className="flex shrink-0 items-center gap-1 overflow-x-auto no-scrollbar border-b border-[#080808]/25"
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
                  className={`sbg-tab shrink-0 cursor-pointer px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                    selected ? 'text-[#080808]' : 'text-[#40524C] hover:text-[#080808]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Boarding-Pass Ticket Rows */}
        <div
          role="tabpanel"
          aria-labelledby={`events-tab-${filter}`}
          className="mt-10 space-y-4"
        >
          {visibleEvents.map((event, idx) => {
            const isUpcoming = event.status === 'upcoming';
            return (
              <article
                key={event.id}
                className="sbg-tile grid border border-[#080808] bg-[#080808] text-[#F9F9F9] shadow-[5px_5px_0_0_#080808] md:grid-cols-12"
              >
                {/* Left Stub Column */}
                <div
                  className={`sbg-pass-stub-divider flex flex-col justify-between gap-3 bg-gradient-to-br ${event.bannerGradient} p-5 md:col-span-3`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                      Pass {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        isUpcoming
                          ? 'bg-[#FF6200] text-[#080808]'
                          : 'bg-[#34D399] text-[#080808]'
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#FF6200]">
                      {event.category}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-sm text-white">
                      <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#FF6200]" aria-hidden="true" />
                      {event.date}
                    </p>
                  </div>
                </div>

                {/* Middle Main Info */}
                <div className="flex flex-col justify-center gap-2 p-5 md:col-span-6 md:px-7">
                  <h3 className="font-mono text-xl font-normal leading-snug text-white">
                    {event.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A3A3A3]">{event.description}</p>
                  <p className="flex items-center gap-1.5 pt-1 font-mono text-xs text-[#737373]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {event.location} • {event.time}
                  </p>
                </div>

                {/* Right Action Column */}
                <div className="flex flex-wrap items-center gap-2.5 border-t border-[#242424] p-5 md:col-span-3 md:flex-col md:items-stretch md:justify-center md:border-l md:border-t-0">
                  {isUpcoming && (
                    <button
                      type="button"
                      onClick={() => onRegisterEvent(event)}
                      className="inline-flex cursor-pointer items-center justify-center gap-1.5 border border-white bg-white px-4 py-2 text-sm font-medium text-[#080808] transition-colors hover:border-[#FF6200] hover:bg-[#FF6200]"
                    >
                      Register
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onViewEvent(event)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 border border-[#3B3B3B] bg-[#080808] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white"
                  >
                    View Details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
