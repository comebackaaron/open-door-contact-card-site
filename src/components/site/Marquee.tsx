const ITEMS = ["Création de sites web", "Refonte & modernisation", "Maintenance & sécurité", "Assistance à distance", "Solutions sur-mesure", "Le Havre → France entière"];

function row(clone: boolean): React.ReactNode {
  return <div aria-hidden={clone} className="flex shrink-0 items-center">{ITEMS.map((item, i) => <span key={item + i} className="flex items-center gap-7 pr-7 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 sm:text-xs">{item}<span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-royal-pale">✳</span></span>)}</div>;
}

export default function Marquee(): React.ReactNode {
  return <div data-testid="services-editorial-marquee" className="relative z-10 overflow-hidden border-y border-white/10 bg-[#10141D] py-5"><div className="flex w-max animate-marquee">{row(false)}{row(true)}</div></div>;
}
