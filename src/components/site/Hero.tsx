import { motion } from "framer-motion";
import { ArrowUpRight, Check, Code2, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import { EASE, Eyebrow } from "./primitives";

const SERVICES = [
  { icon: Globe2, label: "Site vitrine", detail: "Une présence claire et professionnelle" },
  { icon: Code2, label: "Refonte web", detail: "Un site modernisé et plus efficace" },
  { icon: ShieldCheck, label: "Suivi & assistance", detail: "Un interlocuteur quand vous en avez besoin" },
];

export default function Hero(): React.ReactNode {
  return (
    <section id="accueil" data-testid="hero-section" className="relative isolate overflow-hidden bg-[#F7F9FD] pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -right-32 top-12 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.12),transparent_68%)]" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.07),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.32]" style={{ backgroundImage: "linear-gradient(rgba(37,99,235,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,.10) 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <Eyebrow>Le digital, simplement — depuis Le Havre</Eyebrow>
          </motion.div>

          <motion.h1
            data-testid="hero-headline-reveal"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="mt-7 max-w-[650px] font-sans text-[clamp(2.8rem,6.2vw,5.25rem)] font-black leading-[0.98] tracking-[-0.055em] text-ink"
          >
            Votre activité mérite
            <span className="mt-1 block text-royal">un site à sa hauteur.</span>
          </motion.h1>

          <motion.p
            data-testid="hero-subtitle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
            className="mt-7 max-w-xl text-[17px] leading-[1.8] text-body sm:text-[18px]"
          >
            Création de sites web, refonte et assistance informatique. Je vous aide à présenter votre activité avec clarté et à avancer sereinement dans vos projets numériques, à distance partout en France.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a data-testid="hero-cta-start-project" href="#contact" className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-[15px] font-bold text-white shadow-[0_18px_40px_-18px_rgba(14,17,22,0.65)] transition-all hover:-translate-y-1 hover:bg-royal">
              Parler de mon projet
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a data-testid="hero-cta-explore-services" href="#services" className="inline-flex items-center gap-2 rounded-full border border-fogline bg-white/80 px-7 py-4 text-[15px] font-bold text-ink transition-all hover:-translate-y-1 hover:border-royal/40 hover:bg-white">
              Voir les services
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.55 }} className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {["Devis gratuit", "Sans jargon technique", "Vous gardez vos accès"].map((item) => (
              <span key={item} className="flex items-center gap-2 text-[12.5px] font-semibold text-body">
                <Check className="h-4 w-4 text-royal" strokeWidth={3} />
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          data-testid="hero-interactive-orb"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="relative mx-auto w-full max-w-[570px]"
          aria-label="Aperçu des services Aaron Web et Services"
        >
          <div className="absolute -right-5 -top-6 h-28 w-28 rounded-full border border-royal/15" aria-hidden="true" />
          <div className="absolute -bottom-8 -left-7 h-36 w-36 rounded-full bg-royal/10 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/80 bg-white p-3 shadow-[0_35px_90px_-42px_rgba(20,35,75,0.42)] sm:p-4">
            <div className="flex items-center justify-between border-b border-fogline px-3 pb-3 pt-1">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F28B82]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F6C65B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#75C69A]" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist">Votre présence en ligne</span>
              <Sparkles className="h-4 w-4 text-royal" />
            </div>

            <div className="relative mt-3 overflow-hidden rounded-[22px] bg-ink p-6 text-white sm:p-8">
              <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -right-4 -top-8 h-44 w-44 rounded-full border border-white/10" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.17em] text-white/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#79A7FF]" />
                  Aaron Web & Services
                </div>
                <p className="mt-8 max-w-sm text-3xl font-black leading-[1.05] tracking-[-0.04em] sm:text-4xl">
                  Une image professionnelle.
                  <span className="block text-[#8DB2FF]">Un parcours plus simple.</span>
                </p>
                <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/60">Des solutions numériques pensées pour votre activité et vos clients.</p>
                <div className="mt-8 flex items-center gap-2 text-[11px] font-semibold text-white/75">
                  <span className="h-7 w-7 rounded-full bg-royal/90 p-1.5"><Globe2 className="h-full w-full" /></span>
                  Site web · Design · Accompagnement
                </div>
              </div>
            </div>

            <div className="grid gap-2.5 p-1 pt-4 sm:grid-cols-3">
              {SERVICES.map((service, index) => (
                <div key={service.label} className="rounded-2xl border border-fogline bg-[#F8FAFE] p-3.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-royal/10 text-royal">
                    <service.icon className="h-4 w-4" />
                  </div>
                  <p className="mt-3 text-[12px] font-extrabold text-ink">{service.label}</p>
                  <p className="mt-1 text-[10.5px] leading-snug text-mist">{service.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute -bottom-5 right-5 z-10 flex items-center gap-3 rounded-2xl border border-fogline bg-white px-4 py-3 shadow-[0_18px_45px_-22px_rgba(14,17,22,0.4)] sm:-right-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-royal/10 text-royal"><Check className="h-5 w-5" strokeWidth={3} /></span>
            <span><span className="block text-[12px] font-extrabold text-ink">Un seul interlocuteur</span><span className="block text-[10.5px] text-mist">Du premier échange à la mise en ligne</span></span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
