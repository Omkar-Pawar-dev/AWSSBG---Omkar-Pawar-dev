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
      className={`relative overflow-hidden bg-builder-grid bg-hero-glow border-b border-slate-800/60 ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      {/* Subtle decorative glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-amber-500/12 blur-3xl animate-pulse-soft"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-sky-500/12 blur-3xl animate-pulse-soft"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Identity, Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-200">
              <span className="inline-block h-2 w-2 rounded-full bg-[#FF9900] animate-pulse-soft" aria-hidden="true" />
              <span className="font-mono uppercase tracking-[0.14em]">
                AWS SBG @ RMDSTIC • Pune
              </span>
              <span className="text-amber-300/70">Founding Chapter</span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              Building Tomorrow&apos;s{' '}
              <span className="bg-gradient-to-r from-[#FF9900] via-[#FFB84D] to-[#38BDF8] bg-clip-text text-transparent">
                Innovators, Today.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              A hands-on student builder community at RMDSTIC where curiosity meets real cloud
              infrastructure. Ship projects, break things safely, run workshops, and learn AWS,
              AI, and DevOps alongside peers who actually build.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenJoin('join')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF9900] px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:bg-[#FFB84D] hover:-translate-y-0.5 active:translate-y-0"
              >
                Join Our Community
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#events"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition-all hover:border-sky-400/50 hover:bg-slate-800/80 hover:-translate-y-0.5"
              >
                <CalendarDays className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                Explore Events
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm">
              <a
                href="#learning"
                className="group inline-flex items-center gap-1.5 font-medium text-slate-300 transition-colors hover:text-[#FFB84D]"
              >
                <BookOpen className="h-4 w-4 text-slate-400 group-hover:text-[#FFB84D]" aria-hidden="true" />
                Explore Learning Resources
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMotionPaused((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-400 transition-colors hover:border-slate-600 hover:text-slate-200"
              >
                {motionPaused ? (
                  <>
                    <Play className="h-3 w-3 text-[#38BDF8]" aria-hidden="true" />
                    Play Motion
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3 text-slate-400" aria-hidden="true" />
                    Pause Motion
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Tech-Focused Builder Visual */}
          <div className="relative lg:col-span-5 flex items-center justify-center">
            <div className="relative h-[340px] w-full max-w-[420px] sm:h-[380px]">
              {/* Orbital SVG Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center animate-orbit-slow"
              >
                <svg viewBox="0 0 360 360" className="h-full w-full opacity-55">
                  <circle
                    cx="180"
                    cy="180"
                    r="146"
                    fill="none"
                    stroke="rgba(148,163,184,0.22)"
                    strokeWidth="1"
                    strokeDasharray="6 8"
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r="102"
                    fill="none"
                    stroke="rgba(255,153,0,0.28)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle cx="180" cy="34" r="5" fill="#FF9900" />
                  <circle cx="326" cy="180" r="4.5" fill="#38BDF8" />
                  <circle cx="78" cy="240" r="4" fill="#34D399" />
                </svg>
              </div>

              {/* Center Interactive Builder Console Card */}
              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 builder-card rounded-2xl p-5 shadow-2xl shadow-black/60">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3 w-3 text-[#FF9900]" aria-hidden="true" />
                    sbg-console
                  </span>
                </div>

                <div className="mt-4 space-y-2.5 font-mono text-xs leading-relaxed">
                  <p className="text-slate-400">
                    <span className="text-emerald-400">$</span> sbg init{' '}
                    <span className="text-sky-300">--chapter</span> rmdstic-pune
                  </p>
                  <p className="text-slate-300">
                    <span className="text-amber-400">→</span> Bootstrapping 7 builder tracks...
                  </p>
                  <p className="text-slate-300">
                    <span className="text-amber-400">→</span> Mode:{' '}
                    <span className="text-emerald-300">Hands-on / Ship-first</span>
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 pt-1">
                    <div className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
                      <span className="block text-[10px] uppercase tracking-wider text-slate-500">
                        Region
                      </span>
                      <span className="text-sky-300 font-medium">ap-south-1</span>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
                      <span className="block text-[10px] uppercase tracking-wider text-slate-500">
                        Status
                      </span>
                      <span className="text-emerald-400 font-medium">Founding</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Tech Badges */}
              <div className="absolute -top-1 left-2 builder-card rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg animate-float-slow">
                <Cloud className="h-4 w-4 text-[#FF9900]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-slate-200">AWS Cloud</span>
              </div>

              <div className="absolute top-6 -right-1 builder-card rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg animate-float-slower">
                <Cpu className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-slate-200">GenAI</span>
              </div>

              <div className="absolute bottom-2 left-0 builder-card rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg animate-float-slower">
                <GitBranch className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-slate-200">CI/CD</span>
              </div>

              <div className="absolute -bottom-1 right-4 builder-card rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg animate-float-slow">
                <Zap className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-slate-200">Serverless</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
