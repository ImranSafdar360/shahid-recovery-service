import { Clock, Zap, DollarSign, Shield, Star } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "24/7/365 Availability",
    desc: "We never close. Day, night, weekends, holidays — we answer.",
  },
  {
    icon: Zap,
    title: "Fast Response Time",
    desc: "Our team is dispatched immediately. Average arrival: 20–30 minutes.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    desc: "No hidden fees. You know the cost before we arrive.",
  },
  {
    icon: Shield,
    title: "Safe & Secure Handling",
    desc: "Flatbed trucks, trained operators, your vehicle is in safe hands.",
  },
];

const testimonials = [
  {
    name: "Mohammed Al-Rashidi",
    location: "Dubai",
    text: "Called at 2am on Sheikh Zayed Road, Shahid's team arrived in 25 minutes. Professional and honest price. 5 stars.",
  },
  {
    name: "Priya Sharma",
    location: "Ajman",
    text: "Battery died in a parking lot. They came fast, fixed it on the spot. Will save the number forever.",
  },
  {
    name: "Khalid Hassan",
    location: "Sharjah",
    text: "Had an accident on Emirates Road. They recovered my car safely and were very respectful. Highly recommend.",
  },
];

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "#0A0A0A" }}
    >
      {/* Diagonal red stripe */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "repeating-linear-gradient(135deg, transparent, transparent 80px, rgba(192,0,30,0.04) 80px, rgba(192,0,30,0.04) 82px)",
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-14">
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Why Drivers Trust Shahid Iqbal Recovery
          </h2>
          <div className="mt-5 mx-auto w-20 h-1" style={{ background: "#C0001E" }} />
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={i}
                className="flex gap-5 p-7"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  className="flex items-center justify-center w-14 h-14 flex-shrink-0"
                  style={{ background: "rgba(192,0,30,0.15)", border: "2px solid #C0001E" }}
                >
                  <Icon className="w-6 h-6" style={{ color: "#C0001E" }} />
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-white mb-2"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {feat.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div
          className="pt-12"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <h3
            className="text-center text-2xl font-bold text-white mb-8"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            What Our Customers Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                data-testid={`testimonial-card-${i}`}
                className="p-6 flex flex-col gap-4"
                style={{
                  background: "#111111",
                  borderTop: "3px solid #D4A017",
                }}
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-current" style={{ color: "#D4A017" }} />
                  ))}
                </div>
                <p className="text-gray-300 italic leading-relaxed text-sm">"{t.text}"</p>
                <div className="mt-auto">
                  <div className="font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                    {t.name}
                  </div>
                  <div className="text-sm" style={{ color: "#D4A017" }}>
                    {t.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
