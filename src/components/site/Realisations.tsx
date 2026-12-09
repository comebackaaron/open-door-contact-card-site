import { ArrowUpRight } from "lucide-react";
import { Eyebrow, Reveal } from "./primitives";

const PROJECTS = [
  { id:"atelier-perret", number:"01", title:"Atelier Perret & Matières", category:"Architecture & design d'espace", tags:["Identité visuelle","Portfolio","Galerie"], scope:"Une piste créative pour présenter un studio d'architecture : typographie affirmée, galerie éditoriale et mise en valeur des projets.", image:"https://images.pexels.com/photos/28552944/pexels-photo-28552944.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", alt:"Architecture moderne en béton" },
  { id:"normandie-nautic", number:"02", title:"Normandie Nautic Services", category:"Services maritimes", tags:["Site vitrine","Demandes de devis","Univers marin"], scope:"Un concept de site pour une activité maritime, avec un parcours simple pour présenter les prestations et recevoir des demandes.", image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85", alt:"Paysage côtier et mer" },
  { id:"studio-lumina", number:"03", title:"Studio Lumina Tech", category:"Technologie & logiciels", tags:["Landing page","Interface","Produit digital"], scope:"Une direction de landing page pour un produit numérique : hiérarchie claire, démonstration du service et appels à l'action visibles.", image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85", alt:"Espace de travail numérique avec ordinateur" },
];

export default function Realisations(): React.ReactNode {
  return <section id="realisations" data-testid="realisations-section" className="bg-white py-24 lg:py-32">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <Reveal className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
        <div><Eyebrow>Explorations créatives</Eyebrow><h2 className="mt-5 max-w-2xl text-4xl font-black leading-[1.02] tracking-[-.05em] text-ink sm:text-5xl lg:text-6xl">Des idées mises<br/><span className="text-royal">en forme.</span></h2></div>
        <div className="max-w-md"><p className="text-base leading-relaxed text-body">Quelques concepts visuels pour illustrer différentes directions possibles. Ce sont des démonstrations créatives, pas des projets réalisés pour des clients.</p><a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-royal">Imaginer votre propre projet <ArrowUpRight className="h-4 w-4"/></a></div>
      </Reveal>
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {PROJECTS.map((p,i)=><Reveal key={p.id} delay={i*.08} data-testid={`project-card-${p.id}`} className="h-full"><article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-fogline bg-[#F8FAFE] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_35px_75px_-42px_rgba(15,23,42,.4)]">
          <div className="relative h-64 overflow-hidden bg-ink"><img src={p.image} alt={p.alt} loading="lazy" className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/10"/><div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/25 bg-ink/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur"><span className="h-1.5 w-1.5 rounded-full bg-[#9BB9FF]"/>Concept fictif</div><span className="absolute bottom-4 right-5 font-mono text-5xl font-black text-white/80">{p.number}</span></div>
          <div className="flex flex-1 flex-col p-7"><span className="text-[10px] font-bold uppercase tracking-[.18em] text-royal">{p.category}</span><h3 className="mt-3 text-2xl font-black leading-tight tracking-[-.04em] text-ink">{p.title}</h3><p className="mt-4 text-sm leading-relaxed text-body">{p.scope}</p><div className="mt-auto flex flex-wrap gap-2 pt-6">{p.tags.map(t=><span key={t} className="rounded-full border border-fogline bg-white px-3 py-1.5 text-[10px] font-semibold text-body">{t}</span>)}</div></div>
        </article></Reveal>)}
      </div>
    </div>
  </section>;
}
