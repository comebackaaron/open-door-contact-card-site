import { Eyebrow, Reveal } from "./primitives";

const PROJECTS = [
  {
    id: "atelier-perret",
    title: "Atelier Perret & Matières",
    category: "Architecture & design d'espace",
    tags: ["Brutalisme minimaliste", "Portfolio", "Animations"],
    scope: "Concept de portfolio : direction artistique, typographie monumentale et galerie immersive d'œuvres architecturales.",
    image: "https://images.pexels.com/photos/28552944/pexels-photo-28552944.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Architecture moderne en béton, héritage d'Auguste Perret",
  },
  {
    id: "normandie-nautic",
    title: "Normandie Nautic Services",
    category: "Services maritimes & maintenance",
    tags: ["Plateforme métier", "Réservation à distance", "Thème bleu"],
    scope: "Concept de site pour une activité maritime : parcours de demande de devis, réservation à distance et tunnel de contact optimisé.",
    image: "https://images.unsplash.com/photo-1706101299176-292d8c5e470e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjAzRCUyMHNwaGVyZSUyMGJsdWUlMjBsaXF1aWQlMjBnbGFzc3xlbnwwfHx8fDE3OTYyMTQ4MzJ8MA&ixlib=rb-4.1.0&q=85",
    alt: "Sphère de verre bleue translucide aux reflets lumineux",
  },
  {
    id: "studio-lumina",
    title: "Studio Lumina Tech",
    category: "SaaS & outils collaboratifs",
    tags: ["Performance", "Interface sombre", "Micro-interactions"],
    scope: "Concept de landing page pour un produit logiciel, avec visualisations interactives et micro-interactions.",
    image: "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHw0fHxtaW5pbWFsJTIwZGVzayUyMHdvcmtzcGFjZSUyMGxhcHRvcCUyMGRlc2lnbmVyfGVufDB8fHx8MTc5NjIxNDgzOHww&ixlib=rb-4.1.0&q=85",
    alt: "Bureau minimaliste avec ordinateur portable de designer",
  },
];

export default function Realisations(): React.ReactNode {
  return (
    <section id="realisations" data-testid="realisations-section" className="border-t border-fogline bg-fog py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <Eyebrow>Portfolio — concepts de démonstration</Eyebrow>
          <h2 className="mt-5 font-sans text-3xl font-black tracking-[-0.03em] text-ink sm:text-4xl lg:text-[3rem] lg:leading-[1.06]">
            Des pistes créatives,<br />du design au digital.
          </h2>
          <p className="mt-5 text-lg text-body">
            Ces exemples sont des concepts de démonstration, et non des réalisations de clients. Ils illustrent différentes directions possibles pour votre projet.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((pr, i) => (
            <Reveal key={pr.id} delay={i * 0.08} data-testid={`project-card-${pr.id}`} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-fogline bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(14,17,22,0.35)]">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={pr.image}
                    alt={pr.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
                    Concept de démonstration
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-royal">{pr.category}</span>
                  <h3 className="mt-2.5 font-sans text-xl font-extrabold tracking-[-0.02em] text-ink">{pr.title}</h3>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {pr.tags.map((t) => (
                      <span key={t} className="rounded-full border border-fogline bg-fog px-2.5 py-1 text-[11px] font-medium text-body">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-body">{pr.scope}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
