import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative flex items-center justify-between bg-[#06194d] text-white rounded-3xl overflow-hidden w-full h-[90vh] px-20">
      {/* Left Content */}
      <div className="z-10 w-1/2 space-y-6">
        <div className="inline-block bg-[#0a56db] text-xs tracking-wider uppercase font-semibold px-4 py-1 rounded-full">
          Information Technology
        </div>

        <h1 className="text-8xl font-extrabold leading-tight">
          We Enhance <br /> <span className="font-light">IT Business</span>
        </h1>

        <p className="text-gray-300 max-w-md">
          Our goal is to propel your business forward using world-class
          cybersecurity and technology solutions. We provide the expertise.
        </p>

        {/* Circular Explore More Button */}
        <div className="flex items-center space-x-4 pt-4">
          <motion.div
            className="relative md:w-64 md:h-64 w-32 h-32 rounded-full border border-gray-400 flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
          >
            <span className="absolute text-[8px] tracking-[4px] uppercase text-gray-400">
              • Explore More • Explore More •
            </span>
            <div className="bg-[#0a56db] p-3 rounded-full text-white text-xl">
              <ArrowRight />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Image */}
      <div
        className="absolute right-0 top-0 w-1/2 h-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg')", // replace with your image
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-l from-[#06194d]/60 to-transparent"></div>
      </div>

      {/* Left Arrow */}
      <button className="absolute left-6 top-1/2 -translate-y-1/2 bg-white text-[#0a56db] w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-[#0a56db] hover:text-white transition">
        <ArrowLeft />
      </button>

      {/* Right Arrow */}
      <button className="absolute right-6 top-1/2 -translate-y-1/2 bg-white text-[#0a56db] w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-[#0a56db] hover:text-white transition">
        <ArrowRight />
      </button>
    </section>
  );
};

export default Hero;
