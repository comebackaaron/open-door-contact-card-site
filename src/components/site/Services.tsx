import { ArrowUpRight, Check, Code2, Globe2, LifeBuoy, MonitorSmartphone, Palette, ShieldCheck, Workflow } from "lucide-react";
import { Eyebrow, Reveal, prefillService } from "./primitives";

const SERVICES = [
  { slug:"creation-sites", icon:MonitorSmartphone, number:"01", title:"Création de sites web", tag:"Vitrine & présentation", desc:"Un site professionnel pour présenter votre activité, vos services et votre univers avec une identité visuelle cohérente.", items:["Structure claire et navigation intuitive","Design adapté aux mobiles et tablettes","Pages organisées autour de vos contenus","Contact direct et formulaire selon le besoin"] },
  { slug:"refonte-site", icon:Palette, number:"02", title:"Refonte & modernisation", tag:"Design & expérience", desc:"Votre site a besoin d'un nouveau souffle ? Je peux retravailler son apparence, son organisation et le confort de navigation.", items:["Analyse de l'existant et des besoins","Nouvelle direction visuelle","Amélioration de l'affichage mobile","Mise en valeur des informations importantes"] },
  { slug:"maintenance-web", icon:ShieldCheck, number:"03", title:"Maintenance web", tag:"Suivi & évolutions", desc:"Un site demande un minimum d'attention. Selon la solution utilisée, je peux vous accompagner sur les mises à jour et les ajustements.", items:["Corrections et ajustements ciblés","Vérifications de fonctionnement","Petites évolutions de contenu","Conseils pour le suivi du site"] },
  { slug:"assistance-informatique", icon:LifeBuoy, number:"04", title:"Assistance informatique", tag:"Aide & accompagnement", desc:"Un problème avec un outil numérique ou une manipulation ? Nous faisons le point et voyons comment vous accompagner à distance.", items:["Aide sur les usages numériques courants","Accompagnement à la configuration","Explications sans jargon inutile","Diagnostic préalable selon le problème"] },
  { slug:"solutions-digitales", icon:Workflow, number:"05", title:"Outils & automatisations", tag:"Fonctions utiles", desc:"Des petites solutions web peuvent simplifier votre organisation : formulaires, pages dédiées, outils de suivi ou automatisations simples.", items:["Formulaires et demandes en ligne","Interfaces adaptées à un besoin précis","Organisation de données et tableaux simples","Étude de faisabilité avant réalisation"] },
  { slug:"conseil-accompagnement", icon:Globe2, number:"06", title:"Conseil numérique", tag:"Clarifier & choisir", desc:"Vous avez une idée mais ne savez pas par où commencer ? Je vous aide à clarifier le besoin et à identifier les possibilités.", items:["Échange autour de votre projet","Conseils sur les solutions possibles","Aide à la préparation des contenus","Explications pour rester autonome"] },
];

export default function Services(): React.ReactNode {
  return (
    <section id="services" data-testid="services-section" className="relative overflow-hidden bg-[#070B13] py-24 text-white lg:py-32">
      <div className="absolute -right-48 top-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div><Eyebrow light>Ce que je peux construire avec vous</Eyebrow><h2 className="mt-5 max-w-3xl text-4xl font-black leading-[1.02] tracking-[-.055em] sm:text-5xl lg:text-6xl">Des solutions numériques<br /><span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">qui servent votre activité.</span></h2></div>
          <p className="max-w-md text-base leading-[1.9] text-slate-400">Du site vitrine à l'aide informatique, je m'intéresse à la manière dont la technologie peut rendre votre quotidien plus simple et votre présence en ligne plus claire.</p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => <Reveal key={service.slug} delay={(index % 3) * .07} data-testid={"service-card-" + service.slug} className="h-full"><article className="group flex h-full flex-col rounded-[26px] border border-white/10 bg-[#101927] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-cyan-300/25 hover:bg-[#142033] hover:shadow-[0_25px_70px_-35px_rgba(34,211,238,.18)] sm:p-8">
            <div className="flex items-start justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-cyan-400/15 to-blue-500/10 text-cyan-200"><service.icon className="h-5 w-5" /></span><span className="font-mono text-[10px] font-bold text-slate-600">{service.number}</span></div>
            <span className="mt-6 w-fit rounded-full border border-white/10 bg-white/[.035] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[.16em] text-cyan-200">{service.tag}</span>
            <h3 className="mt-4 text-xl font-black tracking-tight text-white">{service.title}</h3>
            <p className="mt-3 text-sm leading-[1.85] text-slate-400">{service.desc}</p>
            <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-5">{service.items.map((item) => <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" strokeWidth={3} />{item}</li>)}</ul>
            <button type="button" onClick={() => prefillService(service.title)} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:gap-3 hover:text-white">Parler de ce service <ArrowUpRight className="h-4 w-4" /></button>
          </article></Reveal>)}
        </div>

        <Reveal delay={.12}>
          <div className="mt-16 grid overflow-hidden rounded-[28px] border border-white/10 bg-[#101927] md:grid-cols-[1fr_1fr]">
            <div className="relative min-h-[260px] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=88" alt="Baies de serveurs et infrastructure informatique" className="absolute inset-0 h-full w-full object-cover opacity-75" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#101927]/10 via-[#101927]/20 to-[#101927]" />
              <div className="absolute bottom-5 left-5 rounded-xl border border-white/15 bg-black/40 px-4 py-3 backdrop-blur"><p className="font-mono text-[9px] uppercase tracking-widest text-cyan-200">Infrastructure & numérique</p><p className="mt-1 text-sm font-bold text-white">La technologie au service du concret.</p></div>
            </div>
            <div className="p-7 sm:p-10"><div className="flex items-center gap-2 text-cyan-300"><Code2 className="h-5 w-5" /><span className="font-mono text-[10px] font-bold uppercase tracking-[.19em]">Une approche pragmatique</span></div><h3 className="mt-5 text-2xl font-black leading-tight text-white sm:text-3xl">Pas de technologie pour faire joli.</h3><p className="mt-4 text-sm leading-[1.9] text-slate-400">Le bon outil est celui qui répond à votre besoin. Je privilégie une interface compréhensible, des fonctions utiles et une solution dont vous connaissez le fonctionnement.</p><a href="#contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-xs font-black text-[#06111B] transition hover:bg-white">Parlons de votre besoin <ArrowUpRight className="h-4 w-4" /></a></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
