import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Services from "@/components/site/Services";
import Approach from "@/components/site/Approach";
import Tarifs from "@/components/site/Tarifs";
import Realisations from "@/components/site/Realisations";
import Faq from "@/components/site/Faq";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import SmoothScroll from "@/components/site/SmoothScroll";

const TITLE = "Aaron Web & Services — Sites web & assistance au Havre";
const DESC = "Création de sites web, refonte, maintenance et assistance informatique à distance, depuis Le Havre.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index(): React.ReactNode {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Approach />
        <Tarifs />
        <Realisations />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}
