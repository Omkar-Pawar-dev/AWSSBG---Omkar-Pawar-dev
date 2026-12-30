import { ArrowUpRight, HandHelping, Instagram, MessageCircle, Users } from 'lucide-react';
import { Reveal } from './Reveal';

interface CommunityCtaProps {
  onOpenJoin: (intent?: 'join' | 'volunteer' | 'membership') => void;
}

export function CommunityCta({ onOpenJoin }: CommunityCtaProps) {
  const actions = [
    {
      id: 'whatsapp',
      title: 'Join WhatsApp Community',
      description: 'Get workshop drops, study-jam reminders, and direct builder help.',
      icon: MessageCircle,
      accent: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
      cta: 'Request Invite',
      intent: 'join' as const,
    },
    {
      id: 'instagram',
      title: 'Follow Instagram',
      description: 'Event reels, project demos, behind-the-scenes sprints, and highlights.',
      icon: Instagram,
      accent: 'text-pink-300 border-pink-500/30 bg-pink-500/10',
      cta: 'Preview Handle',
      intent: 'join' as const,
    },
    {
      id: 'membership',
      title: 'Explore Membership',
      description: 'No prior cloud experience needed — just curiosity and willingness to build.',
      icon: Users,
      accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
      cta: 'View Benefits',
      intent: 'membership' as const,
    },
    {
      id: 'volunteer',
      title: 'Become a Volunteer',
      description: 'Help run labs, design visuals, mentor juniors, or maintain chapter repos.',
      icon: HandHelping,
      accent: 'text-sky-300 border-sky-500/30 bg-sky-500/10',
      cta: 'Raise Your Hand',
      intent: 'volunteer' as const,
    },
  ];

  return (
    <section id="join" aria-labelledby="join-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-amber-500/25 bg-gradient-to-br from-[#0F172A] via-[#0B1221] to-[#131C30] p-8 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#FF9900]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#38BDF8]/12 blur-3xl"
            />

            <div className="relative max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9900]">
                07 / Join The Guild
              </p>
              <h2
                id="join-heading"
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Ready to stop watching tutorials and start shipping?
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Pick how you want to plug into the founding cohort at RMDSTIC, Pune.
              </p>
            </div>

            <div className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {actions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => onOpenJoin(action.intent)}
                    className="group cursor-pointer rounded-2xl border border-slate-700/75 bg-slate-950/60 p-5 text-left transition-all hover:border-amber-500/50 hover:bg-slate-900/90 hover:-translate-y-0.5 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${action.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {action.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-400">{action.description}</p>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FFB84D] group-hover:text-amber-300">
                      {action.cta}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
