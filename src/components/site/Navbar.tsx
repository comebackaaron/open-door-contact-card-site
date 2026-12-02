import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Approche", href: "#approche" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Réalisations", href: "#realisations" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar(): React.ReactNode {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = (): void => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled ? "border-fogline bg-fog/90 shadow-[0_10px_35px_-20px_rgba(14,17,22,0.4)] backdrop-blur-xl" : "border-transparent bg-fog/70 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-4 px-5">
        <a data-testid="navbar-logo-link" href="#accueil" className="flex items-center gap-3.5">
          <Logo className="h-6 w-8" />
          <span className="font-serif text-[17px] font-semibold tracking-[0.24em] text-ink sm:text-lg">
            AARON&nbsp;WEB<span className="text-royal">&nbsp;&&nbsp;</span>SERVICES
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {LINKS.map((l) => (
            <a
              key={l.href}
              data-testid={`nav-link-${l.href.slice(1)}`}
              className="text-[13.5px] font-medium text-body transition-colors hover:text-royal"
              href={l.href}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            data-testid="nav-cta-phone-button"
            href="tel:+33668277776"
            className="hidden items-center gap-2 rounded-full border border-fogline bg-white px-4 py-2.5 text-[13px] font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-royal/50 md:inline-flex"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-royal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-royal" />
            </span>
            06 68 27 77 76
          </a>
          <a
            data-testid="nav-cta-devis-button"
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13.5px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-royal"
          >
            Discutons <span aria-hidden="true">→</span>
          </a>
          <button
            data-testid="nav-mobile-toggle"
            onClick={() => {
              setOpen((o) => !o);
            }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-fogline bg-white lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-t border-fogline bg-white/97 px-5 py-4 backdrop-blur-xl lg:hidden"
            data-testid="nav-mobile-menu"
          >
            {[...LINKS, { label: "Contact", href: "#contact" }].map((l) => (
              <a key={l.href} href={l.href} onClick={() => {
                setOpen(false);
              }} className="block rounded-xl px-4 py-3 text-base font-bold text-ink transition-colors hover:bg-fog">
                {l.label}
              </a>
            ))}
            <a href="tel:+33668277776" className="mt-2 block rounded-xl bg-ink px-4 py-3.5 text-center text-base font-bold text-white">
              Appeler — 06 68 27 77 76
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
