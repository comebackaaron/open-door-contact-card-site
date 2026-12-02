import { ArrowUp } from "lucide-react";
import Logo from "./Logo";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Approche", href: "#approche" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Réalisations", href: "#realisations" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer(): React.ReactNode {
  return (
    <footer data-testid="footer-main" className="relative overflow-hidden border-t border-ink bg-ink pb-8 pt-20 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-sm">
            <a href="#accueil" data-testid="footer-brand-logo" className="flex items-center gap-3.5">
              <Logo className="h-6 w-8" />
              <span className="font-serif text-[15px] font-semibold tracking-[0.24em] text-white">
                AARON WEB<span className="text-royal-pale">&nbsp;&&nbsp;</span>SERVICES
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              Création de sites web, refonte, maintenance et assistance informatique à distance.
              Artisan du web basé au Havre, Normandie.
            </p>
          </div>

          <nav className="flex flex-col gap-2.5 text-sm" aria-label="Pied de page">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} className="text-white/60 transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5 text-sm">
            <a href="tel:+33668277776" className="font-semibold text-white/80 transition-colors hover:text-royal-pale">
              06 68 27 77 76
            </a>
            <a href="mailto:aaronhubert443@gmail.com" className="text-white/60 transition-colors hover:text-royal-pale">
              aaronhubert443@gmail.com
            </a>
            <span className="text-white/40">Le Havre, Normandie</span>
            <span className="text-white/40">Du lundi au samedi — 9h00 à 19h00</span>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between gap-4 border-t border-white/10 pt-7">
          <p data-testid="footer-copyright-text" className="text-xs text-white/40">
            © {new Date().getFullYear()} Aaron Web & Services — Le Havre. Tous droits réservés.
          </p>
          <a
            href="#accueil"
            aria-label="Retour en haut"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-all hover:-translate-y-0.5 hover:bg-white hover:text-ink"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none mt-10 select-none overflow-hidden">
        <p className="whitespace-nowrap text-center font-serif text-[5.2vw] font-semibold tracking-[0.3em] text-white/[0.06]">
          AARON WEB & SERVICES
        </p>
      </div>
    </footer>
  );
}
