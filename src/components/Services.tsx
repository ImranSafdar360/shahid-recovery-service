import { Truck, Car, Battery, Circle, Fuel, MapPin } from "lucide-react";

const services = [
  {
    icon: "🚛",
    lucide: Truck,
    name: "Car Towing & Recovery",
    desc: "Safe flatbed towing for all vehicles across UAE",
  },
  {
    icon: "🚗",
    lucide: Car,
    name: "Accident Vehicle Recovery",
    desc: "Fast, professional accident scene recovery with care",
  },
  {
    icon: "🔋",
    lucide: Battery,
    name: "Battery Jump Start",
    desc: "Dead battery? We'll get you running within minutes",
  },
  {
    icon: "🛞",
    lucide: Circle,
    name: "Flat Tyre Assistance",
    desc: "On-spot tyre change or tow to nearest service center",
  },
  {
    icon: "⛽",
    lucide: Fuel,
    name: "Emergency Fuel Delivery",
    desc: "Ran out of petrol? We bring fuel to your location",
  },
  {
    icon: "🏜️",
    lucide: MapPin,
    name: "Off-Road & Desert Recovery",
    desc: "Stuck in sand dunes? Our team handles desert pulls",
  },
];

export function Services() {
  return (
    <section id="services" className="pt-32 pb-20 md:pt-40 md:pb-28" style={{ background: "#0A0A0A" }}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            What We Handle
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            From city highways to desert roads — we recover every vehicle, every situation
          </p>
          <div className="mt-5 mx-auto w-20 h-1" style={{ background: "#C0001E" }} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              data-testid={`service-card-${i}`}
              className="group relative flex flex-col gap-4 p-7 transition-all duration-300 cursor-default"
              style={{
                background: "#111111",
                borderTop: "4px solid #D4A017",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-8px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 16px 40px rgba(192,0,30,0.25)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              <div
                className="flex items-center justify-center w-14 h-14 rounded-full text-2xl flex-shrink-0"
                style={{ background: "rgba(192,0,30,0.15)", border: "2px solid #C0001E" }}
              >
                {service.icon}
              </div>
              <div>
                <h3
                  className="text-xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {service.name}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">{service.desc}</p>
              </div>
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: "#C0001E" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
