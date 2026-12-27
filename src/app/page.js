import Hero from "@/components/Hero";
import SolutionsSection from "@/components/SolutionsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ImpactSection from "@/components/ImpactSection";
import AboutUsSection from "@/components/AboutUsSection";
import ContactSection from "@/components/ContactSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <div className="relative">
        <Hero />
        <SolutionsSection />
      </div>
      <div className="w-full bg-[#F5F1E9]">
        <WhyChooseUs />
        <ServicesSection />
        <TestimonialsSection />
        {/* <ImpactSection /> */}
        <AboutUsSection />
        <ContactSection />
        <FaqSection />
        <Footer />
      </div>
    </main>
  );
}
