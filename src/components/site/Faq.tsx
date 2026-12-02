import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Eyebrow, Reveal } from "./primitives";

const FAQS = [
  {
    q: "Comment se déroule une collaboration à distance depuis Le Havre ?",
    a: "Tout est pensé pour être plus rapide et plus fluide qu'un rendez-vous physique. Nous commençons par un échange téléphonique ou visio de 20 minutes pour cerner vos attentes. Vous recevez un lien de suivi en direct pour tester chaque étape de maquette et de développement, sans jamais devoir installer de logiciel complexe.",
  },
  {
    q: "Pourquoi vos tarifs sont-ils « sur devis » plutôt qu'un prix unique ?",
    a: "Chaque projet est unique : un artisan ayant besoin d'une simple page vitrine n'a pas les mêmes besoins qu'un commerçant voulant un catalogue interactif avec réservation. Présenter un faux prix d'appel serait trompeur. Après un bref échange, vous recevez un devis détaillé, ferme et sans ligne cachée sous 24 heures.",
  },
  {
    q: "Que comprend l'assistance informatique à distance ?",
    a: "Une intervention immédiate sur votre poste ou votre configuration web : configuration de boîtes e-mails professionnelles, installation de logiciels, nettoyage de lenteurs, transfert de domaine ou remise en route d'un site en panne. Tout se fait via un logiciel de téléassistance sécurisé et temporaire.",
  },
  {
    q: "Serais-je propriétaire de mon site une fois terminé ?",
    a: "Oui, à 100 %. Tout le code source, les noms de domaine et les accès d'hébergement sont enregistrés à votre nom. Vous restez totalement libre de choisir votre hébergeur et votre prestataire futur.",
  },
  {
    q: "Combien de temps faut-il pour mettre en ligne mon site ?",
    a: "En moyenne : 7 à 12 jours ouvrés pour un site vitrine essentiel, et 2 à 4 semaines pour une solution sur-mesure ou une automatisation plus poussée. Si vous avez une urgence commerciale, un calendrier express peut être convenu ensemble.",
  },
  {
    q: "Proposez-vous une garantie ou un suivi après la livraison ?",
    a: "Absolument. Chaque création bénéficie d'une garantie technique incluse avec correction immédiate de toute anomalie, ainsi que d'une formation personnalisée pour vous apprendre à modifier vos textes et photos en toute autonomie.",
  },
];

export default function Faq(): React.ReactNode {
  return (
    <section id="faq" data-testid="faq-section" className="bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 font-sans text-3xl font-black tracking-[-0.03em] text-ink sm:text-4xl lg:text-[3rem] lg:leading-[1.06]">
            Les questions qu'on me pose avant de se lancer.
          </h2>
          <div className="mt-8 rounded-3xl border border-fogline bg-fog p-6">
            <p className="text-[14px] font-bold text-ink">Une autre question ?</p>
            <p className="mt-1 text-[13.5px] text-body">Appelez-moi directement, je décroche du lundi au samedi.</p>
            <a href="tel:+33668277776" className="mt-4 inline-flex items-center gap-2 font-mono text-[13px] font-semibold text-royal hover:underline">
              06 68 27 77 76 →
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="rounded-3xl border border-fogline bg-fog/60 px-6">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} data-testid={`faq-accordion-item-${i + 1}`} className="border-fogline last:border-0">
                <AccordionTrigger className="py-5 text-left font-sans text-[16px] font-bold text-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[14.5px] leading-relaxed text-body">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
