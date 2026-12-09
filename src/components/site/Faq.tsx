import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Eyebrow, Reveal } from "./primitives";

const FAQS = [
  { q:"Comment se déroule un projet à distance ?", a:"Nous commençons par un échange téléphonique ou en visio pour comprendre votre activité et vos objectifs. Je vous présente ensuite une proposition claire, puis nous avançons par étapes avec des points réguliers." },
  { q:"Pourquoi les prestations sont-elles sur devis ?", a:"Le prix dépend du nombre de pages, des fonctionnalités, des contenus à préparer et du niveau d'accompagnement. Je préfère étudier votre besoin et vous proposer un devis adapté plutôt que d'afficher un prix qui ne correspondrait pas à votre projet." },
  { q:"Pouvez-vous m'aider si j'ai déjà un site ?", a:"Oui. Nous pouvons faire le point sur ce qui fonctionne, ce qui doit être amélioré et définir une refonte ou des corrections ciblées, sans repartir de zéro si ce n'est pas nécessaire." },
  { q:"Est-ce que je reste propriétaire de mon site ?", a:"L'objectif est que vous gardiez la maîtrise de votre projet et de ses accès. Les modalités concernant le nom de domaine, l'hébergement, le code et les comptes utilisés sont expliquées clairement avant le démarrage." },
  { q:"Intervenez-vous uniquement au Havre ?", a:"Non. Je suis basé au Havre, en Normandie, et les prestations sont organisées à distance partout en France." },
  { q:"Puis-je demander de l'aide ponctuellement ?", a:"Oui. Une demande ponctuelle d'assistance ou de correction peut être étudiée, tout comme un accompagnement régulier si vous avez besoin d'un suivi." },
];

export default function Faq(): React.ReactNode {
  return <section id="faq" data-testid="faq-section" className="bg-[#F4F7FC] py-24 lg:py-32">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.75fr_1.25fr] lg:gap-20 lg:px-8">
      <Reveal>
        <Eyebrow>Questions fréquentes</Eyebrow><h2 className="mt-5 text-4xl font-black leading-[1.02] tracking-[-.05em] text-ink sm:text-5xl">Avant de<br/><span className="text-royal">se lancer.</span></h2>
        <p className="mt-6 max-w-sm text-base leading-relaxed text-body">Vous voulez savoir comment ça se passe ? Voici les réponses aux questions les plus courantes.</p>
        <div className="mt-9 rounded-[26px] bg-[#111722] p-7 text-white"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/25 text-[#9BB9FF]"><MessageCircle className="h-5 w-5"/></span><h3 className="mt-5 text-xl font-extrabold">Une question particulière ?</h3><p className="mt-2 text-sm leading-relaxed text-white/55">Parlons directement de votre situation, sans engagement.</p><a href="tel:+33668277776" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#9BB9FF]">06 68 27 77 76 <ArrowUpRight className="h-4 w-4"/></a></div>
      </Reveal>
      <Reveal delay={.1}><Accordion type="single" collapsible className="space-y-3">
        {FAQS.map((f,i)=><AccordionItem key={i} value={`item-${i}`} data-testid={`faq-accordion-item-${i+1}`} className="overflow-hidden rounded-2xl border border-fogline bg-white px-6 data-[state=open]:border-royal/35 data-[state=open]:shadow-[0_18px_40px_-30px_rgba(37,99,235,.4)]"><AccordionTrigger className="gap-5 py-6 text-left text-[15px] font-bold text-ink hover:no-underline sm:text-base"><span className="mr-2 font-mono text-xs text-royal">0{i+1}</span>{f.q}</AccordionTrigger><AccordionContent className="pb-6 pl-9 text-[14px] leading-[1.8] text-body">{f.a}</AccordionContent></AccordionItem>)}
      </Accordion></Reveal>
    </div>
  </section>;
}
