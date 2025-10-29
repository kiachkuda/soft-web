import React from "react";
import { FaLaptopCode, FaCloud, FaRobot, FaShieldAlt } from "react-icons/fa"; // Example icons
import ServicesGrid from "./servicesGrid";

// Service item interface
interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface WhatWeOfferProps {
  services: ServiceItem[];
  sectionTitle?: string;
  sectionSubTitle?: string;
}

const WhatWeOffer: React.FC<WhatWeOfferProps> = ({
  services,
  sectionTitle = "What We Offer",
  sectionSubTitle = "We Deal With The Aspects Of Professional IT Services"
}) => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">{sectionTitle}</h2>
          { sectionSubTitle && <p className="mt-4 text-lg text-gray-600">{sectionSubTitle}</p> }
        </div>

        {/* Services grid */}
        <ServicesGrid />
      </div>
    </section>
  );
};

export default WhatWeOffer;
