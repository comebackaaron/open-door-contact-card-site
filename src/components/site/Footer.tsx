import { ArrowUpRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";

const NAV=[{label:"Services",href:"#services"},{label:"Méthode",href:"#approche"},{label:"Formules",href:"#tarifs"},{label:"Projets",href:"#realisations"},{label:"Questions",href:"#faq"},{label:"Contact",href:"#contact"}];

export default function Footer(): React.ReactNode {
  return <footer data-testid="footer-main" className="relative overflow-hidden bg-[#0B0F17] pb-7 pt-20 text-white">
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-royal/70 to-transparent"/>
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-[1.3fr_.7fr_1fr]">
        <div className="max-w-md"><a href="#accueil" data-testid="footer-brand-logo" className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10"><Logo className="h-5 w-7"/></span><span className="font-serif text-base font-semibold tracking-[.2em]">AARON WEB<span className="text-[#9BB9FF]"> & </span>SERVICES</span></a><p className="mt-6 max-w-sm text-sm leading-[1.8] text-white/45">Création de sites web, refonte et assistance numérique. Un accompagnement clair, basé au Havre et disponible à distance partout en France.</p><a href="#contact" className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-bold transition-all hover:border-[#9BB9FF] hover:bg-white/5">Construire mon projet <ArrowUpRight className="h-4 w-4"/></a></div>
        <nav aria-label="Navigation pied de page"><p className="mb-5 text-[10px] font-bold uppercase tracking-[.2em] text-white/35">Explorer</p><div className="grid gap-3">{NAV.map(l=><a key={l.href} href={l.href} className="w-fit text-sm text-white/60 transition-colors hover:text-white">{l.label}</a>)}</div></nav>
        <div><p className="mb-5 text-[10px] font-bold uppercase tracking-[.2em] text-white/35">Restons en contact</p><div className="grid gap-4"><a href="tel:+33668277776" className="flex items-center gap-3 text-sm font-semibold text-white/80 hover:text-[#9BB9FF]"><Phone className="h-4 w-4 text-[#9BB9FF]"/>06 68 27 77 76</a><a href="mailto:aaronhubert443@gmail.com" className="flex items-center gap-3 break-all text-sm text-white/60 hover:text-[#9BB9FF]"><Mail className="h-4 w-4 shrink-0 text-[#9BB9FF]"/>aaronhubert443@gmail.com</a><span className="flex items-center gap-3 text-sm text-white/45"><MapPin className="h-4 w-4 text-[#9BB9FF]"/>Le Havre, Normandie</span></div></div>
      </div>
      <div className="flex flex-col justify-between gap-5 pt-7 sm:flex-row sm:items-center"><p data-testid="footer-copyright-text" className="text-[11px] text-white/35">© {new Date().getFullYear()} Aaron Web & Services. Tous droits réservés.</p><div className="flex items-center gap-5"><span className="text-[10px] uppercase tracking-[.16em] text-white/30">Le Havre · France entière</span><a href="#accueil" aria-label="Retour en haut" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all hover:-translate-y-1 hover:border-[#9BB9FF] hover:bg-[#9BB9FF] hover:text-ink"><ArrowUp className="h-4 w-4"/></a></div></div>
    </div>
    <div aria-hidden="true" className="pointer-events-none mt-12 select-none overflow-hidden"><p className="whitespace-nowrap text-center font-serif text-[8vw] font-semibold leading-none tracking-[.24em] text-white/[.035]">AARON WEB & SERVICES</p></div>
  </footer>;
}

