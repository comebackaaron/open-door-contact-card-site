import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Méthode", href: "#approche" },
  { label: "Formules", href: "#tarifs" },
  { label: "Projets", href: "#realisations" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar(): React.ReactNode {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-fogline/80 bg-white/95 shadow-[0_12px_40px_-24px_rgba(15,23,42,.35)] backdrop-blur-xl" : "bg-white/75 backdrop-blur-md"}`}>
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between gap-5 px-5 lg:px-8">
        <a data-testid="navbar-logo-link" href="#accueil" className="flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal/10"><Logo className="h-5 w-7" /></span>
          <span className="font-serif text-[15px] font-semibold tracking-[0.2em] text-ink sm:text-[17px]">AARON WEB<span className="text-royal"> & </span>SERVICES</span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-fogline bg-fog/75 p-1.5 lg:flex" aria-label="Navigation principale">
          {LINKS.map((l) => (
            <a key={l.href} data-testid={`nav-link-${l.href.slice(1)}`} href={l.href} className="rounded-full px-4 py-2.5 text-[13px] font-semibold text-body transition-all hover:bg-white hover:text-royal hover:shadow-sm">{l.label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a data-testid="nav-cta-phone-button" href="tel:+33668277776" className="hidden rounded-full border border-fogline px-4 py-3 text-[12px] font-bold text-ink transition-colors hover:border-royal/40 hover:text-royal xl:inline-flex">06 68 27 77 76</a>
          <a data-testid="nav-cta-devis-button" href="#contact" className="hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-royal sm:inline-flex">Parler de mon projet <ArrowUpRight className="h-4 w-4" /></a>
          <button data-testid="nav-mobile-toggle" onClick={() => setOpen((v) => !v)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-fogline bg-white text-ink lg:hidden" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}>{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>

      <AnimatePresence>
        {open && <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .22 }} className="border-t border-fogline bg-white px-5 pb-6 pt-3 shadow-xl lg:hidden" data-testid="nav-mobile-menu">
          {[...LINKS, { label: "Contact", href: "#contact" }].map((l, i) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-fogline py-4 text-base font-bold text-ink"><span><span className="mr-3 font-mono text-xs text-royal">0{i + 1}</span>{l.label}</span><ArrowUpRight className="h-4 w-4 text-mist" /></a>)}
          <a href="tel:+33668277776" className="mt-5 block rounded-full bg-ink px-5 py-4 text-center text-sm font-bold text-white">Appeler — 06 68 27 77 76</a>
        </motion.div>}
      </AnimatePresence>
    </header>
  );
}
