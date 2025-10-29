import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CircularExploreButton = () => {
  return (
    <div className="relative  md:w-32 md:h-32 flex items-center justify-center">
      {/* Rotating Circular Text */}
      <motion.svg
        className="absolute w-full h-full"
        viewBox="0 0 200 200"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
      >
        <defs>
          <path
            id="circlePath"
            d="M 100,100
               m -80,0
               a 80,80 0 1,1 160,0
               a 80,80 0 1,1 -160,0"
          />
        </defs>

        <text
          fill="#cbd5e1"
          fontSize="18"
          fontWeight="600"
          letterSpacing="1"
        >
          <textPath
            href="#circlePath"
            startOffset="0"
            textLength="505"
          >
               EXPLORE MORE • EXPLORE MORE • &nbsp;
          </textPath>
        </text>
      </motion.svg>

      {/* Center Button */}
      <button className="bg-[#0a56db] text-white rounded-full md:w-20 md:h-20 w-20 h-20 flex items-center justify-center hover:bg-[#094ac0] transition">
        <ArrowRight size={32} />
      </button>
    </div>
  );
};

export default CircularExploreButton;
