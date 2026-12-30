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
      accent: 'text-[#0D7A5F] border-[#0D7A5F]/25 bg-[#EBF7F4]',
      cta: 'Request Invite',
      intent: 'join' as const,
    },
    {
      id: 'instagram',
      title: 'Follow Instagram',
      description: 'Event reels, project demos, behind-the-scenes sprints, and highlights.',
      icon: Instagram,
      accent: 'text-[#B052FF] border-[#B052FF]/25 bg-[#B052FF]/8',
      cta: 'Preview Handle',
      intent: 'join' as const,
    },
    {
      id: 'membership',
      title: 'Explore Membership',
      description: 'No prior cloud experience needed — just curiosity and willingness to build.',
      icon: Users,
      accent: 'text-[#0073BB] border-[#0073BB]/25 bg-[#0073BB]/8',
      cta: 'View Benefits',
      intent: 'membership' as const,
    },
    {
      id: 'volunteer',
      title: 'Become a Volunteer',
      description: 'Help run labs, design visuals, mentor juniors, or maintain chapter repos.',
      icon: HandHelping,
      accent: 'text-[#080808] border-[#080808]/20 bg-[#F3F4F6]',
      cta: 'Raise Your Hand',
      intent: 'volunteer' as const,
    },
  ];

  return (
    <section id="join" aria-labelledby="join-heading" className="border-t border-[#E1E1E1] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-lg border border-[#E1E1E1] bg-[#F9F9F9] overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-[#0073BB] via-[#44B9D6] to-[#B052FF]" aria-hidden="true" />
            <div className="p-7 sm:p-10">
              <div className="max-w-2xl space-y-2.5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0073BB]">
                  07 / Join The Guild
                </p>
                <h2
                  id="join-heading"
                  className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl"
                >
                  Ready to stop watching tutorials and start shipping?
                </h2>
                <p className="text-base leading-relaxed text-[#4B5563]">
                  Pick how you want to plug into the founding cohort at RMDSTIC, Pune.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {actions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => onOpenJoin(action.intent)}
                      className="group cursor-pointer rounded-md border border-[#E1E1E1] bg-white p-5 text-left transition-all hover:border-[#0073BB] hover:-translate-y-0.5 flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-3">
                        <div
                          className={`inline-flex h-9 w-9 items-center justify-center rounded border ${action.accent}`}
                        >
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </div>
                        <h3 className="font-display text-base font-semibold text-[#080808]">
                          {action.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#4B5563]">
                          {action.description}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0073BB] group-hover:text-[#005A94]">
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
