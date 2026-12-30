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
    <section id="events" aria-labelledby="events-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9900]">
                03 / Featured Events
              </p>
              <h2
                id="events-heading"
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Sessions built for laptops open,{' '}
                <span className="text-slate-400">not just slides.</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter events by status"
              className="flex shrink-0 items-center gap-1 overflow-x-auto no-scrollbar border-b border-slate-800"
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
                      selected ? 'text-[#FFB84D]' : 'text-slate-400 hover:text-slate-100'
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
            className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleEvents.map((event) => (
              <article
                key={event.id}
                className="builder-card builder-card-hover overflow-hidden rounded-2xl flex flex-col"
              >
                {/* Thumbnail visual */}
                <div
                  className={`relative h-36 bg-gradient-to-br ${event.bannerGradient} border-b border-slate-800/80 p-4 flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-slate-950/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-200 backdrop-blur-sm">
                      {event.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        event.status === 'upcoming'
                          ? 'border border-amber-400/40 bg-amber-500/20 text-amber-200'
                          : 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-slate-200/90 flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-[#FF9900]" aria-hidden="true" />
                    {event.date}
                  </p>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-5 gap-5">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-lg font-semibold leading-snug text-white">
                      {event.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">{event.description}</p>
                    <p className="flex items-center gap-1.5 text-xs text-slate-400 pt-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                      {event.location}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onViewEvent(event)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800"
                    >
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {event.status === 'upcoming' && (
                      <button
                        type="button"
                        onClick={() => onRegisterEvent(event)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FF9900] px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-[#FFB84D]"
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
