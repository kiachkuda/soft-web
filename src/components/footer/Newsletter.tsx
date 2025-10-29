import { Send } from "lucide-react";
import { motion } from "framer-motion";

const Newsletter = () => {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-white text-lg font-semibold">Newsletter</h3>
      <p className="text-gray-300 text-sm">
        Join the Community and Receive Our Monthly Newsletter Straight to Your Inbox
      </p>
      <div className="relative">
        <input
          type="email"
          placeholder="Your Email Address"
          className="w-full px-4 py-3 pr-12 rounded-full bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-1 top-1 flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground"
          aria-label="Subscribe"
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};

export default Newsletter;
