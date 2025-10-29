import { MapPin, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import SocialIcon from "./SocialIcon";

const TopBar = () => {
  return (
    <div className="border-b border-border bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-12">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span>5th Street, 21st Floor, New York, USA</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="w-4 h-4 text-primary" />
              <a href="mailto:themeht23@gmail.com" className="hover:text-primary transition-colors">
                themeht23@gmail.com
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <SocialIcon Icon={Facebook} href="https://facebook.com" label="Facebook" />
            <SocialIcon Icon={Twitter} href="https://twitter.com" label="Twitter" />
            <SocialIcon Icon={Instagram} href="https://instagram.com" label="Instagram" />
            <SocialIcon Icon={Linkedin} href="https://linkedin.com" label="LinkedIn" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
