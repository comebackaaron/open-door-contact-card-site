import { Eyebrow, Reveal } from "./primitives";

const PILLARS = [
  {
    id: "pillar-remote-mastery",
    number: "01",
    title: "100 % à distance, proximité immédiate",
    desc: "Implanté au Havre en Normandie, je collabore avec des clients partout en France sans friction : visios efficaces, partage d'écran, suivi en temps réel.",
  },
  {
    id: "pillar-tailored-craft",
    number: "02",
    title: "Conçu sur-mesure, pas de clones",
    desc: "Chaque ligne de code et chaque décision graphique répond à votre identité, loin des gabarits standardisés vus et revus.",
  },
  {
    id: "pillar-crystal-transparency",
    number: "03",
    title: "Transparence totale & propriété intégrale",
    desc: "Vous êtes propriétaire à 100 % de votre site, de votre code et de vos accès. Zéro engagement captif, devis précis et sans mauvaise surprise.",
  },
];

const STEPS = [
  ["On échange", "Un appel ou une visio de 20 minutes pour cerner votre besoin, sans jargon."],
  ["Je chiffre sous 24 h", "Vous recevez un devis détaillé, ferme et sans ligne cachée."],
  ["Votre projet prend vie", "Conception, allers-retours en direct, mise en ligne et formation."],
];

export default function Approach(): React.ReactNode {
  return (
    <section id="approche" data-testid="approach-why-section" className="relative overflow-hidden border-y border-fogline bg-fog py-24 lg:py-32">
      <div className="trame absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid items-start gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <Eyebrow>Mon approche</Eyebrow>
            <h2 className="mt-5 font-sans text-3xl font-black tracking-[-0.03em] text-ink sm:text-4xl lg:text-[3rem] lg:leading-[1.06]">
              L'artisanat digital,<br />la rigueur en plus.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-body">
              Pas besoin de maîtriser la technique pour avancer. On échange sur votre besoin, je définis la
              solution et je vous accompagne à distance, étape par étape.
            </p>
            <figure className="mt-10 overflow-hidden rounded-3xl border border-fogline bg-white shadow-[0_30px_60px_-40px_rgba(14,17,22,0.5)]">
              <div className="overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/28552944/pexels-photo-28552944.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Architecture moderne du Havre, héritage d'Auguste Perret"
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-700 hover:scale-[1.03] lg:h-72"
                />
              </div>
              <figcaption className="flex items-center gap-3 border-t border-fogline px-5 py-4">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                <span className="text-[13px] text-body">
                  Le Havre, patrimoine mondial de l'UNESCO — la rigueur de l'école Perret, appliquée au web.
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col gap-5 lg:pt-20">
            {PILLARS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1} data-testid={p.id}>
                <article className="flex gap-6 rounded-3xl border border-fogline bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-royal/40 hover:shadow-[0_24px_50px_-30px_rgba(14,17,22,0.35)]">
                  <span className="font-mono text-sm font-semibold text-royal">{p.number}</span>
                  <div>
                    <h3 className="font-sans text-xl font-extrabold tracking-[-0.02em] text-ink">{p.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-body">{p.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-8 border-t border-fogline pt-10 md:grid-cols-3">
          {STEPS.map(([title, desc], i) => (
            <Reveal key={title} delay={i * 0.1}>
              <div className="flex items-baseline gap-3">
                <span className="font-sans text-4xl font-black text-royal/25">0{i + 1}</span>
                <h3 className="font-sans text-lg font-extrabold tracking-[-0.02em] text-ink">{title}</h3>
              </div>
              <p className="mt-3 max-w-xs text-[14.5px] leading-relaxed text-body">{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
