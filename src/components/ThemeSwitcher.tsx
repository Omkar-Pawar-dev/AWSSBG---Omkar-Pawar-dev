import { Palette } from 'lucide-react';

export type SiteTheme = 'zine' | 'builder';

interface ThemeSwitcherProps {
  theme: SiteTheme;
  onToggle: () => void;
}

export function ThemeSwitcher({ theme, onToggle }: ThemeSwitcherProps) {
  const nextLabel = theme === 'zine' ? 'Builder Grid' : 'Tactile Zine';
  const currentLabel = theme === 'zine' ? 'Tactile Zine' : 'Builder Grid';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch theme to ${nextLabel}. Current theme: ${currentLabel}`}
      aria-pressed={theme === 'zine'}
      className="sbg-switcher-btn fixed bottom-5 right-5 z-50 inline-flex cursor-pointer items-center gap-2.5 border border-white bg-[#080808] px-3.5 py-2.5 font-mono text-xs uppercase tracking-wider text-white transition-all hover:border-[#FF6200] hover:text-[#FF6200]"
    >
      <Palette className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[9px] text-[#A3A3A3]">Theme • Switch</span>
        <span className="mt-0.5 font-medium text-white">{currentLabel}</span>
      </span>
    </button>
  );
}
