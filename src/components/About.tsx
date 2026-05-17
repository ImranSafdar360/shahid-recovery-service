import { Phone, MessageCircle, Clock } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 md:py-28" style={{ background: "#FFFFFF" }}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-4"
            style={{ color: "#0A0A0A", fontFamily: "'Syne', sans-serif" }}
          >
            About Shahid Iqbal
          </h2>
          <div className="mx-auto w-20 h-1" style={{ background: "#C0001E" }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Bio Text */}
          <div className="flex flex-col gap-6">
            <p className="text-gray-700 text-lg leading-relaxed">
              Shahid Iqbal{" "}
              <span className="font-bold text-gray-900" dir="rtl">
                (شاهد اقبال)
              </span>{" "}
              has been one of the most trusted names in vehicle recovery across Ajman and Dubai. With
              years of hands-on experience on UAE roads — from busy city highways to off-road desert
              terrain — Shahid and his team understand what drivers need most in a crisis:{" "}
              <strong>speed, honesty, and calm professionalism.</strong>
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Operating 24 hours, 7 days a week, 365 days a year — because breakdowns don't follow
              business hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a
                href="tel:+971503232452"
                data-testid="about-call-btn"
                className="flex items-center justify-center gap-3 py-4 px-8 font-bold text-white text-lg transition-all hover:opacity-90"
                style={{ background: "#C0001E" }}
              >
                <Phone className="w-5 h-5" />
                050-3232452
              </a>
              <a
                href="https://wa.me/971503232452"
                data-testid="about-whatsapp-btn"
                className="flex items-center justify-center gap-3 py-4 px-8 font-bold text-white text-lg transition-all hover:opacity-90"
                style={{ background: "#25D366" }}
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Card */}
          <div
            className="p-8 md:p-10"
            style={{ background: "#0A0A0A", border: "2px solid #D4A017" }}
          >
            <div className="flex flex-col gap-6">
              <div>
                <div
                  className="text-3xl font-extrabold text-white mb-1"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Shahid Iqbal
                </div>
                <div
                  className="text-2xl font-bold mb-2"
                  style={{ color: "#D4A017", fontFamily: "'Syne', sans-serif", direction: "rtl" }}
                >
                  شاهد اقبال
                </div>
                <div className="text-sm uppercase tracking-widest text-gray-400 font-semibold">
                  Founder & Lead Recovery Specialist
                </div>
              </div>

              <div className="w-12 h-0.5" style={{ background: "#C0001E" }} />

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 text-white">
                  <Phone className="w-5 h-5 flex-shrink-0" style={{ color: "#C0001E" }} />
                  <span className="font-semibold text-lg">050-3232452</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <MessageCircle className="w-5 h-5 flex-shrink-0" style={{ color: "#25D366" }} />
                  <span className="font-semibold">+971 50 323 2452 (WhatsApp)</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <Clock className="w-5 h-5 flex-shrink-0" style={{ color: "#D4A017" }} />
                  <span className="font-semibold">24 hrs / 7 Days / 365 Days</span>
                </div>
              </div>

              <div
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold"
                style={{
                  background: "rgba(0,200,0,0.1)",
                  border: "1px solid rgba(0,200,0,0.3)",
                  color: "#4ade80",
                }}
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Always Available — Never Closed
              </div>

              <a
                href="https://wa.me/971503232452"
                data-testid="about-card-whatsapp-btn"
                className="flex items-center justify-center gap-3 py-4 font-bold text-white text-lg transition-all hover:opacity-90"
                style={{ background: "#25D366" }}
              >
                <MessageCircle className="w-5 h-5" />
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
