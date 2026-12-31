import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface FanDeckItem {
  id: string;
  accent: string;
  label: string;
  render: (isActive: boolean) => ReactNode;
}

interface FanDeckProps {
  items: FanDeckItem[];
  ariaLabel: string;
  accent?: string;
  minHeightClass?: string;
  resetKey?: string;
  tone?: 'dark' | 'light';
}

function getCircularOffset(index: number, active: number, total: number): number {
  if (total <= 1) return 0;
  let diff = index - active;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function FanDeck({
  items,
  ariaLabel,
  accent = '#FF6200',
  minHeightClass = 'min-h-[340px] sm:min-h-[320px]',
  resetKey,
  tone = 'dark',
}: FanDeckProps) {
  const isLight = tone === 'light';
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const pointerId = useRef<number | null>(null);

  const total = items.length;
  const safeActive = total === 0 ? 0 : activeIndex % total;

  useEffect(() => {
    setActiveIndex(0);
    setDragX(0);
    setIsDragging(false);
  }, [resetKey, total]);

  if (total === 0) return null;

  const goPrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    // Allow buttons/links inside the active card to receive normal clicks
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    pointerStartX.current = e.clientX;
    pointerId.current = e.pointerId;
    setIsDragging(true);
    setDragX(0);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerStartX.current === null || e.pointerId !== pointerId.current) return;
    setDragX(e.clientX - pointerStartX.current);
  };

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || e.pointerId !== pointerId.current) return;
    const threshold = 48;
    if (dragX <= -threshold) {
      goNext();
    } else if (dragX >= threshold) {
      goPrev();
    }
    pointerStartX.current = null;
    pointerId.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="sbg-fan-shell focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FF6200]"
    >
      {/* Fanned Stack Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={finishDrag}
        className={`sbg-fan-stage relative mx-auto flex w-full items-center justify-center overflow-x-clip px-2 py-8 sm:px-8 sm:py-10 ${minHeightClass} ${
          total > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
        } select-none`}
      >
        {items.map((item, idx) => {
          const offset = getCircularOffset(idx, safeActive, total);
          const abs = Math.abs(offset);
          const isActive = offset === 0;
          const isVisible = abs <= 2;

          // Live drag offset on the front card feels physical & responsive
          const extraDrag = isActive && isDragging ? dragX * 0.85 : isDragging ? dragX * 0.12 : 0;
          const extraRot = isActive && isDragging ? Math.max(-6, Math.min(6, dragX * 0.03)) : 0;

          // Side peek offsets: left cards fan left, right cards fan right
          const txPercent = offset * 14;
          const txPx = offset * 28 + extraDrag;
          const tyPx = abs * 10;
          const rotDeg = offset * 4.5 + extraRot;
          const scale = Math.max(0.84, 1 - abs * 0.07);
          const zIndex = 30 - abs * 10;
          const opacity = !isVisible ? 0 : isActive ? 1 : abs === 1 ? 0.92 : 0.72;

          return (
            <div
              key={item.id}
              data-fan-offset={offset}
              onClick={() => {
                if (!isActive && isVisible && Math.abs(dragX) < 10) {
                  setActiveIndex(idx);
                }
              }}
              style={
                {
                  '--card-accent': item.accent,
                  zIndex,
                  opacity,
                  transform: `translate3d(calc(${txPercent}% + ${txPx}px), ${tyPx}px, 0) rotate(${rotDeg}deg) scale(${scale})`,
                  pointerEvents: isVisible ? 'auto' : 'none',
                  transition: isDragging
                    ? 'none'
                    : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease, box-shadow 200ms ease, border-color 200ms ease',
                } as CSSProperties
              }
              className={`sbg-fan-card ${isActive ? 'sbg-fan-card-active' : 'cursor-pointer'} w-full max-w-[34rem] ${
                isActive ? 'relative' : 'absolute'
              }`}
              aria-hidden={!isActive}
            >
              {item.render(isActive)}
            </div>
          );
        })}
      </div>

      {/* Swipe & Index Controls */}
      {total > 1 && (
        <div
          className={`mt-2 flex flex-wrap items-center justify-between gap-4 border-t pt-4 ${
            isLight ? 'border-[#080808]/25' : 'border-[#3B3B3B]'
          }`}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous card in ${ariaLabel}`}
              className={`sbg-btn-secondary inline-flex h-9 w-9 cursor-pointer items-center justify-center border ${
                isLight
                  ? 'border-[#080808] bg-[#FFFFFF] text-[#080808] hover:bg-[#080808] hover:text-white'
                  : 'border-[#3B3B3B] bg-[#080808] text-white hover:border-white'
              }`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next card in ${ariaLabel}`}
              className={`sbg-btn-secondary inline-flex h-9 w-9 cursor-pointer items-center justify-center border ${
                isLight
                  ? 'border-[#080808] bg-[#FFFFFF] text-[#080808] hover:bg-[#080808] hover:text-white'
                  : 'border-[#3B3B3B] bg-[#080808] text-white hover:border-white'
              }`}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              className={`ml-2 font-mono text-xs uppercase tracking-wider ${
                isLight ? 'text-[#080808] font-medium' : 'text-[#F9F9F9]'
              }`}
            >
              {String(safeActive + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Jump to card">
            {items.map((item, idx) => {
              const selected = idx === safeActive;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show card ${idx + 1}: ${item.label}`}
                  aria-current={selected ? 'true' : undefined}
                  style={{
                    backgroundColor: selected ? accent : isLight ? '#D9D7CE' : '#242424',
                    borderColor: selected ? (isLight ? '#080808' : '#FFFFFF') : isLight ? '#080808' : '#3B3B3B',
                  }}
                  className={`h-2.5 cursor-pointer border transition-all ${
                    selected ? 'w-7' : 'w-3 hover:border-white'
                  }`}
                />
              );
            })}
          </div>

          <p
            className={`font-mono text-[11px] uppercase tracking-wider ${
              isLight ? 'text-[#404040]' : 'text-[#737373]'
            }`}
          >
            Swipe, drag, or click side cards
          </p>
        </div>
      )}
    </div>
  );
}
