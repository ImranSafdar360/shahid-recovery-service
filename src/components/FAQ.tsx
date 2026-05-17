import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How quickly can you reach me in Dubai or Ajman?",
    a: "We typically arrive within 20–30 minutes depending on your exact location and traffic. We dispatch immediately after your call.",
  },
  {
    q: "Do you operate 24 hours including weekends and holidays?",
    a: "Yes. We are available 24 hours a day, 7 days a week, 365 days a year including all UAE public holidays.",
  },
  {
    q: "What types of vehicles do you recover?",
    a: "We handle all types: sedans, SUVs, luxury cars, sports cars, motorcycles, and light commercial vehicles.",
  },
  {
    q: "Can you recover a car from the desert or off-road?",
    a: "Yes. We handle off-road and desert recovery including sand pull-outs across UAE.",
  },
  {
    q: "How do I contact you in an emergency?",
    a: "Call directly on 050-3232452 or WhatsApp us at the same number. WhatsApp is the fastest way to share your location.",
  },
  {
    q: "Do you cover all UAE emirates?",
    a: "Yes. We are based in Ajman and Dubai but cover all seven emirates including Abu Dhabi, Sharjah, RAK, Fujairah, and Umm Al Quwain.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28" style={{ background: "#F8F8F8" }}>
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-14">
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-4"
            style={{ color: "#0A0A0A", fontFamily: "'Syne', sans-serif" }}
          >
            Common Questions
          </h2>
          <div className="mx-auto w-20 h-1" style={{ background: "#C0001E" }} />
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="overflow-hidden"
                style={{
                  background: "#FFFFFF",
                  border: isOpen ? "1px solid #C0001E" : "1px solid #E5E5E5",
                  transition: "border-color 0.2s",
                }}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  data-testid={`faq-item-${i}`}
                >
                  <span
                    className="font-semibold text-base md:text-lg"
                    style={{ color: "#1A1A1A", fontFamily: "'Syne', sans-serif" }}
                  >
                    {faq.q}
                  </span>
                  <ChevronDown
                    className="w-5 h-5 flex-shrink-0 transition-transform duration-300"
                    style={{
                      color: "#C0001E",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  />
                </button>
                <div
                  className="accordion-content"
                  style={{
                    maxHeight: isOpen ? "500px" : "0px",
                    overflow: "hidden",
                    transition: "max-height 0.35s ease-in-out",
                  }}
                >
                  <div
                    className="px-5 pb-5 text-gray-600 leading-relaxed"
                    style={{ borderTop: "1px solid #F0F0F0" }}
                  >
                    <p className="pt-4">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
