import { CheckCircle } from "lucide-react";

const areas = [
  "Dubai (Downtown, Marina, Jumeirah, Deira, Bur Dubai, Al Barsha, Sheikh Zayed Road)",
  "Ajman (All Areas)",
  "Sharjah",
  "Abu Dhabi",
  "Ras Al Khaimah",
  "Umm Al Quwain",
  "Fujairah",
  "Al Ain",
];

export function Coverage() {
  return (
    <section id="coverage" className="py-20 md:py-28" style={{ background: "#F5F5F5" }}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-4"
            style={{ color: "#0A0A0A", fontFamily: "'Syne', sans-serif" }}
          >
            We Come to You — Anywhere in UAE
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            From Downtown Dubai to the outer emirates — no location is too far
          </p>
          <div className="mt-5 mx-auto w-20 h-1" style={{ background: "#C0001E" }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Areas List */}
          <div className="flex flex-col gap-4">
            {areas.map((area, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 bg-white shadow-sm"
                style={{ borderLeft: "3px solid #C0001E" }}
              >
                <CheckCircle
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                  style={{ color: "#C0001E" }}
                />
                <span className="font-medium text-gray-800">{area}</span>
              </div>
            ))}
          </div>

          {/* Highlight Card */}
          <div
            className="p-8 md:p-10 flex flex-col gap-6 h-full"
            style={{ background: "#0A0A0A", border: "2px solid #D4A017" }}
          >
            <div>
              <div
                className="text-3xl md:text-4xl font-extrabold mb-2"
                style={{ color: "#D4A017", fontFamily: "'Syne', sans-serif" }}
              >
                Ajman & Dubai Based
              </div>
              <div
                className="text-xl font-bold text-white mb-6"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Reaching All 7 Emirates
              </div>
              <div className="w-12 h-0.5 mb-6" style={{ background: "#C0001E" }} />
              <div className="text-gray-300 mb-2 text-sm uppercase tracking-widest font-semibold">
                Major Highways Covered
              </div>
              <div className="flex flex-col gap-3 mt-4">
                {[
                  "Sheikh Zayed Road (E11)",
                  "Emirates Road (E311)",
                  "Dubai–Al Ain Road (E66)",
                ].map((highway) => (
                  <div
                    key={highway}
                    className="flex items-center gap-3 text-white font-medium text-base"
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: "#D4A017" }}
                    />
                    {highway}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-6" style={{ borderTop: "1px solid rgba(212,160,23,0.2)" }}>
              <a
                href="tel:+971503232452"
                data-testid="coverage-call-btn"
                className="flex items-center justify-center w-full py-4 font-bold text-white text-lg transition-all hover:opacity-90"
                style={{ background: "#C0001E" }}
              >
                📞 Call Now: 050-3232452
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
