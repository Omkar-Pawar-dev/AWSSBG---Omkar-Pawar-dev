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
      accent: 'text-[#34D399] border-[#34D399]/50 bg-[#242424]',
      cta: 'Request Invite',
      intent: 'join' as const,
    },
    {
      id: 'instagram',
      title: 'Follow Instagram',
      description: 'Event reels, project demos, behind-the-scenes sprints, and highlights.',
      icon: Instagram,
      accent: 'text-[#B052FF] border-[#B052FF]/50 bg-[#242424]',
      cta: 'Preview Handle',
      intent: 'join' as const,
    },
    {
      id: 'membership',
      title: 'Explore Membership',
      description: 'No prior cloud experience needed — just curiosity and willingness to build.',
      icon: Users,
      accent: 'text-[#FF6200] border-[#FF6200]/50 bg-[#242424]',
      cta: 'View Benefits',
      intent: 'membership' as const,
    },
    {
      id: 'volunteer',
      title: 'Become a Volunteer',
      description: 'Help run labs, design visuals, mentor juniors, or maintain chapter repos.',
      icon: HandHelping,
      accent: 'text-[#44B9D6] border-[#44B9D6]/50 bg-[#242424]',
      cta: 'Raise Your Hand',
      intent: 'volunteer' as const,
    },
  ];

  return (
    <section
      id="join"
      aria-labelledby="join-heading"
      className="border-t border-[#3B3B3B] bg-[#080808] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="tilt-snap">
          <div className="sbg-cta-banner border border-[#3B3B3B] bg-[#080808]">
            <div className="sbg-cta-header p-7 sm:p-10 border-b border-[#3B3B3B]">
              <div className="max-w-2xl space-y-2.5">
                <p className="sbg-cta-eyebrow font-mono text-xs uppercase tracking-[0.18em] text-[#FF6200]">
                  07 / Join The Guild
                </p>
                <h2
                  id="join-heading"
                  className="sbg-cta-title font-mono text-2xl font-normal tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl"
                >
                  Ready to stop watching tutorials and start shipping?
                </h2>
                <p className="sbg-cta-copy text-base leading-relaxed text-[#A3A3A3]">
                  Pick how you want to plug into the founding cohort at RMDSTIC, Pune.
                </p>
              </div>
            </div>

            <div className="sbg-cta-grid grid gap-px bg-[#3B3B3B] sm:grid-cols-2 lg:grid-cols-4">
              {actions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => onOpenJoin(action.intent)}
                    className="sbg-cta-card group cursor-pointer bg-[#080808] p-6 text-left transition-colors hover:bg-[#121212] flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div
                        className={`inline-flex h-9 w-9 items-center justify-center border ${action.accent}`}
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <h3 className="font-mono text-base font-normal text-white">
                        {action.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#A3A3A3]">
                        {action.description}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1 font-mono text-xs text-white group-hover:text-[#FF6200]">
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
