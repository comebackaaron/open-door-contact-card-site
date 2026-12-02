const ITEMS = [
  "Création de sites web",
  "Refonte & modernisation",
  "Maintenance & sécurité",
  "Assistance à distance",
  "Solutions sur-mesure",
  "Le Havre → France entière",
];

function row(clone: boolean): React.ReactNode {
  return (
    <div aria-hidden={clone} className="flex shrink-0 items-center">
      {ITEMS.map((t, i) => (
        <span
          key={i}
          className="flex items-center gap-8 pr-8 font-mono text-[12.5px] font-medium uppercase tracking-[0.28em] text-white/80"
        >
          {t}
          <span className="h-1.5 w-1.5 rounded-full bg-royal-pale" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee(): React.ReactNode {
  return (
    <div data-testid="services-editorial-marquee" className="relative z-10 overflow-hidden border-y border-ink bg-ink py-4.5 py-4">
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
