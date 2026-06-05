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
        items={[
          "Cucinare è Amore",
          "Forno a Legna",
          "Pasta Fresca",
          "Mozzarella di Bufala",
          "Seit 1970",
          "Buon Appetito",
        ]}
      />
      <MenuSection />
      <CarDrive />
      <AboutSection />
      <Marquee
        items={["Ferrari", "Lamborghini", "Bugatti", "Maserati", "Pagani", "Alfa Romeo", "Porsche", "McLaren"]}
        reverse
      />
      <OffersSection />
      <CarDrive />
      <ContactSection />
    </>
  );
}
