import { ArrowUpRight, BookOpen, Check, Code2, Lightbulb, MonitorCog, Search, Wrench } from "lucide-react";
import { Eyebrow, Reveal } from "./primitives";

const VALUES = [
  { icon: BookOpen, title: "Apprendre en continu", text: "Mon parcours est autodidacte. Je progresse en explorant les technologies, en consultant la documentation et surtout en pratiquant sur des projets concrets." },
  { icon: Code2, title: "Créer moi-même", text: "Je réalise personnellement les différentes étapes : structure, interface, intégration et ajustements. Vous échangez directement avec la personne qui construit votre solution." },
  { icon: Lightbulb, title: "Rester transparent", text: "Je préfère expliquer clairement les possibilités, les limites et les choix techniques. Une demande mérite une réponse réaliste, pas une promesse vague." },
];

const STEPS = [
  { icon: Search, number: "01", title: "Comprendre", text: "On échange sur votre activité, vos objectifs, vos visiteurs et les fonctions vraiment utiles." },
  { icon: Lightbulb, number: "02", title: "Imaginer", text: "Je propose une structure, une direction visuelle et un périmètre de réalisation cohérent." },
  { icon: Wrench, number: "03", title: "Construire", text: "Je développe, teste les différents écrans et ajuste le résultat à partir de vos retours." },
];

export default function Approach(): React.ReactNode {
  return (
    <section id="approche" data-testid="approach-why-section" className="relative overflow-hidden border-y border-white/10 bg-[#090F19] py-24 text-white lg:py-32">
      <div className="absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="absolute -right-40 bottom-0 h-[460px] w-[460px] rounded-full bg-violet-600/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[.94fr_1.06fr] lg:gap-16">
          <Reveal>
            <Eyebrow light>Qui se cache derrière Aarondev ?</Eyebrow>
            <h2 className="mt-6 text-4xl font-black leading-[1.02] tracking-[-.055em] sm:text-5xl lg:text-6xl">Un parcours<br />autodidacte.<br /><span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">Une passion concrète.</span></h2>
            <p className="mt-7 max-w-xl text-base leading-[1.9] text-slate-300">Je suis Aaron. Je me suis formé seul au web et aux outils numériques, en expérimentant, en cherchant et en construisant mes propres projets. C'est cette curiosité qui m'a donné envie de transformer des idées en expériences web utiles.</p>
            <p className="mt-4 max-w-xl text-sm leading-[1.9] text-slate-400">Je travaille de façon indépendante : pas d'équipe fictive ni de grands discours. Je prends le temps de comprendre votre demande, de vous expliquer les choix et de faire évoluer le projet étape par étape.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Apprentissage continu", "Création en autonomie", "Échange direct", "Sens du détail"].map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-[10px] font-bold text-slate-300">{item}</span>)}
            </div>
            <a href="#contact" className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:gap-3 hover:text-white">Échanger sur votre idée <ArrowUpRight className="h-4 w-4" /></a>
          </Reveal>

          <Reveal delay={.1}>
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#111B2B] p-2">
              <div className="relative h-[280px] overflow-hidden rounded-[21px] sm:h-[340px]">
                <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=88" alt="Détail d'une carte électronique et de composants informatiques" className="h-full w-full object-cover opacity-75" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080E18] via-transparent to-[#080E18]/10" />
                <div className="absolute bottom-5 left-5"><p className="font-mono text-[9px] font-bold uppercase tracking-[.22em] text-cyan-300">Esprit maker</p><p className="mt-2 text-2xl font-black text-white">Comprendre comment ça marche.</p></div>
              </div>
              <div className="grid gap-2 p-2 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#0A1220] p-4"><p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">01 / Explorer</p><p className="mt-2 text-sm font-bold text-white">Découvrir les outils et technologies</p></div>
                <div className="rounded-2xl border border-white/10 bg-[#0A1220] p-4"><p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">02 / Pratiquer</p><p className="mt-2 text-sm font-bold text-white">Tester, corriger et recommencer</p></div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-24">
          <Reveal><div className="mb-9 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end"><div><Eyebrow light>Une méthode lisible</Eyebrow><h3 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Du besoin à la mise en ligne.</h3></div><p className="max-w-md text-sm leading-relaxed text-slate-400">Un cadre simple pour savoir où l'on va, ce qui est prévu et ce qui reste à décider.</p></div></Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {STEPS.map((step, index) => <Reveal key={step.number} delay={index * .08}><article className="h-full rounded-[24px] border border-white/10 bg-white/[.035] p-6 transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[.06] sm:p-7"><div className="flex items-center justify-between"><span className="font-mono text-3xl font-black text-cyan-300/70">{step.number}</span><step.icon className="h-6 w-6 text-violet-300" /></div><h4 className="mt-7 text-xl font-extrabold text-white">{step.title}</h4><p className="mt-3 text-sm leading-[1.85] text-slate-400">{step.text}</p></article></Reveal>)}
          </div>
          <p className="mt-6 flex items-center gap-2 text-xs text-slate-500"><Check className="h-4 w-4 text-emerald-300" /> Une activité indépendante, menée personnellement du début à la fin.</p>
        </div>
      </div>
    </section>
  );
}
