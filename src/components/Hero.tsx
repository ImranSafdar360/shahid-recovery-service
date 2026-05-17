import { useEffect, useState, useRef } from "react";
import { Phone, MessageCircle, MapPin, Clock, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [counts, setCounts] = useState({ always: 0, days: 0, response: 0 });
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Trigger animations
          let start = 0;
          const duration = 2000;
          const interval = 20;
          const steps = duration / interval;
          
          const timer = setInterval(() => {
            start++;
            setCounts({
              always: Math.min(24, Math.ceil((24 / steps) * start)),
              days: Math.min(365, Math.ceil((365 / steps) * start)),
              response: Math.min(30, Math.ceil((30 / steps) * start)),
            });
            if (start >= steps) clearInterval(timer);
          }, interval);
          
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center bg-brand-black overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
      
      {/* Red diagonal overlay */}
      <div className="absolute top-0 left-0 w-full h-full lg:w-2/3 bg-brand-red/10 clip-diagonal-left hidden lg:block" style={{ clipPath: 'polygon(0 0, 100% 0, 75% 100%, 0% 100%)' }}></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Content */}
        <div className="w-full lg:w-3/5 flex flex-col items-start gap-6 animate-fade-in-up mt-12 lg:mt-0">
          <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-brand-red/50 text-brand-light px-4 py-2 rounded-full text-sm font-medium">
            <span>🇦🇪</span>
            <span>Serving UAE Since Day One</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight font-serif">
            Stranded in Dubai?<br />
            <span className="text-brand-red inline-block mt-2">We're Already On Our Way.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 font-medium max-w-2xl leading-relaxed">
            24/7 Professional Car Recovery & Towing across Ajman, Dubai, and All UAE Emirates. 
            Fast, honest, and reliable roadside assistance when you need it most.
          </p>
          
          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 mt-4">
            <a href="tel:+971503232452" className="w-full sm:w-auto" data-testid="hero-call-btn">
              <Button className="w-full sm:w-auto bg-brand-red hover:bg-red-800 text-white h-16 px-8 text-lg font-bold rounded-none shadow-[0_0_20px_rgba(192,0,30,0.4)] transition-all hover:scale-105 group">
                <Phone className="w-6 h-6 mr-3 group-hover:animate-ping" />
                Call: 050-3232452
              </Button>
            </a>
            
            <a href="https://wa.me/971503232452" className="w-full sm:w-auto" data-testid="hero-wa-btn">
              <Button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white h-16 px-8 text-lg font-bold rounded-none shadow-lg transition-all hover:scale-105 group">
                <MessageCircle className="w-6 h-6 mr-3" />
                WhatsApp Us
              </Button>
            </a>
          </div>
          
          <div className="flex items-center gap-3 mt-4 text-brand-gold bg-brand-gold/10 px-4 py-2 border border-brand-gold/20 rounded">
            <Zap className="w-5 h-5" />
            <span className="font-semibold tracking-wide text-sm md:text-base">Avg. Response: 20–30 Minutes | No Hidden Charges</span>
          </div>
        </div>

        {/* Right Stats Block */}
        <div ref={statsRef} className="w-full lg:w-2/5 grid grid-cols-2 gap-4 lg:gap-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="bg-zinc-900 border-t-4 border-brand-red p-6 shadow-xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute -right-4 -top-4 opacity-5 text-brand-red">
              <Clock className="w-24 h-24" />
            </div>
            <div className="text-4xl md:text-5xl font-black text-white font-serif mb-2">{counts.always}/7</div>
            <div className="text-brand-gold font-bold uppercase tracking-wider text-sm">Always Available</div>
          </div>
          
          <div className="bg-zinc-900 border-t-4 border-brand-gold p-6 shadow-xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute -right-4 -top-4 opacity-5 text-brand-gold">
              <Shield className="w-24 h-24" />
            </div>
            <div className="text-4xl md:text-5xl font-black text-white font-serif mb-2">{counts.days}</div>
            <div className="text-brand-red font-bold uppercase tracking-wider text-sm">Days a Year</div>
          </div>
          
          <div className="bg-zinc-900 border-t-4 border-brand-gold p-6 shadow-xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute -right-4 -top-4 opacity-5 text-brand-gold">
              <MapPin className="w-24 h-24" />
            </div>
            <div className="text-3xl md:text-4xl font-black text-white font-serif mb-2 mt-1">All UAE</div>
            <div className="text-brand-red font-bold uppercase tracking-wider text-sm mt-1">Coverage</div>
          </div>
          
          <div className="bg-zinc-900 border-t-4 border-brand-red p-6 shadow-xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute -right-4 -top-4 opacity-5 text-brand-red">
              <Zap className="w-24 h-24" />
            </div>
            <div className="text-4xl md:text-5xl font-black text-white font-serif mb-2">{counts.response}m</div>
            <div className="text-brand-gold font-bold uppercase tracking-wider text-sm">Avg. Arrival</div>
          </div>
        </div>

      </div>
    </section>
  );
}