import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

const ScrollToTop = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      onClick={scrollToTop}
      className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-navy hover:bg-primary hover:text-primary-foreground transition-colors"
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-6 h-6" />
    </motion.button>
  );
};

export default ScrollToTop;
