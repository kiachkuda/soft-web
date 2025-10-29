import { LucideIcon } from "lucide-react";

interface ContactDetailProps {
  Icon: LucideIcon;
  children: React.ReactNode;
}

const ContactDetail = ({ Icon, children }: ContactDetailProps) => {
  return (
    <div className="flex items-start gap-3">
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-navy-light">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 text-gray-300 text-sm">{children}</div>
    </div>
  );
};

export default ContactDetail;
