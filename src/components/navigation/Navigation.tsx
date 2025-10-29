import { Search, ShoppingCart, Grid } from "lucide-react";
import { motion } from "framer-motion";
import Logo from "./Logo";
import NavLink from "./NavLink";
import ContactInfo from "./ContactInfo";
import TopBar from "./TopBar";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-background shadow-sm"
    >
      <TopBar />
      <div className="border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Logo />

            <div className="flex items-center gap-8">
              <NavLink label="HOME" to="/" hasDropdown />
              <NavLink label="PAGES" to="/pages" hasDropdown />
              <NavLink label="SERVICES" to="/services" hasDropdown />
              <NavLink label="PORTFOLIO" to="/portfolio" hasDropdown />
              <NavLink label="BLOGS" to="/blogs" hasDropdown />
              <NavLink label="CONTACT US" to="/contact" />
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:text-primary transition-colors" aria-label="Search">
                <Search className="w-5 h-5" />
              </button>
              
              <div className="relative">
                <button className="p-2 hover:text-primary transition-colors" aria-label="Shopping cart">
                  <ShoppingCart className="w-5 h-5" />
                </button>
                <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                  2
                </span>
              </div>

              <ContactInfo />

              <button className="p-2 hover:text-primary transition-colors" aria-label="Menu">
                <Grid className="w-5 h-5" />
              </button>

              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 gap-2">
                GET A QUOTE
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
