import { Headphones } from "lucide-react";

const ContactInfo = () => {
  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-muted rounded-full">
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
        <Headphones className="w-5 h-5 text-primary" />
      </div>
      <div className="flex flex-col">
        <span className="text-xs text-muted-foreground font-medium">FREE CONSULTANT:</span>
        <a href="tel:+912345678900" className="text-sm font-bold text-foreground hover:text-primary transition-colors">
          +91-234-567-8900
        </a>
      </div>
    </div>
  );
};

export default ContactInfo;
