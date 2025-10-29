import Navigation from "@/components/navigation/Navigation";
import Hero from "@/components/hero/Hero";
import Footer from "@/components/footer/Footer";
import ServiceGrid from "@/components/service/servicesGrid";
import { Microchip } from "lucide-react";
import TestimonialCard from '@/components/testimonials/TestimonialCard'
import About from "@/components/about/About";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <ServiceGrid />
        <About />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
