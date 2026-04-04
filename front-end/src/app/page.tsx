import { Hero } from "@/features/home/components/Hero";
import { Biography } from "@/features/home/components/Biography";
import { Education } from "@/features/home/components/Education";
import { TechGrid } from "@/features/home/components/TechGrid";
import { Timeline } from "@/features/experience/components/Timeline";
import { Gallery } from "@/features/portfolio/components/Gallery";
import { FaqAccordion } from "@/features/faq/components/FaqAccordion";
import { ContactSection } from "@/features/contact/components/ContactSection";

const Home = () => {
  return (
    <>
      <Hero />
      <Biography />
      <Education />
      <TechGrid />
      <Timeline />
      <Gallery />
      <FaqAccordion />
      <ContactSection />
    </>
  );
};

export default Home;
