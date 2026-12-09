import { Check, Compass, LayoutDashboard, LifeBuoy, MonitorSmartphone, RefreshCw, ShieldCheck } from "lucide-react";
import { Eyebrow, Reveal } from "./primitives";

const SERVICES = [
  {
    slug: "creation-sites",
    icon: MonitorSmartphone,
    title: "Création de sites web",
    badge: "Clé en main",
    desc: "Sites vitrines modernes, adaptés aux mobiles et conçus pour présenter votre activité sous son meilleur jour.",
    deliverables: ["Design unique", "Responsive mobile & tablette", "SEO local", "Nom de domaine & SSL"],
  },
  {
    slug: "refonte-site",
    icon: RefreshCw,
    title: "Refonte de site",
    badge: "Second souffle",
    desc: "Modernisation de votre site existant pour une présentation plus claire, actuelle et agréable à parcourir.",
    deliverables: ["Audit ergonomique", "Design contemporain", "Migration de contenu", "Chargement optimisé"],
  },
  {
    slug: "maintenance-web",
    icon: ShieldCheck,
    title: "Maintenance web",
    badge: "Sérénité",
    desc: "Mises à jour, petites améliorations et suivi régulier pour garder votre site au top toute l'année.",
    deliverables: ["Mises à jour régulières", "Sauvegardes", "Corrections rapides", "Suivi mensuel"],
  },
  {
    slug: "assistance-informatique",
    icon: LifeBuoy,
    title: "Assistance informatique",
    badge: "Dépannage express",
    desc: "Aide à distance pour résoudre vos problèmes et vous guider dans vos outils numériques du quotidien.",
    deliverables: ["Diagnostic immédiat", "Téléassistance", "Messagerie & logiciels", "Conseils d'usage"],
  },
  {
    slug: "solutions-digitales",
    icon: LayoutDashboard,
    title: "Solutions digitales",
    badge: "Sur-mesure",
    desc: "Mise en place d'outils simples — prise de rendez-vous, formulaires, tableaux de bord — pour faciliter votre organisation.",
    deliverables: ["Formulaires intelligents", "Réservation en ligne", "Tableaux de bord", "Outils connectés"],
  },
  {
    slug: "conseil-accompagnement",
    icon: Compass,
    title: "Conseil & accompagnement",
    badge: "À vos côtés",
    desc: "Un accompagnement adapté à votre projet, de l'idée aux prochaines étapes, sans jargon technique.",
    deliverables: ["Choix d'hébergement", "Cahier des charges", "Feuille de route", "Formation autonome"],
  },
];

export default function Services(): React.ReactNode {
  return (
    <section id="services" data-testid="services-section" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <Eyebrow>Ce que je propose</Eyebrow>
          <h2 className="mt-5 font-sans text-3xl font-black tracking-[-0.03em] text-ink sm:text-4xl lg:text-[3rem] lg:leading-[1.06]">
            Des services numériques<br />pensés pour vos besoins.
          </h2>
          <p className="mt-5 text-lg text-body">
            Un seul interlocuteur pour créer, améliorer et faire évoluer votre présence en ligne.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08} data-testid={`service-card-${s.slug}`} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-fogline bg-fog/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-royal/40 hover:bg-white hover:shadow-[0_28px_55px_-30px_rgba(37,99,235,0.4)]">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-royal shadow-sm transition-colors duration-300 group-hover:bg-royal group-hover:text-white">
                    <s.icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-mist">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-sans text-xl font-extrabold tracking-[-0.02em] text-ink">{s.title}</h3>
                <span className="mt-2.5 w-fit rounded-full border border-royal/20 bg-royal/5 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-royal">
                  {s.badge}
                </span>
                <p className="mt-4 text-[15px] leading-relaxed text-body">{s.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-fogline pt-5">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-[13.5px] text-body">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" strokeWidth={3} />
                      {d}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
