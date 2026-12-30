import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Cloud,
  Cpu,
  GitBranch,
  Pause,
  Play,
  Terminal,
  Zap,
} from 'lucide-react';

interface HeroProps {
  onOpenJoin: (intent?: 'join' | 'volunteer' | 'membership') => void;
}

export function Hero({ onOpenJoin }: HeroProps) {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <section
      id="top"
      className={`relative overflow-hidden bg-builder-grid bg-hero-glow border-b border-[#E1E1E1] ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      {/* Crisp accent bar at top */}
      <div
        aria-hidden="true"
        className="h-0.5 w-full bg-gradient-to-r from-[#0073BB] via-[#44B9D6] to-[#B052FF]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Identity, Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded border border-[#E1E1E1] bg-white px-3 py-1 text-xs font-medium text-[#080808]">
              <span
                className="inline-block h-2 w-2 rounded-full bg-[#0073BB] animate-pulse-soft"
                aria-hidden="true"
              />
              <span className="font-mono uppercase tracking-[0.12em]">
                AWS SBG @ RMDSTIC • Pune
              </span>
              <span className="border-l border-[#E1E1E1] pl-2 text-[#6B7280]">
                Founding Chapter
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#080808] sm:text-5xl lg:text-[3.6rem]">
              Building Tomorrow&apos;s{' '}
              <span className="text-[#0073BB]">Innovators, Today.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              A hands-on student builder community at RMDSTIC where curiosity meets real cloud
              infrastructure. Ship projects, break things safely, run workshops, and learn AWS,
              AI, and DevOps alongside peers who actually build.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenJoin('join')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#080808] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0073BB]"
              >
                Join Our Community
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#events"
                className="inline-flex items-center gap-2 rounded-md border border-[#C5CBD3] bg-white px-5 py-2.5 text-sm font-semibold text-[#080808] transition-colors hover:border-[#080808] hover:bg-[#F9F9F9]"
              >
                <CalendarDays className="h-4 w-4 text-[#0073BB]" aria-hidden="true" />
                Explore Events
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm">
              <a
                href="#learning"
                className="group inline-flex items-center gap-1.5 font-medium text-[#0073BB] transition-colors hover:text-[#005A94]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Explore Learning Resources
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMotionPaused((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#E1E1E1] bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#6B7280] transition-colors hover:border-[#080808] hover:text-[#080808]"
              >
                {motionPaused ? (
                  <>
                    <Play className="h-3 w-3 text-[#0073BB]" aria-hidden="true" />
                    Play Motion
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3 text-[#6B7280]" aria-hidden="true" />
                    Pause Motion
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Sharp Developer Builder Console */}
          <div className="relative lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[440px] space-y-3">
              {/* Crisp dark terminal panel on clean light canvas */}
              <div className="rounded-lg border border-[#232F3E] bg-[#0F1419] p-5 shadow-[0_14px_34px_-20px_rgba(8,8,8,0.45)]">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3 w-3 text-[#44B9D6]" aria-hidden="true" />
                    sbg-console
                  </span>
                </div>

                <div className="mt-4 space-y-2 font-mono text-xs leading-relaxed">
                  <p className="text-slate-400">
                    <span className="text-[#44B9D6]">$</span> sbg init{' '}
                    <span className="text-[#B052FF]">--chapter</span> rmdstic-pune
                  </p>
                  <p className="text-slate-200">
                    <span className="text-[#44B9D6]">→</span> Bootstrapping 7 builder tracks...
                  </p>
                  <p className="text-slate-200">
                    <span className="text-[#44B9D6]">→</span> Mode:{' '}
                    <span className="text-emerald-400">Hands-on / Ship-first</span>
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 pt-2">
                    <div className="rounded border border-white/10 bg-white/5 px-3 py-2">
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                        Region
                      </span>
                      <span className="font-medium text-[#44B9D6]">ap-south-1</span>
                    </div>
                    <div className="rounded border border-white/10 bg-white/5 px-3 py-2">
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                        Status
                      </span>
                      <span className="font-medium text-emerald-400">Founding</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean architectural capability chips below console */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="flex items-center gap-2 rounded-md border border-[#E1E1E1] bg-white px-3 py-2 animate-float-slow">
                  <Cloud className="h-3.5 w-3.5 text-[#0073BB]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium text-[#080808]">AWS</span>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-[#E1E1E1] bg-white px-3 py-2 animate-float-slower">
                  <Cpu className="h-3.5 w-3.5 text-[#B052FF]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium text-[#080808]">GenAI</span>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-[#E1E1E1] bg-white px-3 py-2 animate-float-slower">
                  <GitBranch className="h-3.5 w-3.5 text-[#0D7A5F]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium text-[#080808]">CI/CD</span>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-[#E1E1E1] bg-white px-3 py-2 animate-float-slow">
                  <Zap className="h-3.5 w-3.5 text-[#0073BB]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium text-[#080808]">Cloud</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
