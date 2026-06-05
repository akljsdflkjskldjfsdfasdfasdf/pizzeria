import Hero from "@/components/sections/Hero";
import MenuSection from "@/components/sections/MenuSection";
import AboutSection from "@/components/sections/AboutSection";
import OffersSection from "@/components/sections/OffersSection";
import ContactSection from "@/components/sections/ContactSection";
import Marquee from "@/components/ui/Marquee";
import CarDrive from "@/components/ui/CarDrive";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        items={["Forno a Legna", "Seit 1970", "Mille Miglia", "Cucinare è Amore", "München", "Wood Fired"]}
      />
      <MenuSection />
      <CarDrive />
      <AboutSection />
      <OffersSection />
      <CarDrive />
      <ContactSection />
    </>
  );
}
