import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Braces, Check, Code2, Cpu, Globe2, MonitorSmartphone, ShieldCheck, Terminal } from "lucide-react";
import { EASE, Eyebrow } from "./primitives";

const STACK = ["HTML", "CSS", "JavaScript", "React", "TypeScript"];

export default function Hero(): React.ReactNode {
  return (
    <section id="accueil" data-testid="hero-section" className="relative isolate overflow-hidden bg-[#070B13] pb-20 pt-32 text-white lg:pb-28 lg:pt-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_16%_22%,rgba(0,200,255,.13),transparent_35%),radial-gradient(ellipse_at_85%_34%,rgba(111,75,255,.18),transparent_38%)]" />
      <div className="trame-dark absolute inset-0 opacity-80" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.02fr_.98fr] lg:px-8">
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: EASE }}>
          <Eyebrow light>Création web · Numérique · Assistance</Eyebrow>
          <div className="mt-8 flex items-center gap-3">
            <span className="h-px w-9 bg-cyan-300" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[.23em] text-cyan-200">Indépendant · Autodidacte · Le Havre</span>
          </div>
          <h1 data-testid="hero-headline-reveal" className="mt-6 max-w-3xl text-[clamp(3.1rem,6.5vw,6.3rem)] font-black leading-[.94] tracking-[-.075em]">
            Le numérique,<br />
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">construit avec</span><br />
            intention.
          </h1>
          <p data-testid="hero-subtitle" className="mt-8 max-w-xl text-lg leading-[1.85] text-slate-300">
            Je conçois des sites web et des expériences numériques modernes. Je travaille seul, de la première idée au dernier ajustement, avec une approche autodidacte, curieuse et transparente.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-[1.85] text-slate-400">
            Présentation d'activité, refonte, outils web ou aide informatique : on part de votre besoin réel pour imaginer une solution adaptée.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a data-testid="hero-cta-start-project" href="#contact" className="group inline-flex items-center gap-3 rounded-full bg-cyan-300 px-7 py-4 text-sm font-black text-[#06111B] shadow-[0_12px_42px_-14px_rgba(34,211,238,.65)] transition hover:-translate-y-1 hover:bg-white">
              Parler de mon projet <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a data-testid="hero-cta-explore-services" href="#services" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-7 py-4 text-sm font-bold text-white transition hover:border-cyan-300/50 hover:bg-white/[.08]">
              Explorer les services <ArrowDown className="h-4 w-4 text-cyan-300" />
            </a>
          </div>
          <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-7">
            <span className="font-mono text-[9px] font-bold uppercase tracking-[.2em] text-slate-500">Technologies & outils</span>
            {STACK.map((item) => <span key={item} className="font-mono text-xs font-semibold text-slate-300">{item}</span>)}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 25, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .9, delay: .12, ease: EASE }} className="relative mx-auto w-full max-w-[610px]">
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-cyan-400/15 via-blue-600/10 to-violet-600/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/15 bg-[#111A29] p-2 shadow-[0_40px_120px_-45px_rgba(0,0,0,.95)]">
            <div className="relative h-[330px] overflow-hidden rounded-[23px] sm:h-[390px]">
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=88" alt="Poste de travail informatique avec ordinateur et code" className="h-full w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08111C] via-[#08111C]/15 to-[#08111C]/10" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3 py-2 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.9)]" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-[.17em] text-white">Atelier numérique</span>
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[.2em] text-cyan-200">De l'idée à l'interface</p>
                <p className="mt-2 max-w-sm text-2xl font-black leading-tight text-white sm:text-3xl">Imaginer. Développer. Améliorer.</p>
              </div>
            </div>
            <div className="grid gap-2 p-2 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#0A1220] p-4"><Code2 className="h-5 w-5 text-cyan-300" /><p className="mt-3 text-xs font-bold text-white">Développement</p><p className="mt-1 text-[10px] text-slate-500">Interfaces & sites web</p></div>
              <div className="rounded-2xl border border-white/10 bg-[#0A1220] p-4"><Cpu className="h-5 w-5 text-violet-300" /><p className="mt-3 text-xs font-bold text-white">Technologie</p><p className="mt-1 text-[10px] text-slate-500">Outils & solutions utiles</p></div>
              <div className="rounded-2xl border border-white/10 bg-[#0A1220] p-4"><ShieldCheck className="h-5 w-5 text-emerald-300" /><p className="mt-3 text-xs font-bold text-white">Accompagnement</p><p className="mt-1 text-[10px] text-slate-500">Explications & suivi</p></div>
            </div>
          </div>
          <div className="absolute -left-4 top-[29%] hidden rounded-2xl border border-cyan-300/20 bg-[#0B1725]/95 p-4 shadow-xl backdrop-blur sm:block sm:-left-10">
            <div className="flex items-center gap-2"><Terminal className="h-4 w-4 text-cyan-300" /><span className="font-mono text-[9px] font-bold uppercase tracking-widest text-slate-400">workflow.ts</span></div>
            <p className="mt-2 font-mono text-[11px] text-cyan-200">build(<span className="text-violet-300">idea</span>)</p>
            <p className="mt-1 font-mono text-[10px] text-slate-500">→ solution personnalisée</p>
          </div>
          <div className="absolute -right-3 -top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-500/15 text-violet-200 shadow-xl sm:-right-6"><Braces className="h-6 w-6" /></div>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-20 grid max-w-7xl gap-3 px-5 sm:grid-cols-3 lg:px-8">
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.035] p-5"><MonitorSmartphone className="h-6 w-6 text-cyan-300" /><div><p className="text-sm font-extrabold text-white">Pensé pour tous les écrans</p><p className="mt-1 text-xs text-slate-500">Ordinateur, tablette & mobile</p></div></div>
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.035] p-5"><Globe2 className="h-6 w-6 text-violet-300" /><div><p className="text-sm font-extrabold text-white">Basé au Havre</p><p className="mt-1 text-xs text-slate-500">Échanges à distance partout en France</p></div></div>
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.035] p-5"><Check className="h-6 w-6 text-emerald-300" /><div><p className="text-sm font-extrabold text-white">Un interlocuteur unique</p><p className="mt-1 text-xs text-slate-500">Du premier échange aux finitions</p></div></div>
      </div>
    </section>
  );
}
