import { Phone, MessageCircle, Zap } from "lucide-react";

export function Footer() {
  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Coverage", href: "#coverage" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer style={{ background: "#0A0A0A" }}>
      <div className="container mx-auto px-4 md:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Left: Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Zap className="w-7 h-7" style={{ color: "#D4A017" }} />
              <span
                className="text-2xl font-extrabold text-white"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Recovery Service
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Fast. Honest. Always There.
            </p>
            <p className="text-gray-500 text-xs">
              Professional 24/7 car recovery and towing in Dubai, Ajman, and all UAE emirates.
            </p>
          </div>

          {/* Center: Links */}
          <div className="flex flex-col gap-4">
            <h4
              className="text-sm font-bold uppercase tracking-widest text-gray-400"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                  data-testid={`footer-link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact */}
          <div className="flex flex-col gap-4">
            <h4
              className="text-sm font-bold uppercase tracking-widest text-gray-400"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Contact Us
            </h4>
            <a
              href="tel:+971503232452"
              className="flex items-center gap-3 text-white font-bold text-lg hover:text-red-400 transition-colors"
              data-testid="footer-call-btn"
            >
              <Phone className="w-5 h-5" style={{ color: "#C0001E" }} />
              050-3232452
            </a>
            <a
              href="https://wa.me/971503232452"
              className="flex items-center gap-3 font-semibold transition-colors hover:opacity-80"
              style={{ color: "#25D366" }}
              data-testid="footer-whatsapp-btn"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
            <div className="text-gray-500 text-xs mt-2">
              Ajman & Dubai Based · All UAE Coverage
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="py-4"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "#050505" }}
      >
        <div className="container mx-auto px-4 md:px-6 text-center text-gray-600 text-xs">
          © {new Date().getFullYear()} Shahid Iqbal Recovery Service. All Rights Reserved. | Ajman & Dubai, UAE
        </div>
      </div>
    </footer>
  );
}
