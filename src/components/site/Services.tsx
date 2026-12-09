import { ArrowUpRight, Check, Compass, LayoutDashboard, LifeBuoy, MonitorSmartphone, RefreshCw, ShieldCheck } from "lucide-react";
import { Eyebrow, Reveal } from "./primitives";

const SERVICES = [
  { slug: "creation-sites", icon: MonitorSmartphone, title: "Création de sites web", badge: "Pour lancer votre présence", desc: "Un site vitrine clair, rapide et adapté au mobile pour donner confiance dès le premier regard.", deliverables: ["Design adapté à votre activité", "Mobile, tablette & ordinateur", "Bases du référencement naturel", "Formulaire et contact direct"] },
  { slug: "refonte-site", icon: RefreshCw, title: "Refonte de site", badge: "Pour repartir sur de bonnes bases", desc: "Votre site mérite mieux qu'un simple coup de peinture : on repense son apparence et son parcours.", deliverables: ["Analyse de l'existant", "Nouvelle direction visuelle", "Contenus réorganisés", "Performance améliorée"] },
  { slug: "maintenance-web", icon: ShieldCheck, title: "Maintenance web", badge: "Pour rester serein", desc: "Un suivi régulier pour garder votre site à jour, stable et agréable à utiliser.", deliverables: ["Mises à jour suivies", "Sauvegardes selon le projet", "Petites corrections", "Conseils de sécurité"] },
  { slug: "assistance-informatique", icon: LifeBuoy, title: "Assistance informatique", badge: "Pour débloquer le quotidien", desc: "Un accompagnement à distance pour résoudre vos difficultés informatiques et reprendre la main.", deliverables: ["Diagnostic de votre besoin", "Aide à la configuration", "Messagerie & logiciels", "Explications pas à pas"] },
  { slug: "solutions-digitales", icon: LayoutDashboard, title: "Solutions digitales", badge: "Pour gagner du temps", desc: "Des outils simples qui facilitent vos échanges, vos demandes clients et votre organisation.", deliverables: ["Formulaires adaptés", "Prise de rendez-vous", "Outils connectés", "Tableaux de suivi"] },
  { slug: "conseil-accompagnement", icon: Compass, title: "Conseil & accompagnement", badge: "Pour faire les bons choix", desc: "Vous avez une idée mais ne savez pas par où commencer ? On clarifie les priorités ensemble.", deliverables: ["Cadrage du projet", "Choix des outils", "Plan d'action concret", "Prise en main"] },
];

export default function Services(): React.ReactNode {
  return <section id="services" data-testid="services-section" className="relative overflow-hidden bg-white py-24 lg:py-32">
    <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-royal/5 blur-3xl" />
    <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
      <Reveal className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
        <div><Eyebrow>Expertises & solutions</Eyebrow><h2 className="mt-5 max-w-xl text-4xl font-black leading-[1.02] tracking-[-.05em] text-ink sm:text-5xl lg:text-6xl">Le bon outil.<br/><span className="text-royal">Le bon accompagnement.</span></h2></div>
        <div className="flex flex-col gap-5 lg:items-end"><p className="max-w-xl text-lg leading-relaxed text-body">De la première idée à la mise en ligne, je vous aide à choisir une solution utile, lisible et adaptée à votre activité.</p><a href="#contact" className="inline-flex w-fit items-center gap-2 border-b border-royal pb-2 text-sm font-bold text-ink transition-colors hover:text-royal">Parlons de votre besoin <ArrowUpRight className="h-4 w-4"/></a></div>
      </Reveal>
      <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {SERVICES.map((s, i) => <Reveal key={s.slug} delay={(i % 3) * .07} data-testid={`service-card-${s.slug}`} className="h-full">
          <article className="group relative flex h-full min-h-[330px] flex-col overflow-hidden rounded-[26px] border border-fogline bg-[#F8FAFE] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-royal/35 hover:bg-white hover:shadow-[0_30px_70px_-38px_rgba(25,55,115,.32)] sm:p-8">
            <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-[90px] bg-royal/[0.045] transition-all duration-500 group-hover:h-40 group-hover:w-40"/>
            <div className="relative flex items-center justify-between"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-royal shadow-[0_8px_24px_-14px_rgba(20,40,90,.35)] transition-all group-hover:bg-royal group-hover:text-white"><s.icon className="h-6 w-6"/></span><span className="font-mono text-xs font-semibold tracking-widest text-mist">0{i+1} / 06</span></div>
            <span className="relative mt-8 text-[10px] font-bold uppercase tracking-[.18em] text-royal">{s.badge}</span>
            <h3 className="relative mt-2 text-2xl font-extrabold tracking-[-.035em] text-ink">{s.title}</h3>
            <p className="relative mt-3 text-[14px] leading-relaxed text-body">{s.desc}</p>
            <ul className="relative mt-6 space-y-2 border-t border-fogline pt-5">{s.deliverables.map((d)=><li key={d} className="flex items-center gap-2.5 text-[13px] text-body"><Check className="h-3.5 w-3.5 text-royal" strokeWidth={3}/>{d}</li>)}</ul>
            <a href="#contact" className="relative mt-auto flex items-center justify-between pt-7 text-sm font-bold text-ink transition-colors group-hover:text-royal"><span>Parler de ce service</span><span className="flex h-9 w-9 items-center justify-center rounded-full border border-fogline bg-white transition-all group-hover:border-royal group-hover:bg-royal group-hover:text-white"><ArrowUpRight className="h-4 w-4"/></span></a>
          </article>
        </Reveal>)}
      </div>
    </div>
  </section>;
}
