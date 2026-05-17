import { useState, useEffect } from "react";
import { Phone, Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Coverage", href: "#coverage" },
    { name: "Why Us", href: "#why-us" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-brand-black shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col text-white group" data-testid="nav-logo">
          <div className="flex items-center gap-2">
            <Zap className="text-brand-gold w-6 h-6 md:w-8 md:h-8" />
            <span className="font-serif font-bold text-xl md:text-2xl tracking-wide uppercase">
              Recovery Service
            </span>
          </div>
          <span className="text-xs text-gray-400 font-sans tracking-widest pl-8 md:pl-10 uppercase">
            Shahid Iqbal
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white hover:text-brand-gold font-medium transition-colors text-sm uppercase tracking-wider"
                data-testid={`nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
              >
                {link.name}
              </a>
            ))}
          </div>
          <a href="tel:+971503232452" data-testid="nav-call-btn">
            <Button className="bg-brand-red hover:bg-red-800 text-white font-bold rounded-none px-6 py-5 flex items-center gap-2 shadow-lg transition-transform hover:-translate-y-1">
              <Phone className="w-4 h-4" />
              <span>Call Now: 050-3232452</span>
            </Button>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="nav-mobile-toggle"
        >
          {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-brand-black border-t border-zinc-800 shadow-2xl flex flex-col py-4 px-6 gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-white hover:text-brand-gold text-lg font-medium py-2 border-b border-zinc-800/50 uppercase tracking-wider"
              onClick={() => setIsMobileMenuOpen(false)}
              data-testid={`nav-mobile-link-${link.name.toLowerCase().replace(' ', '-')}`}
            >
              {link.name}
            </a>
          ))}
          <a href="tel:+971503232452" className="mt-4" data-testid="nav-mobile-call-btn">
            <Button className="w-full bg-brand-red hover:bg-red-800 text-white font-bold rounded-none py-6 text-lg flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              <span>050-3232452</span>
            </Button>
          </a>
        </div>
      )}
    </nav>
  );
}