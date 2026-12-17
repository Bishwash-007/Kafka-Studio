import { Hero } from "@/components/home/Hero";
import { ClientStrip } from "@/components/home/ClientStrip";
import { ServicesRows } from "@/components/home/ServicesRows";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Process } from "@/components/home/Process";
import { Engage } from "@/components/home/Engage";
import { Testimonials } from "@/components/home/Testimonials";
import { TeamTeaser } from "@/components/home/TeamTeaser";
import { Faq } from "@/components/home/Faq";
import { ClosingCta } from "@/components/home/ClosingCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientStrip />
      <ServicesRows />
      <FeaturedWork />
      <Process />
      <Engage />
      <Testimonials />
      <TeamTeaser />
      <Faq />
      <ClosingCta />
    </>
  );
}
