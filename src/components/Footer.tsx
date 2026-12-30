import { ArrowUpRight, Mail } from 'lucide-react';
import { FOOTER_LINKS } from '../data/siteData';
import { BrandMark } from './Navbar';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#050810] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Branding */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandMark />
              <div className="leading-tight">
                <span className="block font-display text-base font-bold text-white">
                  AWS SBG <span className="text-[#FF9900]">@ RMDSTIC</span>
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  Pune • Founding Chapter
                </span>
              </div>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              A hands-on student builder community at RMD Sinhgad School of Engineering (RMDSTIC),
              Pune — exploring cloud architecture, AI, workshops, hackathons, and open-source
              engineering.
            </p>

            <a
              href="mailto:awssbg.rmdstic@example.com"
              className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#FFB84D] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#FF9900]" aria-hidden="true" />
              <span>contact@awssbg-rmdstic.org</span>
              <span className="font-mono text-[10px] text-slate-500">(placeholder)</span>
            </a>
          </div>

          {/* Quick Nav */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.quick.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-300 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community & Socials */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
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
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                    >
                      <span>{social.label}</span>
                      {isExternal ? (
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      ) : (
                        <span className="font-mono text-[10px] text-slate-500">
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
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Campus &amp; AWS Links
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.external.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} AWS Student Build Guild @ RMDSTIC, Pune. Community-led founding chapter
            concept preview.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Independent student community • Not an official AWS corporate site
          </p>
        </div>
      </div>
    </footer>
  );
}
