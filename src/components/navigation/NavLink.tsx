import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface NavLinkProps {
  label: string;
  to: string;
  hasDropdown?: boolean;
}

const NavLink = ({ label, to, hasDropdown }: NavLinkProps) => {
  return (
    <motion.div whileHover={{ y: -2 }} className="relative group">
      <Link
        to={to}
        className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
      >
        {label}
        {hasDropdown && <ChevronDown className="w-4 h-4" />}
      </Link>
      {hasDropdown && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 pt-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto"
        >
          <div className="bg-card border border-border rounded-md shadow-lg p-2 min-w-[200px]">
            <Link
              to={`${to}/submenu1`}
              className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-sm transition-colors"
            >
              Submenu Item 1
            </Link>
            <Link
              to={`${to}/submenu2`}
              className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded-sm transition-colors"
            >
              Submenu Item 2
            </Link>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default NavLink;
