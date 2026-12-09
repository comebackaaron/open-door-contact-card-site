import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Check, Clock } from "lucide-react";
import { EASE, Eyebrow } from "./primitives";

const NODES = [
  { id: "site", cls: "right-[5%] top-[2%]", dot: "bg-royal", title: "SITE VITRINE", sub: "Design sur-mesure" },
  { id: "refonte", cls: "left-[26%] top-[20%]", dot: "bg-ink", title: "REFONTE", sub: "Version modernisée" },
  { id: "seo", cls: "left-0 top-[40%]", dot: "bg-royal", title: "SEO LOCAL", sub: "✓ Visible sur Google", blue: true },
  { id: "maintenance", cls: "right-0 top-[46%] opacity-60", dot: "bg-mist", title: "MAINTENANCE", sub: "Suivi & sécurité" },
  { id: "assistance", cls: "left-[4%] bottom-[16%]", dot: "bg-ink", title: "ASSISTANCE", sub: "À distance, 6 j/7" },
];

const PATHS = [
  "M470 60 C390 75 330 95 300 130",
  "M255 165 C195 190 145 210 110 245",
  "M310 195 C360 225 420 250 480 270",
  "M105 290 C110 335 130 380 165 415",
  "M225 450 C265 470 295 485 335 505",
  "M420 505 C470 495 510 465 545 435",
];

function Node({ n, i }: { n: (typeof NODES)[number]; i: number }): React.ReactNode {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.55 + i * 0.14, ease: EASE }}
      className={`absolute z-10 ${n.cls}`}
    >
      <div className="floaty" style={{ animationDelay: `${i * 0.55}s` }}>
        <div className="min-w-[130px] rounded-2xl border border-fogline bg-white/95 px-4 py-3 shadow-[0_18px_40px_-16px_rgba(14,17,22,0.18)] sm:min-w-[150px]">
          <p className="flex items-center gap-2 text-[11px] font-extrabold tracking-[0.04em] text-ink sm:text-[12.5px]">
            <span className={`h-2 w-2 shrink-0 rounded-full ${n.dot}`} />
            {n.title}
          </p>
          <p className={`mt-1.5 pl-4 text-[11.5px] leading-snug sm:text-[13px] ${n.blue === true ? "font-semibold text-royal" : "text-mist"}`}>{n.sub}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero(): React.ReactNode {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 16 });
  const sy = useSpring(my, { stiffness: 50, damping: 16 });
  const dx = useTransform(sx, (v) => v * 12);
  const dy = useTransform(sy, (v) => v * 12);

  const onMove = (e: React.MouseEvent<HTMLElement>): void => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const lines = [
    <>Le digital,</>,
    <>
      en toute <span className="text-royal">simplicité</span>
    </>,
  ];

  return (
    <section id="accueil" data-testid="hero-section" onMouseMove={onMove} className="relative overflow-hidden bg-fog pb-20 pt-32 lg:pb-24 lg:pt-40">
      <div className="trame absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(65%_55%_at_70%_20%,rgba(37,99,235,0.08),transparent_70%)]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <Eyebrow>Services numériques à distance</Eyebrow>
          </motion.div>

          <h1
            data-testid="hero-headline-reveal"
            className="mt-6 font-sans text-[clamp(2.5rem,6vw,4.6rem)] font-black leading-[1.02] tracking-[-0.035em] text-ink"
          >
            {lines.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-0.5">
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: EASE }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            data-testid="hero-subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-6 max-w-lg text-[17px] leading-relaxed text-body"
          >
            Création de sites web, refonte, maintenance et assistance informatique à distance.
            Basé au Havre, je donne vie à vos projets numériques avec une approche claire et soignée.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.72, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              data-testid="hero-cta-start-project"
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-[15px] font-bold text-white shadow-[0_18px_35px_-14px_rgba(14,17,22,0.55)] transition-all hover:-translate-y-0.5 hover:bg-royal"
            >
              Discutons de mon projet <span aria-hidden="true">→</span>
            </a>
            <a
              data-testid="hero-cta-explore-services"
              href="#services"
              className="inline-flex items-center gap-2.5 rounded-full border border-fogline bg-white px-7 py-4 text-[15px] font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-royal/50"
            >
              Découvrir mes services
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-7 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-mist"
          >
            Réponse sous 24 h · Du lundi au samedi · Le Havre & France entière
          </motion.p>
        </div>

        <motion.div
          data-testid="hero-interactive-orb"
          style={{ x: dx, y: dy }}
          className="relative h-[520px] sm:h-[560px]"
          aria-label="Schéma de vos outils numériques connectés"
        >
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 560" fill="none" aria-hidden="true">
            {PATHS.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                stroke="#8FA6E8"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.9 + i * 0.16, ease: "easeInOut" }}
              />
            ))}
          </svg>

          {NODES.map((n, i) => (
            <Node key={n.id} n={n} i={i} />
          ))}

          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 1.35, ease: EASE }}
            className="absolute bottom-[1%] left-[36%] z-10"
          >
            <div className="floaty" style={{ animationDelay: "1.6s" }}>
              <div className="min-w-[130px] rounded-2xl border border-fogline bg-white/95 px-4 py-3 shadow-[0_18px_40px_-16px_rgba(14,17,22,0.18)]">
                <p className="flex items-center gap-2 text-[11px] font-extrabold tracking-[0.04em] text-ink sm:text-[12.5px]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-royal" />
                  PERFORMANCE
                </p>
                <div className="mt-2 flex items-end gap-1.5 pl-4" aria-hidden="true">
                  {[14, 22, 10, 18].map((h, k) => (
                    <span key={k} className="w-2.5 rounded-full bg-royal" style={{ height: `${h}px`, opacity: k === 1 ? 1 : 0.45 }} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 1.5, ease: EASE }}
            className="absolute bottom-[6%] right-[3%] z-10"
          >
            <div className="floaty" style={{ animationDelay: "2.1s" }}>
              <div className="min-w-[150px] rounded-[22px] bg-ink p-5 text-white shadow-[0_25px_50px_-18px_rgba(14,17,22,0.6)] sm:min-w-[170px]">
                <p className="flex items-center gap-2 text-[11px] font-extrabold tracking-[0.04em] sm:text-[12.5px]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-royal" />
                  <Clock className="h-3.5 w-3.5 text-royal-pale" />
                </p>
                <p className="mt-1.5 text-3xl font-black tracking-tight sm:text-4xl">&lt;&nbsp;24&nbsp;h</p>
                <p className="mt-0.5 text-[12.5px] leading-snug text-white/75">Délai de réponse</p>
                <p className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.22em] text-white/40">Le Havre & France entière</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.1 }}
        className="relative mx-auto mt-4 flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-5"
      >
        <span data-testid="hero-trust-badge" className="flex items-center gap-2 text-[12.5px] font-semibold text-body">
          <Check className="h-3.5 w-3.5 text-royal" strokeWidth={3} /> Devis gratuit sous 24 h
        </span>
        <span className="flex items-center gap-2 text-[12.5px] font-semibold text-body">
          <Check className="h-3.5 w-3.5 text-royal" strokeWidth={3} /> Sans jargon technique
        </span>
        <span className="flex items-center gap-2 text-[12.5px] font-semibold text-body">
          <Check className="h-3.5 w-3.5 text-royal" strokeWidth={3} /> Vous êtes 100 % propriétaire
        </span>
      </motion.div>
    </section>
  );
}
