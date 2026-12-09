import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Approach from "@/components/site/Approach";
import Services from "@/components/site/Services";
import Realisations from "@/components/site/Realisations";
import Tarifs from "@/components/site/Tarifs";
import Faq from "@/components/site/Faq";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import SmoothScroll from "@/components/site/SmoothScroll";

const TITLE = "Aaron Web & Services — Création web & solutions numériques";
const DESC = "Création de sites web, interfaces numériques, refonte et assistance informatique par Aaron, créateur autodidacte au Havre. Projets étudiés sur mesure, partout en France à distance.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#070B13" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index(): React.ReactNode {
  return (
    <div className="dark min-h-screen overflow-hidden bg-[#070B13] font-sans text-slate-100">
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Approach />
        <Services />
        <Realisations />
        <Tarifs />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}
