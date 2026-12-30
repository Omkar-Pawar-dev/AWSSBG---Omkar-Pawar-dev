const TICKER_ITEMS = [
  'AWS SBG @ RMDSTIC',
  'PUNE // FOUNDING CHAPTER',
  '7 HANDS-ON TRACKS',
  'SHIP > SLIDES',
  'OPEN TO ALL BRANCHES',
  'CLOUD • AI • DEVOPS • WEB',
];

export function BuilderTicker() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="zine-only sbg-marquee overflow-hidden border-b border-[#3B3B3B] bg-[#FF6200] py-2.5 text-[#080808]"
    >
      <div className="sbg-marquee-track font-mono text-xs font-bold uppercase tracking-[0.14em]">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center whitespace-nowrap">
            <span className="px-5">{item}</span>
            <span className="text-[#080808]/60">//</span>
          </span>
        ))}
      </div>
    </div>
  );
}
