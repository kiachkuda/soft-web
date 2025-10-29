import { Facebook, Twitter, Instagram, Linkedin, Dribbble } from "lucide-react";
import { motion } from "framer-motion";

const socialLinks = [
  { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { Icon: Dribbble, href: "https://dribbble.com", label: "Dribbble" },
];

const SocialLinks = () => {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-white text-lg font-semibold">Follow Us</h3>
      <div className="flex items-center gap-3">
        {socialLinks.map(({ Icon, href, label }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white text-navy hover:bg-primary hover:text-primary-foreground transition-colors"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon className="w-5 h-5" />
          </motion.a>
        ))}
      </div>
    </div>
  );
};

export default SocialLinks;
