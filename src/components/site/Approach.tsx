import { ArrowUpRight, Check, Compass, Handshake, LockKeyhole } from "lucide-react";
import { Eyebrow, Reveal } from "./primitives";

const PILLARS = [
  { id: "pillar-remote-mastery", number: "01", icon: Compass, title: "Un accompagnement simple", desc: "Basé au Havre, je travaille à distance partout en France. On avance par échanges clairs, visio ou partage d'écran, à votre rythme." },
  { id: "pillar-tailored-craft", number: "02", icon: Handshake, title: "Un projet vraiment à vous", desc: "Votre activité, vos clients et vos objectifs guident les choix graphiques et techniques. Pas de solution copiée-collée." },
  { id: "pillar-crystal-transparency", number: "03", icon: LockKeyhole, title: "Vous gardez la maîtrise", desc: "Les accès, les outils et les livrables sont expliqués clairement. Vous savez ce qui est fait et pourquoi." },
];
const STEPS = [
  ["01", "On fait connaissance", "Vous m'expliquez votre activité, vos envies et ce qui vous bloque aujourd'hui."],
  ["02", "Je vous propose une direction", "Je définis une solution adaptée et vous recevez un devis clair avant de commencer."],
  ["03", "On construit ensemble", "Vous suivez les avancées, partagez vos retours et validez les étapes importantes."],
  ["04", "Vous prenez la main", "Après la mise en ligne, je vous explique comment utiliser et faire évoluer votre solution."],
];

export default function Approach(): React.ReactNode {
  return <section id="approche" data-testid="approach-why-section" className="relative overflow-hidden bg-[#10141D] py-24 text-white lg:py-32">
    <div className="trame-dark absolute inset-0 opacity-70" aria-hidden="true"/>
    <div className="absolute -right-24 top-0 h-[500px] w-[500px] rounded-full bg-royal/20 blur-[120px]" aria-hidden="true"/>
    <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
      <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <Eyebrow light>Une collaboration à taille humaine</Eyebrow>
          <h2 className="mt-6 max-w-xl text-4xl font-black leading-[1.02] tracking-[-.05em] sm:text-5xl lg:text-6xl">Du premier échange<br/>au <span className="text-[#8DB2FF]">projet terminé.</span></h2>
          <p className="mt-6 max-w-lg text-[16px] leading-[1.85] text-white/60">Pas besoin de parler technique pour faire avancer vos idées. Je prends le temps de comprendre votre besoin et je vous accompagne à chaque étape.</p>
          <a href="#contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-ink transition-all hover:-translate-y-1 hover:bg-[#8DB2FF]">Échanger sur mon projet <ArrowUpRight className="h-4 w-4"/></a>
          <div className="mt-12 grid grid-cols-3 gap-3 border-t border-white/15 pt-7">
            <div><p className="text-2xl font-black text-white">01</p><p className="mt-1 text-[11px] uppercase tracking-wider text-white/45">Interlocuteur</p></div>
            <div><p className="text-2xl font-black text-white">100%</p><p className="mt-1 text-[11px] uppercase tracking-wider text-white/45">À distance</p></div>
            <div><p className="text-2xl font-black text-white">Clair</p><p className="mt-1 text-[11px] uppercase tracking-wider text-white/45">Sans jargon</p></div>
          </div>
        </Reveal>
        <div className="grid gap-3">
          {PILLARS.map((p,i)=><Reveal key={p.id} delay={i*.08} data-testid={p.id}><article className="group flex gap-5 rounded-3xl border border-white/10 bg-white/[.055] p-6 transition-all hover:border-white/25 hover:bg-white/[.09] sm:p-7"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-royal/20 text-[#9BB9FF]"><p.icon className="h-5 w-5"/></span><div className="min-w-0"><div className="flex items-center gap-3"><span className="font-mono text-[10px] tracking-widest text-white/35">{p.number}</span><h3 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">{p.title}</h3></div><p className="mt-2 text-sm leading-relaxed text-white/55">{p.desc}</p></div></article></Reveal>)}
        </div>
      </div>
      <Reveal className="mt-20">
        <div className="mb-8 flex items-end justify-between gap-6 border-t border-white/15 pt-10"><div><Eyebrow light>Les étapes du projet</Eyebrow><h3 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Simple. Lisible. Efficace.</h3></div><span className="hidden text-xs font-mono uppercase tracking-widest text-white/35 sm:block">Une étape après l'autre ↘</span></div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{STEPS.map(([n,title,desc])=><div key={n} className="rounded-2xl border border-white/10 bg-white/[.045] p-6"><span className="font-mono text-sm text-[#8DB2FF]">{n}</span><h4 className="mt-7 text-lg font-extrabold">{title}</h4><p className="mt-2 text-[13px] leading-relaxed text-white/50">{desc}</p><Check className="mt-6 h-4 w-4 text-[#8DB2FF]"/></div>)}</div>
      </Reveal>
    </div>
  </section>;
}
