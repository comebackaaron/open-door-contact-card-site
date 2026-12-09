import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Eyebrow, Reveal, prefillService } from "./primitives";

const PACKS = [
  { id:"essentiel", title:"Présence essentielle", target:"Pour démarrer avec un site clair et professionnel", subtitle:"Un socle solide pour votre activité", badge:"Pour se lancer", features:["Site vitrine one-page ou petit site de présentation","Design adapté à votre identité","Affichage optimisé mobile et tablette","Contact direct et formulaire selon le besoin","Bases du référencement naturel"], highlight:false },
  { id:"sur-mesure", title:"Création sur-mesure", target:"Pour un projet plus complet et différenciant", subtitle:"Une réponse construite autour de vos objectifs", badge:"Le plus complet", features:["Architecture de pages pensée pour vos visiteurs","Direction artistique et composants personnalisés","Fonctionnalités adaptées à votre activité","Optimisations de performance et référencement","Accompagnement à la prise en main"], highlight:true },
  { id:"assistance", title:"Suivi & assistance", target:"Pour faire évoluer ou entretenir votre solution", subtitle:"Ponctuel ou régulier selon votre situation", badge:"Dans la durée", features:["Aide informatique à distance","Mises à jour et suivi du site","Corrections et améliorations ciblées","Conseils sur vos outils numériques","Explications et accompagnement"], highlight:false },
];

export default function Tarifs(): React.ReactNode {
  return <section id="tarifs" data-testid="tarifs-section" className="relative overflow-hidden bg-[#F4F7FC] py-24 lg:py-32">
    <div className="absolute -left-36 top-20 h-96 w-96 rounded-full bg-royal/10 blur-3xl"/>
    <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
      <Reveal className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
        <div><Eyebrow>Des formules adaptées</Eyebrow><h2 className="mt-5 max-w-2xl text-4xl font-black leading-[1.02] tracking-[-.05em] text-ink sm:text-5xl lg:text-6xl">Un cadre clair.<br/><span className="text-royal">Un devis adapté.</span></h2></div>
        <p className="max-w-md text-base leading-relaxed text-body">Chaque besoin est différent. Le tarif est défini après un échange sur le périmètre, les fonctionnalités et le niveau d'accompagnement souhaité.</p>
      </Reveal>
      <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-3">
        {PACKS.map((p,i)=><Reveal key={p.id} delay={i*.08} data-testid={`pricing-card-${p.id}`} className="h-full"><article className={`relative flex h-full flex-col overflow-hidden rounded-[28px] border p-7 transition-all duration-300 hover:-translate-y-1.5 sm:p-8 ${p.highlight?"border-ink bg-[#111722] text-white shadow-[0_35px_80px_-40px_rgba(15,23,42,.65)]":"border-fogline bg-white text-ink hover:border-royal/40 hover:shadow-[0_30px_70px_-42px_rgba(37,99,235,.35)]"}`}>
          {p.highlight&&<div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-royal/25 blur-3xl"/>}
          <div className="relative flex items-center justify-between"><span className={`rounded-full px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[.15em] ${p.highlight?"bg-royal text-white":"bg-royal/8 text-royal"}`}>{p.badge}</span>{p.highlight&&<Sparkles className="h-5 w-5 text-[#9BB9FF]"/>}</div>
          <h3 className="relative mt-8 text-2xl font-black tracking-[-.04em]">{p.title}</h3><p className={`relative mt-2 min-h-10 text-sm leading-relaxed ${p.highlight?"text-white/55":"text-body"}`}>{p.target}</p>
          <div className={`relative mt-7 border-y py-5 ${p.highlight?"border-white/15":"border-fogline"}`}><p className="text-3xl font-black tracking-tight">Sur devis</p><p className={`mt-1 text-xs ${p.highlight?"text-white/45":"text-mist"}`}>{p.subtitle}</p></div>
          <ul className="relative mt-7 flex-1 space-y-4">{p.features.map(f=><li key={f} className={`flex items-start gap-3 text-[13.5px] leading-relaxed ${p.highlight?"text-white/80":"text-body"}`}><Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" strokeWidth={3}/>{f}</li>)}</ul>
          <a href="#contact" data-testid="pricing-cta-button" onClick={()=>prefillService(p.title)} className={`relative mt-9 flex items-center justify-between rounded-full px-5 py-4 text-sm font-bold transition-all ${p.highlight?"bg-royal text-white hover:bg-[#477EF0]":"bg-ink text-white hover:bg-royal"}`}><span>Demander un devis</span><ArrowUpRight className="h-4 w-4"/></a>
        </article></Reveal>)}
      </div>
      <p className="mt-7 text-center text-xs text-mist">Aucun tarif standard inventé : chaque proposition est établie selon votre demande réelle.</p>
    </div>
  </section>;
}
