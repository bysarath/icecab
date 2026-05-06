import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import icecabLogo from "@/assets/icecab-logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background/70 py-16 px-5 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
        <a href="#" className="flex items-center h-8 overflow-visible">
            <img
              src={icecabLogo}
              alt="Icecab"
              className="h-8 w-auto object-contain scale-150 origin-left"
              draggable={false}
            />
          </a>
          <p className="mt-4 font-body text-sm leading-relaxed">
            Professional taxi & minicab service operating across the United Kingdom. Available 24/7 for all your travel needs.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold text-background mb-4 uppercase tracking-wider">Quick Links</h4>
          <div className="flex flex-col gap-2.5 font-body text-sm">
            <a href="#services" className="hover:text-background transition-colors">Services</a>
            <a href="#why-us" className="hover:text-background transition-colors">Why Choose Us</a>
            <a href="#reviews" className="hover:text-background transition-colors">Reviews</a>
            <a href="#book" className="hover:text-background transition-colors">Book a Ride</a>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold text-background mb-4 uppercase tracking-wider">Contact</h4>
          <div className="flex flex-col gap-3 font-body text-sm">
            <a href="tel:+4407355588845" className="flex items-center gap-2.5 hover:text-background transition-colors">
              <Phone className="w-4 h-4" /> +44 07355 588 845
            </a>
            <a href="https://wa.me/441234567890" className="flex items-center gap-2.5 hover:text-background transition-colors">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <a href="mailto:icecab.co.uk" className="flex items-center gap-2.5 hover:text-background transition-colors">
              <Mail className="w-4 h-4" /> icecab.co.uk
            </a>
            <span className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4" /> London, United Kingdom
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-background/10 text-center font-body text-xs text-background/40">
        © {new Date().getFullYear()} IceCab Taxi. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
