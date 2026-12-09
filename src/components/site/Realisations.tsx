import { ArrowUpRight, Code2, Layers3, Monitor, Palette, Sparkles } from "lucide-react";
import { Eyebrow, Reveal } from "./primitives";

const PROJECTS = [
  { id:"interface-web", number:"01", title:"Interface web & expérience", type:"Concept de site vitrine", image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=88", alt:"Ordinateur affichant un environnement de développement", text:"Une direction visuelle pour une activité numérique : typographie, sections éditoriales et parcours de navigation conçus pour présenter un service avec clarté.", tags:["UI design","Responsive","Intégration"] },
  { id:"dashboard", number:"02", title:"Tableau de bord digital", type:"Concept d'interface SaaS", image:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=88", alt:"Écran de tableau de bord avec visualisations de données", text:"Un concept de tableau de bord qui organise les informations importantes, rend les données plus lisibles et donne une vue d'ensemble d'une activité.", tags:["Dashboard","Données","Interface"] },
  { id:"hardware", number:"03", title:"Univers hardware & réseau", type:"Direction artistique fictive", image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=88", alt:"Carte électronique et composants informatiques en gros plan", text:"Une piste graphique inspirée des composants et de l'infrastructure informatique, avec une palette sombre et des détails lumineux.", tags:["Hardware","Tech","Identité visuelle"] },
];

export default function Realisations(): React.ReactNode {
  return (
    <section id="realisations" data-testid="realisations-section" className="relative overflow-hidden border-y border-white/10 bg-[#0A111D] py-24 text-white lg:py-32">
      <div className="absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-violet-600/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div><Eyebrow light>Univers visuels & expérimentations</Eyebrow><h2 className="mt-5 max-w-2xl text-4xl font-black leading-[1.02] tracking-[-.055em] sm:text-5xl lg:text-6xl">Explorer des idées.<br /><span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">Donner forme au digital.</span></h2></div>
          <div className="max-w-md"><p className="text-sm leading-[1.9] text-slate-400">Cette galerie présente des concepts et des pistes créatives. Les noms et exemples sont fictifs : ils montrent des directions possibles, pas des commandes clients réalisées.</p><a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:gap-3 hover:text-white">Imaginer votre interface <ArrowUpRight className="h-4 w-4" /></a></div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PROJECTS.map((project, index) => <Reveal key={project.id} delay={index * .08} data-testid={"project-card-" + project.id} className="h-full"><article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#111B2A] transition duration-500 hover:-translate-y-2 hover:border-cyan-300/25 hover:shadow-[0_30px_90px_-40px_rgba(34,211,238,.2)]">
              <div className="relative h-64 overflow-hidden"><img src={project.image} alt={project.alt} loading="lazy" className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-95" /><div className="absolute inset-0 bg-gradient-to-t from-[#111B2A] via-transparent to-black/10" /><span className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-widest text-white backdrop-blur"><Sparkles className="h-3 w-3 text-cyan-300" /> Concept fictif</span><span className="absolute bottom-3 right-5 font-mono text-5xl font-black text-white/65">{project.number}</span></div>
              <div className="flex flex-1 flex-col p-7"><p className="font-mono text-[9px] font-bold uppercase tracking-[.18em] text-cyan-300">{project.type}</p><h3 className="mt-3 text-2xl font-black leading-tight tracking-tight text-white">{project.title}</h3><p className="mt-4 flex-1 text-sm leading-[1.85] text-slate-400">{project.text}</p><div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/[.035] px-3 py-1.5 text-[9px] font-bold text-slate-400">{tag}</span>)}</div><div className="mt-5 flex items-center gap-2 text-[10px] font-bold text-slate-500"><Monitor className="h-4 w-4 text-cyan-300" /> <span>Interface & design numérique</span><Code2 className="ml-auto h-4 w-4 text-violet-300" /><Layers3 className="h-4 w-4 text-violet-300" /></div></div>
            </article></Reveal>)}
        </div>
        <p className="mt-7 flex items-center gap-2 text-[10px] text-slate-500"><Palette className="h-4 w-4 text-violet-300" /> Les visuels servent d'inspiration et illustrent des univers de démonstration.</p>
      </div>
    </section>
  );
}
