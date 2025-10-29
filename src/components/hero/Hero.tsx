import { easeIn, easeOut, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import CircularExploreButton from "./Explore";

const Hero = () => {
  return (
    <section
    
     className="relative min-h-[600px] flex items-center bg-gradient-to-br from-navy via-navy-dark to-navy-light overflow-hidden" 
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        
        <img src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg" />
        
      </div>

      

      <div className="w-full h-auto min-h-[600px] bg-gradient-to-r from-navy  to-navy- mx-auto px-4 relative z-10">
        <div className="max-w-3xl p-16">

          <motion.div
            initial={{ opacity: 0, scale: 0 }}   // Starting state
            animate={{ opacity: 1, scale: 1 }}     // Animate to this state
            transition={{ duration: 0.8, ease:["easeIn", "easeInOut"] }}     // Animation timing
            whileHover={{ scale: 1.05 }}        // Hover effect
            whileTap={{ scale: 0.95 }}
          >
            <Button className="flex px-6 justify-center md:px-6 text-lg tracking-widest py-4  bg-primary text-white rounded-full font-semibold mb-6">
              INFORMATION TECHNOLOGY
            </Button>
            <h1 className="tracking-wider text-5xl md:text-6xl lg:text-8xl font-bold text-white mb-6 leading-widest">
              We Enhance <span className="text-8xl mt-1 tracking-wide md:tracking-widest font-semibold"> <br /> IT Business</span>
            </h1>
          </motion.div>

          <div className="flex flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: ["circIn", "circOut"] }}
            >
              <div className="">
                <CircularExploreButton />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0.2, 0.6, 1], scale: [0, 0.5, 1] }}
              transition={{ duration: 0.6, delay: 0.1, ease: ["easeIn", "easeOut"], times:[0, 0.5, 1] }}
            >
              <div>
                <p className="text-2xl md:text-xl lg:text-xl text-gray-300 mb-8 leading-relaxed">
                  Our goal is to propel your business forward using word-class cybersecurity and technology solutions. We provide the expertise.
                </p>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
