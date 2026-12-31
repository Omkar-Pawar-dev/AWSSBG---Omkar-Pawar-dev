import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';

interface NavbarProps {
  onOpenJoin: (intent?: 'join' | 'volunteer' | 'membership') => void;
}

export function BrandMark() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" fill="#080808" stroke="#3B3B3B" strokeWidth="1" />
      <rect x="6" y="6" width="8" height="8" fill="#FF6200" />
      <rect x="18" y="6" width="8" height="8" fill="#B052FF" />
      <rect x="6" y="18" width="8" height="8" fill="#44B9D6" />
      <rect x="18" y="18" width="8" height="8" fill="#34D399" />
    </svg>
  );
}

export function Navbar({ onOpenJoin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHref, setActiveHref] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-[#3B3B3B] bg-[#080808]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <BrandMark />
          <div className="leading-tight">
            <span className="block font-mono text-sm font-medium tracking-tight text-white">
              AWS SBG <span className="text-[#FF6200]">@ RMDSTIC</span>
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3]">
              Pune • Founding Chapter
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative whitespace-nowrap px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors hover:bg-[#242424] hover:text-white ${
                  isActive ? 'text-white' : 'text-[#A3A3A3]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0 h-[2px] bg-[#FF6200]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenJoin('join')}
            className="sbg-btn-primary inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border border-white bg-white px-5 py-1.5 text-sm font-medium text-[#080808] hover:bg-[#FF6200] hover:border-[#FF6200]"
          >
            Join Our Community
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden items-center justify-center border border-[#3B3B3B] bg-[#080808] p-2 text-white hover:border-white"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-b border-t border-[#3B3B3B] bg-[#080808] px-4 pb-5 pt-3"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 font-mono text-xs uppercase tracking-wider hover:bg-[#242424] hover:text-white ${
                    isActive ? 'text-[#FF6200]' : 'text-[#F9F9F9]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenJoin('join');
              }}
              className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-white bg-white px-4 py-2.5 text-sm font-medium text-[#080808] hover:bg-[#FF6200] hover:border-[#FF6200]"
            >
              Join Our Community
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#FF6200] via-[#B052FF] to-[#34D399]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
