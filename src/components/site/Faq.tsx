import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Eyebrow, Reveal } from "./primitives";

const FAQS = [
  { q:"Tu es autodidacte : comment travailles-tu ?", a:"Je me forme par moi-même et j'apprends en pratiquant. Je prends le temps de comprendre les besoins, de tester les solutions et de vérifier ce que je mets en place. Je reste transparent sur mon niveau, les limites éventuelles et ce qui peut être réalisé." },
  { q:"Quels types de projets peux-tu prendre en charge ?", a:"Je peux étudier la création ou la refonte de sites vitrines, des pages web, des interfaces et de petits outils numériques. Pour les fonctionnalités plus spécifiques, je vérifie d'abord la faisabilité et le périmètre avant de proposer une réalisation." },
  { q:"Comment se déroule un projet ?", a:"Nous commençons par un échange pour comprendre votre activité et vos objectifs. Je clarifie ensuite le contenu, les fonctionnalités, les étapes et le devis. Si nous avançons ensemble, je construis la solution et vous partage les points importants pour recueillir vos retours." },
  { q:"Pourquoi le tarif est-il sur devis ?", a:"Le prix dépend du nombre de pages, du contenu à créer ou intégrer, des fonctionnalités, des outils nécessaires et du niveau d'accompagnement. Le devis permet de savoir précisément ce qui est compris, sans afficher un prix générique qui pourrait être trompeur." },
  { q:"Peux-tu aider avec un site déjà existant ?", a:"Oui, selon la technologie utilisée et l'accès disponible, nous pouvons étudier une refonte, des corrections, des évolutions de contenu ou une amélioration de l'affichage. Je commence par regarder la situation avant de confirmer ce qui est possible." },
  { q:"Fais-tu aussi de l'assistance informatique ?", a:"Je peux étudier des demandes d'accompagnement à distance sur les usages numériques et les outils courants. Le problème est décrit avant l'intervention pour vérifier que je peux vous aider." },
  { q:"Où es-tu situé ?", a:"Je suis basé au Havre, en Normandie. Les échanges et les projets peuvent être organisés à distance partout en France." },
];

export default function Faq(): React.ReactNode {
  return (
    <section id="faq" data-testid="faq-section" className="relative overflow-hidden border-y border-white/10 bg-[#0A111D] py-24 text-white lg:py-32">
      <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.78fr_1.22fr] lg:gap-20 lg:px-8">
        <Reveal>
          <Eyebrow light>Questions fréquentes</Eyebrow>
          <h2 className="mt-5 text-4xl font-black leading-[1.02] tracking-[-.055em] sm:text-5xl">Les réponses<br /><span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">avant de se lancer.</span></h2>
          <p className="mt-6 max-w-sm text-sm leading-[1.9] text-slate-400">Un projet numérique soulève souvent quelques questions. Voici des repères pour mieux comprendre ma façon de travailler.</p>
          <div className="mt-9 rounded-[26px] border border-cyan-300/15 bg-gradient-to-br from-[#11273A] to-[#11152A] p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200"><MessageCircle className="h-5 w-5" /></span>
            <h3 className="mt-5 text-xl font-extrabold text-white">Une autre question ?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">Décrivez-moi votre besoin directement. Nous verrons ensemble si je peux vous accompagner.</p>
            <a href="mailto:aaronhubert443@gmail.com" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:gap-3 hover:text-white">M'écrire un message <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </Reveal>
        <Reveal delay={.1}>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((item, index) => <AccordionItem key={index} value={"faq-" + index} data-testid={"faq-accordion-item-" + (index + 1)} className="overflow-hidden rounded-2xl border border-white/10 bg-[#111B2A] px-6 transition data-[state=open]:border-cyan-300/30 data-[state=open]:bg-[#142033]">
              <AccordionTrigger className="gap-5 py-6 text-left text-sm font-bold text-white hover:no-underline sm:text-base"><span className="mr-2 font-mono text-[10px] text-cyan-300">0{index + 1}</span>{item.q}</AccordionTrigger>
              <AccordionContent className="pb-6 pl-9 text-sm leading-[1.9] text-slate-400">{item.a}</AccordionContent>
            </AccordionItem>)}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
