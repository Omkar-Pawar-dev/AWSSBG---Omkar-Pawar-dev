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
      <rect width="32" height="32" rx="4" fill="#080808" />
      <path
        d="M16 7.5L23.5 11.75V20.25L16 24.5L8.5 20.25V11.75L16 7.5Z"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <rect x="13.5" y="13.5" width="5" height="5" fill="#44B9D6" />
    </svg>
  );
}

export function Navbar({ onOpenJoin }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
    <header
      className={`sticky top-0 z-40 w-full border-b border-[#E1E1E1] bg-white/95 backdrop-blur-md transition-all duration-150 ${
        scrolled ? 'shadow-[0_1px_0_rgba(8,8,8,0.06)]' : ''
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-150 ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <BrandMark />
          <div className="leading-tight">
            <span className="block font-display text-sm sm:text-[15px] font-bold tracking-tight text-[#080808]">
              AWS SBG <span className="text-[#0073BB]">@ RMDSTIC</span>
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
              Pune • Founding Chapter
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded px-3 py-1.5 text-sm font-medium text-[#4B5563] transition-colors hover:bg-[#F3F4F6] hover:text-[#080808]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenJoin('join')}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md bg-[#080808] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0073BB] active:scale-[0.99]"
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
          className="inline-flex md:hidden items-center justify-center rounded-md border border-[#E1E1E1] bg-white p-2 text-[#080808] hover:border-[#080808]"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-[#E1E1E1] bg-white px-4 pb-5 pt-3"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded px-3 py-2.5 text-sm font-medium text-[#374151] hover:bg-[#F3F4F6] hover:text-[#080808]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenJoin('join');
              }}
              className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#080808] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0073BB]"
            >
              Join Our Community
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
