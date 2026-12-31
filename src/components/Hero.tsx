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
      className={`relative overflow-hidden bg-builder-grid border-b border-[#3B3B3B] bg-[#080808]/65 ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Identity, Headline & CTAs */}
          <div className="sbg-hero-parallax-copy lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-0 border border-[#3B3B3B]">
              <span className="bg-[#FF6200] px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[#080808]">
                Founding Chapter
              </span>
              <span className="bg-[#242424] px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-[#F9F9F9]">
                AWS SBG @ RMDSTIC • Pune
              </span>
            </div>

            <h1 className="text-4xl font-normal leading-[1.15] tracking-[-0.015em] text-[#F5F5F5] sm:text-5xl">
              <span className="font-mono text-[#B052FF]">building</span> Tomorrow&apos;s{' '}
              <span className="text-white">Innovators, Today.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#A3A3A3]">
              A hands-on student builder community at RMDSTIC where curiosity meets real cloud
              infrastructure. Ship projects, break things safely, run workshops, and learn AWS,
              AI, and DevOps alongside peers who actually build.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenJoin('join')}
                className="sbg-btn-primary inline-flex cursor-pointer items-center gap-2 border border-white bg-white px-5 py-2 text-base font-medium text-[#080808] hover:bg-[#FF6200] hover:border-[#FF6200]"
              >
                Join Our Community
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#events"
                className="sbg-btn-secondary inline-flex items-center gap-2 border border-[#3B3B3B] bg-[#080808] px-5 py-2 text-base font-medium text-white hover:border-white hover:bg-[#121212]"
              >
                <CalendarDays className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
                Explore Events
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm">
              <a
                href="#learning"
                className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#F9F9F9] transition-colors hover:text-[#FF6200]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Explore Learning Resources
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMotionPaused((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#3B3B3B] bg-[#080808] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#A3A3A3] transition-colors hover:border-white hover:text-white"
              >
                {motionPaused ? (
                  <>
                    <Play className="h-3 w-3 text-[#FF6200]" aria-hidden="true" />
                    Play Motion
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3 text-[#A3A3A3]" aria-hidden="true" />
                    Pause Motion
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Sharp 0px Builder Terminal Console */}
          <div className="sbg-hero-parallax-console relative lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[440px] space-y-3">
              <div className="sbg-console-shell border border-[#3B3B3B] bg-[#080808]">
                <div className="flex items-center justify-between border-b border-[#3B3B3B] bg-[#121212] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 bg-[#FF6200]" />
                    <span className="h-2.5 w-2.5 bg-[#B052FF]" />
                    <span className="h-2.5 w-2.5 bg-[#44B9D6]" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A3A3A3]">
                    <Terminal className="h-3 w-3 text-[#FF6200]" aria-hidden="true" />
                    sbg-console
                  </span>
                </div>

                <div className="p-5 space-y-2.5 font-mono text-xs leading-relaxed">
                  <p className="text-[#A3A3A3]">
                    <span className="text-[#34D399]">$</span> sbg init{' '}
                    <span className="text-[#B052FF]">--chapter</span> rmdstic-pune
                  </p>
                  <p className="text-[#F9F9F9]">
                    <span className="text-[#FF6200]">→</span> Bootstrapping 7 builder tracks...
                  </p>
                  <p className="text-[#F9F9F9]">
                    <span className="text-[#FF6200]">→</span> Mode:{' '}
                    <span className="text-[#34D399]">Hands-on / Ship-first</span>
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-px bg-[#3B3B3B] border border-[#3B3B3B]">
                    <div className="bg-[#080808] px-3 py-2.5">
                      <span className="block text-[10px] uppercase tracking-wider text-[#A3A3A3]">
                        Region
                      </span>
                      <span className="font-medium text-[#44B9D6]">ap-south-1</span>
                    </div>
                    <div className="bg-[#080808] px-3 py-2.5">
                      <span className="block text-[10px] uppercase tracking-wider text-[#A3A3A3]">
                        Status
                      </span>
                      <span className="font-medium text-[#34D399]">Founding</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sharp 0px capability tiles */}
              <div className="grid grid-cols-2 gap-px bg-[#3B3B3B] border border-[#3B3B3B] sm:grid-cols-4">
                <div className="flex items-center gap-2 bg-[#080808] px-3 py-2 animate-float-slow">
                  <Cloud className="h-3.5 w-3.5 text-[#FF6200]" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-[#F9F9F9]">AWS</span>
                </div>
                <div className="flex items-center gap-2 bg-[#080808] px-3 py-2 animate-float-slower">
                  <Cpu className="h-3.5 w-3.5 text-[#B052FF]" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-[#F9F9F9]">GenAI</span>
                </div>
                <div className="flex items-center gap-2 bg-[#080808] px-3 py-2 animate-float-slower">
                  <GitBranch className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-[#F9F9F9]">CI/CD</span>
                </div>
                <div className="flex items-center gap-2 bg-[#080808] px-3 py-2 animate-float-slow">
                  <Zap className="h-3.5 w-3.5 text-[#44B9D6]" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-[#F9F9F9]">Cloud</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
