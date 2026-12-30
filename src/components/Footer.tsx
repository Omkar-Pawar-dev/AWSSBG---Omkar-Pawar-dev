import { ArrowUpRight, Mail } from 'lucide-react';
import { FOOTER_LINKS } from '../data/siteData';
import { BrandMark } from './Navbar';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#3B3B3B] bg-[#080808] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Branding */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <BrandMark />
              <div className="leading-tight">
                <span className="block font-mono text-sm font-medium text-white">
                  AWS SBG <span className="text-[#FF6200]">@ RMDSTIC</span>
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                  Pune • Founding Chapter
                </span>
              </div>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[#A3A3A3]">
              A hands-on student builder community at RMD Sinhgad School of Engineering (RMDSTIC),
              Pune — exploring cloud architecture, AI, workshops, hackathons, and open-source
              engineering.
            </p>

            <a
              href="mailto:awssbg.rmdstic@example.com"
              className="inline-flex items-center gap-2 font-mono text-xs text-white hover:text-[#FF6200] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
              <span>contact@awssbg-rmdstic.org</span>
              <span className="text-[#737373]">(placeholder)</span>
            </a>
          </div>

          {/* Quick Nav */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A3A3A3]">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.quick.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[#F9F9F9] hover:text-[#FF6200] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community & Socials */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A3A3A3]">
              Community
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.socials.map((social) => {
                const isExternal = social.href.startsWith('http');
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 text-[#F9F9F9] hover:text-[#FF6200] transition-colors"
                    >
                      <span>{social.label}</span>
                      {isExternal ? (
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#A3A3A3]" aria-hidden="true" />
                      ) : (
                        <span className="font-mono text-[10px] text-[#737373]">
                          • {social.handle}
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Official Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A3A3A3]">
              Campus &amp; AWS Links
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.external.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#F9F9F9] hover:text-[#FF6200] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A3A3A3]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#3B3B3B] pt-6 font-mono text-xs text-[#A3A3A3] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} AWS Student Build Guild @ RMDSTIC, Pune. Community-led founding chapter
            concept preview.
          </p>
          <p className="text-[11px] text-[#737373]">
            Independent student community • Not an official AWS corporate site
          </p>
        </div>
      </div>
    </footer>
  );
}
