import { useEffect, useRef, useState } from 'react';

function PixelCloudBot() {
  return (
    <svg width="56" height="52" viewBox="0 0 14 13" fill="none" aria-hidden="true">
      {/* Crisp 0px pixel-art builder cloud bot */}
      <rect x="4" y="0" width="6" height="2" fill="#FF6200" />
      <rect x="2" y="2" width="10" height="2" fill="#FF6200" />
      <rect x="0" y="4" width="14" height="6" fill="#FFFFFF" />
      <rect x="1" y="5" width="12" height="4" fill="#080808" />
      {/* Eyes */}
      <rect x="3" y="6" width="2" height="2" fill="#44B9D6" />
      <rect x="9" y="6" width="2" height="2" fill="#44B9D6" />
      {/* Smile */}
      <rect x="6" y="8" width="2" height="1" fill="#FF6200" />
      {/* Feet / pins */}
      <rect x="3" y="10" width="2" height="3" fill="#B052FF" />
      <rect x="9" y="10" width="2" height="3" fill="#34D399" />
    </svg>
  );
}

function PixelTerminalBuddy() {
  return (
    <svg width="54" height="50" viewBox="0 0 14 13" fill="none" aria-hidden="true">
      {/* Sharp pixel terminal character */}
      <rect x="0" y="0" width="14" height="10" fill="#FFFFFF" />
      <rect x="1" y="1" width="12" height="8" fill="#080808" />
      {/* Window bar */}
      <rect x="1" y="1" width="12" height="2" fill="#B052FF" />
      {/* Prompt eyes > _ */}
      <rect x="3" y="5" width="1" height="1" fill="#34D399" />
      <rect x="4" y="6" width="1" height="1" fill="#34D399" />
      <rect x="3" y="7" width="1" height="1" fill="#34D399" />
      <rect x="7" y="7" width="4" height="1" fill="#FF6200" />
      {/* Legs */}
      <rect x="3" y="10" width="2" height="3" fill="#FF6200" />
      <rect x="9" y="10" width="2" height="3" fill="#44B9D6" />
    </svg>
  );
}

export function ScrollBuddies() {
  const [rightVisible, setRightVisible] = useState(false);
  const [leftVisible, setLeftVisible] = useState(false);
  const [jiggleDir, setJiggleDir] = useState<-1 | 0 | 1>(0);
  const [rightHop, setRightHop] = useState(false);
  const [leftHop, setLeftHop] = useState(false);
  const lastYRef = useRef(0);
  const jiggleTimerRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    lastYRef.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = y / max;
      const delta = y - lastYRef.current;
      lastYRef.current = y;

      // Pop characters in as user explores deeper sections
      setRightVisible(pct > 0.14 && pct < 0.92);
      setLeftVisible(pct > 0.36 && pct < 0.95);

      if (Math.abs(delta) > 2) {
        setJiggleDir(delta > 0 ? 1 : -1);
        window.clearTimeout(jiggleTimerRef.current);
        jiggleTimerRef.current = window.setTimeout(() => {
          setJiggleDir(0);
        }, 160);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(jiggleTimerRef.current);
    };
  }, []);

  const rightTransform = !rightVisible
    ? 'translate3d(120%, 0, 0) rotate(8deg)'
    : `translate3d(${jiggleDir * 5}px, 0, 0) rotate(${jiggleDir * -7}deg)`;

  const leftTransform = !leftVisible
    ? 'translate3d(-120%, 0, 0) rotate(-8deg)'
    : `translate3d(${jiggleDir * -5}px, 0, 0) rotate(${jiggleDir * 7}deg)`;

  return (
    <>
      {/* Right margin pixel cloud bot — desktop only so mobile stays clean */}
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => {
          setRightHop(true);
          window.setTimeout(() => setRightHop(false), 380);
        }}
        style={{ transform: rightTransform }}
        className={`sbg-buddy fixed bottom-20 right-0 z-30 hidden lg:flex cursor-pointer flex-col items-end border border-r-0 border-white bg-[#080808] p-2.5 shadow-[-4px_4px_0_0_#FF6200] ${
          rightHop ? 'sbg-buddy-hop' : ''
        }`}
      >
        <span className="mb-1.5 bg-[#FF6200] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#080808]">
          SHIP IT!
        </span>
        <PixelCloudBot />
      </button>

      {/* Left margin pixel terminal buddy — desktop only */}
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => {
          setLeftHop(true);
          window.setTimeout(() => setLeftHop(false), 380);
        }}
        style={{ transform: leftTransform }}
        className={`sbg-buddy fixed bottom-10 left-0 z-30 hidden xl:flex cursor-pointer flex-col items-start border border-l-0 border-white bg-[#080808] p-2.5 shadow-[4px_4px_0_0_#B052FF] ${
          leftHop ? 'sbg-buddy-hop' : ''
        }`}
      >
        <span className="mb-1.5 bg-[#B052FF] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#080808]">
          BUILD_OK
        </span>
        <PixelTerminalBuddy />
      </button>
    </>
  );
}
