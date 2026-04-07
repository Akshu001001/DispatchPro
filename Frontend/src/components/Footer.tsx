import { Link } from "react-router-dom";
import { Truck, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-navy text-navy-foreground overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative container-custom section-padding !pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Truck className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-heading font-bold">
                Dispatch<span className="text-primary">Pro</span>
              </span>
            </Link>
            <p className="text-sm text-navy-foreground/60 leading-relaxed mb-6">
              Professional dispatch services helping owner-operators and fleet owners maximize earnings and streamline operations.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-navy-foreground/5 border border-navy-foreground/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/30 transition-all duration-300">
                  <Icon className="w-4 h-4 text-navy-foreground/70" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-5 text-sm uppercase tracking-wider text-navy-foreground/50">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "About Us", path: "/about" },
                { name: "Pricing", path: "/pricing" },
                { name: "Testimonials", path: "/testimonials" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="group text-sm text-navy-foreground/60 hover:text-primary transition-colors flex items-center gap-1">
                  {link.name}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-5 text-sm uppercase tracking-wider text-navy-foreground/50">Our Services</h4>
            <div className="flex flex-col gap-3 text-sm text-navy-foreground/60">
              <span>Load Booking & Negotiation</span>
              <span>Route Planning</span>
              <span>Paperwork & Documentation</span>
              <span>Broker Communication</span>
              <span>24/7 Dispatch Support</span>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-5 text-sm uppercase tracking-wider text-navy-foreground/50">Contact Info</h4>
            <div className="flex flex-col gap-4">
              <a href="tel:+18001234567" className="flex items-center gap-3 text-sm text-navy-foreground/60 hover:text-primary transition-colors">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                </div>
                +1 (800) 123-4567
              </a>
              <a href="mailto:info@dispatchpro.com" className="flex items-center gap-3 text-sm text-navy-foreground/60 hover:text-primary transition-colors">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5 text-primary" />
                </div>
                info@dispatchpro.com
              </a>
              <div className="flex items-start gap-3 text-sm text-navy-foreground/60">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                </div>
                123 Logistics Way, Suite 100, Chicago, IL 60601
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-foreground/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-navy-foreground/40">
          <span>© {new Date().getFullYear()} DispatchPro. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-navy-foreground/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-navy-foreground/70 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
