const ITEMS = ["DÉVELOPPEMENT WEB", "HTML · CSS · JAVASCRIPT", "INTERFACES RESPONSIVE", "OUTILS NUMÉRIQUES", "MAINTENANCE & ASSISTANCE", "APPRENDRE · TESTER · CONSTRUIRE", "LE HAVRE → FRANCE ENTIÈRE"];

function row(clone: boolean): React.ReactNode {
  return (
    <div aria-hidden={clone} className="flex shrink-0 items-center">
      {ITEMS.map((item, index) => (
        <span key={item + index} className="flex items-center gap-7 pr-7 font-mono text-[10px] font-bold tracking-[.2em] text-slate-200 sm:text-xs">
          {item}
          <span className="h-2 w-2 rotate-45 bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,.8)]" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee(): React.ReactNode {
  return (
    <div data-testid="services-editorial-marquee" className="relative z-10 overflow-hidden border-y border-cyan-300/15 bg-[#0C1422] py-5">
      <div className="flex w-max animate-marquee">{row(false)}{row(true)}</div>
    </div>
  );
}
