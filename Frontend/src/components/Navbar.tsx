import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Truck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Pricing", path: "/pricing" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 glass border-b-0">
      <div className="container-custom section-padding !py-0">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo Section - DispatchPro */}
<Link to="/" className="flex items-center gap-3 group">

  {/* Truck Icon Image */}
  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg glow-primary overflow-hidden">
    
    {/* Custom Truck Icon */}
    <img 
      src="/frontal-truck.png" 
      alt="DispatchPro Logo"
      className="w-6 h-6 object-contain"
    />

  </div>

  {/* Company Name */}
  <span className="text-xl font-heading font-bold text-foreground">
    Dispatch<span className="gradient-text">Pro</span>
  </span>

</Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full gradient-primary" />
                )}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact">
              <Button variant="outline" size="sm" className="rounded-xl border-border/50">
                Book Consultation
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="sm" className="rounded-xl gradient-primary border-0 shadow-lg glow-primary hover:opacity-90 transition-opacity">
                <Zap className="w-3.5 h-3.5 mr-1.5" />
                Get Started
              </Button>
            </Link>
          </div>

          <button
            className="lg:hidden p-2 rounded-lg text-foreground hover:bg-secondary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-3 px-4">
                <Link to="/contact" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full rounded-xl">Book Consultation</Button>
                </Link>
                <Link to="/contact" onClick={() => setIsOpen(false)}>
                  <Button className="w-full rounded-xl gradient-primary border-0">Get Started</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
