import { useEffect, useState, type FormEvent } from 'react';
import { CalendarDays, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BuilderTicker } from './components/BuilderTicker';
import { CommunityStats } from './components/CommunityStats';
import { IntroSection } from './components/IntroSection';
import { TracksSection } from './components/TracksSection';
import { EventsSection } from './components/EventsSection';
import { LearningHubSection } from './components/LearningHubSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ChapterSection } from './components/ChapterSection';
import { CommunityCta } from './components/CommunityCta';
import { Footer } from './components/Footer';
import { ModalDialog } from './components/ModalDialog';
import { ThemeSwitcher, type SiteTheme } from './components/ThemeSwitcher';
import {
  LEARNING_HUB,
  type EventItem,
  type ProjectItem,
} from './data/siteData';

type JoinIntent = 'join' | 'volunteer' | 'membership';

type ActiveModal =
  | { type: 'none' }
  | { type: 'join'; intent: JoinIntent; prefillEvent?: string }
  | { type: 'event'; event: EventItem }
  | { type: 'project'; project: ProjectItem }
  | { type: 'learning' }
  | { type: 'chapter' };

function getInitialTheme(): SiteTheme {
  if (typeof window === 'undefined') return 'zine';
  const param = new URLSearchParams(window.location.search).get('theme');
  if (param === 'builder' || param === 'zine') return param;
  try {
    if (typeof window.localStorage?.getItem === 'function') {
      const saved = window.localStorage.getItem('sbg-theme');
      if (saved === 'builder' || saved === 'zine') return saved;
    }
  } catch {
    // ignore storage access errors
  }
  return 'zine';
}

export default function App() {
  const [theme, setTheme] = useState<SiteTheme>(getInitialTheme);
  const [modal, setModal] = useState<ActiveModal>({ type: 'none' });
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState('Cloud Computing & AWS');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      if (typeof window.localStorage?.setItem === 'function') {
        window.localStorage.setItem('sbg-theme', theme);
      }
    } catch {
      // ignore storage access errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'zine' ? 'builder' : 'zine'));
  };

  const closeModal = () => {
    setModal({ type: 'none' });
    setSubmitted(false);
  };

  const openJoin = (intent: JoinIntent = 'join', prefillEvent?: string) => {
    setSubmitted(false);
    setModal({ type: 'join', intent, prefillEvent });
  };

  const handleJoinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const joinTitle =
    modal.type === 'join'
      ? modal.prefillEvent
        ? 'Register Interest'
        : modal.intent === 'volunteer'
          ? 'Become a Founding Volunteer'
          : modal.intent === 'membership'
            ? 'Explore Guild Membership'
            : 'Join AWS SBG @ RMDSTIC'
      : 'Join AWS SBG @ RMDSTIC';

  return (
    <div className="min-h-screen bg-[#080808] text-[#F9F9F9]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#080808]"
      >
        Skip to main content
      </a>

      <Navbar onOpenJoin={(intent) => openJoin(intent ?? 'join')} />

      <main id="main-content">
        <Hero onOpenJoin={(intent) => openJoin(intent ?? 'join')} />
        <BuilderTicker />
        <CommunityStats />
        <IntroSection onOpenJoin={(intent) => openJoin(intent ?? 'membership')} />
        <TracksSection />
        <EventsSection
          onViewEvent={(event) => setModal({ type: 'event', event })}
          onRegisterEvent={(event) => openJoin('join', event.title)}
        />
        <LearningHubSection onExploreHub={() => setModal({ type: 'learning' })} />
        <ProjectsSection onViewProject={(project) => setModal({ type: 'project', project })} />
        <ChapterSection onMeetChapter={() => setModal({ type: 'chapter' })} />
        <CommunityCta onOpenJoin={(intent) => openJoin(intent ?? 'join')} />
      </main>

      <Footer />

      <ThemeSwitcher theme={theme} onToggle={toggleTheme} />

      {/* Join / Volunteer / Membership / Event Interest Dialog */}
      <ModalDialog
        open={modal.type === 'join'}
        onClose={closeModal}
        titleId="join-dialog-title"
        eyebrow="Founding Chapter • Preview Form"
        title={joinTitle}
      >
        {submitted ? (
          <div className="space-y-4 py-2">
            <div className="inline-flex h-11 w-11 items-center justify-center border border-[#34D399]/50 bg-[#242424] text-[#34D399]">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-mono text-xl font-normal text-white">
              Preview captured for {name}
            </h2>
            <p className="text-sm leading-relaxed text-[#A3A3A3]">
              This is a UI preview — no data was sent to an external server yet. Once the
              official AWS SBG @ RMDSTIC launch form is connected, your interest in{' '}
              <span className="font-mono text-[#FF6200]">{track}</span> will be submitted
              directly.
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="cursor-pointer border border-white bg-white px-5 py-2 text-sm font-medium text-[#080808] hover:bg-[#FF6200] hover:border-[#FF6200]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleJoinSubmit} className="space-y-4">
            {modal.type === 'join' && modal.prefillEvent && (
              <div className="border border-[#FF6200]/50 bg-[#242424] px-4 py-2.5 font-mono text-xs text-[#F9F9F9]">
                Event: <strong className="font-medium text-[#FF6200]">{modal.prefillEvent}</strong>
              </div>
            )}

            <p className="text-sm leading-relaxed text-[#A3A3A3]">
              Preview registration experience for the Founding Chapter at RMDSTIC, Pune.
            </p>

            <div className="space-y-1.5">
              <label htmlFor="sbg-name" className="block font-mono text-xs uppercase tracking-wider text-[#F9F9F9]">
                Full Name
              </label>
              <input
                id="sbg-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border border-[#3B3B3B] bg-[#080808] px-3.5 py-2 text-sm text-white placeholder:text-[#737373] focus:border-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sbg-email" className="block font-mono text-xs uppercase tracking-wider text-[#F9F9F9]">
                College / Personal Email
              </label>
              <input
                id="sbg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-[#3B3B3B] bg-[#080808] px-3.5 py-2 text-sm text-white placeholder:text-[#737373] focus:border-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sbg-track" className="block font-mono text-xs uppercase tracking-wider text-[#F9F9F9]">
                Track you&apos;re most excited about
              </label>
              <select
                id="sbg-track"
                value={track}
                onChange={(e) => setTrack(e.target.value)}
                className="w-full border border-[#3B3B3B] bg-[#080808] px-3.5 py-2 text-sm text-white focus:border-white focus:outline-none"
              >
                <option>Cloud Computing &amp; AWS</option>
                <option>AI &amp; Emerging Tech</option>
                <option>Technical Workshops</option>
                <option>Hackathons &amp; Technical Challenges</option>
                <option>Project Development</option>
                <option>Expert Sessions &amp; Industry Interaction</option>
                <option>Community Building &amp; Collaboration</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="cursor-pointer border border-[#3B3B3B] bg-[#080808] px-4 py-2 text-sm font-medium text-[#A3A3A3] hover:border-white hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer border border-white bg-white px-5 py-2 text-sm font-medium text-[#080808] hover:bg-[#FF6200] hover:border-[#FF6200]"
              >
                Preview Submit
              </button>
            </div>
          </form>
        )}
      </ModalDialog>

      {/* Event Details Dialog */}
      <ModalDialog
        open={modal.type === 'event'}
        onClose={closeModal}
        titleId="event-dialog-title"
        eyebrow={modal.type === 'event' ? `${modal.event.category} • ${modal.event.status}` : undefined}
        title={modal.type === 'event' ? modal.event.title : ''}
      >
        {modal.type === 'event' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-4 font-mono text-xs text-[#A3A3A3]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
                {modal.event.date} • {modal.event.time}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#44B9D6]" aria-hidden="true" />
                {modal.event.location}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#A3A3A3]">{modal.event.description}</p>

            <div className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#A3A3A3]">
                What you&apos;ll cover
              </h2>
              <ul className="space-y-2 text-sm text-[#F9F9F9]">
                {modal.event.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6200]" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="cursor-pointer border border-[#3B3B3B] bg-[#080808] px-4 py-2 text-sm font-medium text-[#A3A3A3] hover:border-white hover:text-white"
              >
                Close
              </button>
              {modal.event.status === 'upcoming' && (
                <button
                  type="button"
                  onClick={() => openJoin('join', modal.event.title)}
                  className="cursor-pointer border border-white bg-white px-5 py-2 text-sm font-medium text-[#080808] hover:bg-[#FF6200] hover:border-[#FF6200]"
                >
                  Register Interest
                </button>
              )}
            </div>
          </div>
        )}
      </ModalDialog>

      {/* Project Details Dialog */}
      <ModalDialog
        open={modal.type === 'project'}
        onClose={closeModal}
        titleId="project-dialog-title"
        eyebrow={modal.type === 'project' ? `${modal.project.category} • ${modal.project.builders}` : undefined}
        title={modal.type === 'project' ? modal.project.name : ''}
      >
        {modal.type === 'project' && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[#A3A3A3]">{modal.project.description}</p>
            <div className="flex flex-wrap gap-2">
              {modal.project.tech.map((t) => (
                <span
                  key={t}
                  className="bg-[#242424] px-2.5 py-1 font-mono text-xs text-[#F9F9F9]"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="border border-[#3B3B3B] bg-[#121212] px-4 py-3 font-mono text-xs text-[#A3A3A3]">
              Project repositories and live demo links will be linked here once the Founding
              Chapter showcase opens publicly.
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={closeModal}
                className="cursor-pointer border border-white bg-white px-5 py-2 text-sm font-medium text-[#080808] hover:bg-[#FF6200] hover:border-[#FF6200]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </ModalDialog>

      {/* Learning Hub Roadmap Dialog */}
      <ModalDialog
        open={modal.type === 'learning'}
        onClose={closeModal}
        titleId="learning-dialog-title"
        eyebrow="Learning Hub • Preview"
        title="Recommended Builder Path"
      >
        <ol className="space-y-px bg-[#3B3B3B] border border-[#3B3B3B] text-sm">
          {LEARNING_HUB.map((item, idx) => (
            <li
              key={item.id}
              className="flex items-start gap-3 bg-[#080808] p-3.5"
            >
              <span className="font-mono text-xs text-[#FF6200] pt-0.5">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="font-mono font-normal text-white">{item.title}</p>
                <p className="mt-0.5 text-xs text-[#A3A3A3]">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </ModalDialog>

      {/* Chapter Dialog */}
      <ModalDialog
        open={modal.type === 'chapter'}
        onClose={closeModal}
        titleId="chapter-dialog-title"
        eyebrow="Founding Chapter • RMDSTIC, Pune"
        title="Chapter Roster Opens Soon"
      >
        <div className="space-y-4 text-sm leading-relaxed text-[#A3A3A3]">
          <p>
            We keep our chapter page strictly accurate — names, photos, and roles will be
            published once the Founding Leadership and Functional Builder Squads are officially
            confirmed.
          </p>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={closeModal}
              className="cursor-pointer border border-[#3B3B3B] bg-[#080808] px-4 py-2 text-sm font-medium text-[#A3A3A3] hover:border-white hover:text-white"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => openJoin('volunteer')}
              className="cursor-pointer border border-white bg-white px-5 py-2 text-sm font-medium text-[#080808] hover:bg-[#FF6200] hover:border-[#FF6200]"
            >
              Become a Volunteer
            </button>
          </div>
        </div>
      </ModalDialog>
    </div>
  );
}
