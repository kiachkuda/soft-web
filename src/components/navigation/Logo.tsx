import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-0 text-2xl font-bold">
      <span className="text-foreground">IT</span>
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
        Q
      </span>
      <span className="text-foreground">ORE</span>
    </Link>
  );
};

export default Logo;
