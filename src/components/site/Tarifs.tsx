import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Eyebrow, Reveal, prefillService } from "./primitives";

const PACKS = [
  {
    id: "essentiel",
    title: "Pack Présence Essentielle",
    target: "Idéal pour artisans, indépendants & professions libérales",
    subtitle: "Chiffrage précis selon vos besoins",
    badge: "Lancement rapide",
    features: [
      "Site vitrine one-page moderne ou jusqu'à 3 pages",
      "Design responsive mobile, tablette, écran large",
      "Optimisation du référencement local (Google Business & SEO)",
      "Formulaire de contact sécurisé & bouton d'appel direct",
      "Certificat SSL & mentions légales conformes RGPD",
    ],
    highlight: false,
  },
  {
    id: "sur-mesure",
    title: "Pack Création Complète",
    target: "Pour les entreprises qui exigent un impact visuel fort",
    subtitle: "Étude détaillée et maquettage sur-mesure",
    badge: "Recommandé",
    features: [
      "Architecture multi-pages sur-mesure",
      "Animations micro-interactives et design soigné",
      "Outils interactifs (devis en ligne, réservation, catalogue)",
      "Intégration d'un panneau d'administration intuitif",
      "Formation vidéo pas-à-pas pour être 100 % autonome",
      "Garantie d'intervention offerte pendant 3 mois",
    ],
    highlight: true,
  },
  {
    id: "assistance",
    title: "Assistance & Sérénité Web",
    target: "Dépannage, refonte ponctuelle ou entretien mensuel",
    subtitle: "Au forfait d'intervention ou abonnement sans engagement",
    badge: "Flexibilité",
    features: [
      "Assistance informatique à distance sécurisée",
      "Maintenance préventive (mises à jour, sécurité, sauvegardes)",
      "Correction de bugs et résolution de failles",
      "Optimisation de la vitesse de chargement (Core Web Vitals)",
      "Prise en charge prioritaire par WhatsApp ou téléphone",
    ],
    highlight: false,
  },
];

export default function Tarifs(): React.ReactNode {
  return (
    <section id="tarifs" data-testid="tarifs-section" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <Eyebrow>Tarifs & formules</Eyebrow>
          <h2 className="mt-5 font-sans text-3xl font-black tracking-[-0.03em] text-ink sm:text-4xl lg:text-[3rem] lg:leading-[1.06]">
            Des prix honnêtes,<br />dits en face.
          </h2>
          <p className="mt-5 text-lg text-body">
            Chaque projet est chiffré après un court échange — jamais de grille trompeuse ni de frais cachés.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {PACKS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} data-testid={`pricing-card-${p.id}`} className="h-full">
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                  p.highlight
                    ? "border-ink bg-ink text-white shadow-[0_40px_70px_-40px_rgba(14,17,22,0.7)]"
                    : "border-fogline bg-fog/60 text-ink hover:border-royal/40 hover:bg-white hover:shadow-[0_28px_55px_-30px_rgba(37,99,235,0.35)]"
                }`}
              >
                {p.highlight && (
                  <>
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_45%_at_50%_0%,rgba(37,99,235,0.35),transparent_70%)]" aria-hidden="true" />
                    <span className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-royal px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                      <Sparkles className="h-3 w-3" /> {p.badge}
                    </span>
                  </>
                )}
                {!p.highlight && (
                  <span className="w-fit rounded-full border border-fogline bg-white px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-body">
                    {p.badge}
                  </span>
                )}

                <h3 className="mt-5 font-sans text-2xl font-black tracking-[-0.02em]">{p.title}</h3>
                <p className={`mt-2 text-[13.5px] ${p.highlight ? "text-white/60" : "text-mist"}`}>{p.target}</p>

                <div className={`mt-7 flex items-baseline gap-3 border-t pt-6 ${p.highlight ? "border-white/12 border-white/10" : "border-fogline"}`}>
                  <span className="font-sans text-3xl font-black tracking-[-0.02em]">Sur devis</span>
                  <span className={`text-[12px] ${p.highlight ? "text-white/50" : "text-mist"}`}>{p.subtitle}</span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-[14px] leading-snug ${p.highlight ? "text-white/85" : "text-body"}`}>
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal-pale" strokeWidth={3} />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  data-testid="pricing-cta-button"
                  onClick={() => {
                    prefillService(p.title);
                  }}
                  className={`group mt-8 inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[14px] font-bold transition-all hover:-translate-y-0.5 ${
                    p.highlight ? "bg-royal text-white hover:bg-royal-deep" : "bg-ink text-white hover:bg-royal"
                  }`}
                >
                  Demander ce pack
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
