import { ArrowUpRight, Check, Layers3, LifeBuoy, MonitorSmartphone, Sparkles } from "lucide-react";
import { Eyebrow, Reveal, prefillService } from "./primitives";

const PACKS = [
  { id:"essentiel", icon:MonitorSmartphone, tag:"Pour démarrer", title:"Site vitrine", summary:"Une présence en ligne propre et professionnelle pour présenter votre activité.", scope:["Structure des pages et navigation","Design personnalisé selon votre identité","Adaptation mobile, tablette et ordinateur","Coordonnées et prise de contact","Bases techniques et référencement naturel"], note:"Le périmètre est défini selon le nombre de pages et les contenus à intégrer.", featured:false },
  { id:"sur-mesure", icon:Layers3, tag:"Projet personnalisé", title:"Développement sur mesure", summary:"Une interface ou un outil web construit autour d'un besoin précis.", scope:["Étude du besoin et faisabilité","Maquette et direction visuelle","Fonctionnalités adaptées au projet","Intégration et tests des interfaces","Accompagnement à la prise en main"], note:"Chaque fonction est étudiée avant de confirmer le périmètre et le devis.", featured:true },
  { id:"assistance", icon:LifeBuoy, tag:"Selon vos besoins", title:"Suivi & assistance", summary:"Une aide ponctuelle ou un accompagnement pour faire évoluer votre environnement numérique.", scope:["Aide sur les outils et usages courants","Corrections et améliorations du site","Conseils de configuration","Suivi et vérifications selon la solution","Explications pour mieux gérer vos outils"], note:"Intervention et niveau d'assistance à préciser selon la demande.", featured:false },
];

export default function Tarifs(): React.ReactNode {
  return (
    <section id="tarifs" data-testid="tarifs-section" className="relative overflow-hidden bg-[#070B13] py-24 text-white lg:py-32">
      <div className="absolute -right-48 top-10 h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="grid gap-7 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
          <div><Eyebrow light>Offres & périmètre</Eyebrow><h2 className="mt-5 max-w-3xl text-4xl font-black leading-[1.02] tracking-[-.055em] sm:text-5xl lg:text-6xl">Une solution claire.<br /><span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">Un devis adapté.</span></h2></div>
          <p className="max-w-xl text-base leading-[1.9] text-slate-400">Pas de prix affiché au hasard : un site vitrine simple et un outil web avec plusieurs fonctionnalités ne demandent pas le même travail. Je préfère détailler ce qui est compris, ce qui est optionnel et le coût réel avant de commencer.</p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-3">
          {PACKS.map((pack, index) => <Reveal key={pack.id} delay={index * .08} data-testid={"pricing-card-" + pack.id} className="h-full"><article className={"relative flex h-full flex-col overflow-hidden rounded-[28px] border p-7 transition duration-300 hover:-translate-y-1.5 sm:p-8 " + (pack.featured ? "border-cyan-300/35 bg-gradient-to-b from-[#14263A] to-[#0D1522] shadow-[0_30px_90px_-45px_rgba(34,211,238,.28)]" : "border-white/10 bg-[#101927] hover:border-white/20")}>
              {pack.featured && <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl" />}
              <div className="relative flex items-center justify-between"><span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[.16em] text-cyan-200">{pack.tag}</span><pack.icon className="h-5 w-5 text-cyan-300" /></div>
              <h3 className="relative mt-8 text-2xl font-black tracking-tight text-white">{pack.title}</h3><p className="relative mt-3 min-h-[72px] text-sm leading-[1.8] text-slate-400">{pack.summary}</p>
              <div className="relative mt-6 border-y border-white/10 py-5"><p className="text-2xl font-black text-white">Sur devis</p><p className="mt-1 text-[11px] text-slate-500">{pack.note}</p></div>
              <p className="relative mt-6 font-mono text-[9px] font-bold uppercase tracking-[.18em] text-slate-500">Ce qui peut être inclus</p>
              <ul className="relative mt-4 flex-1 space-y-3">{pack.scope.map((item) => <li key={item} className="flex items-start gap-3 text-xs leading-relaxed text-slate-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" strokeWidth={3} />{item}</li>)}</ul>
              <a href="#contact" data-testid="pricing-cta-button" onClick={() => prefillService(pack.title)} className={"relative mt-8 flex items-center justify-between rounded-full px-5 py-4 text-sm font-black transition " + (pack.featured ? "bg-cyan-300 text-[#06111B] hover:bg-white" : "border border-white/15 bg-white/[.04] text-white hover:border-cyan-300/40 hover:bg-white/[.08]")}><span>Étudier ce besoin</span><ArrowUpRight className="h-4 w-4" /></a>
            </article></Reveal>)}
        </div>
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[.035] p-5 sm:flex-row sm:items-center"><Sparkles className="h-5 w-5 shrink-0 text-violet-300" /><p className="text-xs leading-relaxed text-slate-400">Avant toute réalisation, nous clarifions ensemble le contenu, les fonctions, les délais envisagés et le budget. Rien n'est lancé sans accord sur le périmètre.</p></div>
      </div>
    </section>
  );
}
