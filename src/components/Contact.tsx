import { Phone, MessageCircle, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "#C0001E" }}
    >
      {/* Dark overlay pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "rgba(0,0,0,0.45)" }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Need Help Right Now?
          </h2>
          <p className="text-lg text-red-100 max-w-xl mx-auto">
            Don't wait. Call or WhatsApp — we respond instantly.
          </p>
        </div>

        {/* Contact Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {/* Call Card */}
          <div
            className="flex flex-col items-center gap-4 p-8 text-center"
            style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.15)" }}
          >
            <div
              className="w-16 h-16 flex items-center justify-center rounded-full"
              style={{ background: "rgba(255,255,255,0.1)", border: "2px solid white" }}
            >
              <Phone className="w-7 h-7 text-white" />
            </div>
            <div>
              <div
                className="text-xl font-extrabold text-white mb-1"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Call Now
              </div>
              <div className="text-red-200 text-sm mb-4">Available 24/7 — Instant Response</div>
              <div className="text-2xl font-black text-white mb-4">050-3232452</div>
            </div>
            <a
              href="tel:+971503232452"
              data-testid="contact-call-btn"
              className="w-full py-4 font-bold text-center text-lg transition-all hover:opacity-90"
              style={{ background: "white", color: "#C0001E" }}
            >
              📞 Call Now
            </a>
          </div>

          {/* WhatsApp Card */}
          <div
            className="flex flex-col items-center gap-4 p-8 text-center"
            style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.15)" }}
          >
            <div
              className="w-16 h-16 flex items-center justify-center rounded-full"
              style={{ background: "rgba(37,211,102,0.2)", border: "2px solid #25D366" }}
            >
              <MessageCircle className="w-7 h-7" style={{ color: "#25D366" }} />
            </div>
            <div>
              <div
                className="text-xl font-extrabold text-white mb-1"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                WhatsApp
              </div>
              <div className="text-red-200 text-sm mb-4">Message us instantly</div>
              <div className="text-2xl font-black text-white mb-4">+971 50 323 2452</div>
            </div>
            <a
              href="https://wa.me/971503232452"
              data-testid="contact-whatsapp-btn"
              className="w-full py-4 font-bold text-center text-lg text-white transition-all hover:opacity-90"
              style={{ background: "#25D366" }}
            >
              💬 WhatsApp Us
            </a>
          </div>

          {/* Coverage Card */}
          <div
            className="flex flex-col items-center gap-4 p-8 text-center"
            style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(212,160,23,0.4)" }}
          >
            <div
              className="w-16 h-16 flex items-center justify-center rounded-full"
              style={{ background: "rgba(212,160,23,0.15)", border: "2px solid #D4A017" }}
            >
              <MapPin className="w-7 h-7" style={{ color: "#D4A017" }} />
            </div>
            <div>
              <div
                className="text-xl font-extrabold text-white mb-1"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Our Coverage
              </div>
              <div className="text-red-200 text-sm mb-4">Ajman, Dubai & All UAE</div>
              <div className="text-lg font-bold text-white mb-2">All 7 Emirates</div>
              <div className="text-sm text-gray-300">
                Dubai · Ajman · Sharjah · Abu Dhabi · RAK · UAQ · Fujairah
              </div>
            </div>
            <div
              className="w-full py-4 font-bold text-center text-lg"
              style={{ background: "rgba(212,160,23,0.2)", color: "#D4A017", border: "1px solid #D4A017" }}
            >
              🗺️ We Come to You
            </div>
          </div>
        </div>

        {/* Info Row */}
        <div
          className="flex flex-wrap justify-center gap-6 md:gap-12 pt-8 text-center"
          style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}
        >
          <div>
            <div className="text-xs uppercase tracking-widest text-red-200 mb-1">Owner</div>
            <div className="font-bold text-white">
              Shahid Iqbal{" "}
              <span dir="rtl" className="text-red-100">
                (شاهد اقبال)
              </span>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-red-200 mb-1">Available</div>
            <div className="font-bold text-white">24hrs / 7 Days / 365 Days</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-red-200 mb-1">Areas</div>
            <div className="font-bold text-white">Ajman · Dubai · All UAE</div>
          </div>
        </div>
      </div>
    </section>
  );
}
