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
    <section className="relative min-h-[100dvh] flex flex-col justify-center items-center bg-brand-black pt-24 pb-32">
      {/* Dynamic Background Elements - Wrapped in overflow-hidden to contain blur without clipping the stats bar */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
        {/* Central glowing spotlight */}
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-red/20 blur-[120px] rounded-full"></div>
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-brand-gold/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="container relative z-10 flex flex-col items-center text-center gap-8 mt-12">
        
        {/* Badge */}
        <div className="animate-fade-in-up inline-flex items-center gap-2 bg-zinc-900/80 border border-brand-red/50 text-brand-light px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide backdrop-blur-sm shadow-[0_0_15px_rgba(192,0,30,0.2)]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-red"></span>
          </span>
          UAE's Premier Recovery Service
        </div>
        
        {/* Headline */}
        <h1 className="animate-fade-in-up max-w-4xl text-5xl sm:text-6xl lg:text-7xl xl:text-[5rem] font-black text-white leading-[1.1] font-serif tracking-tight" style={{ animationDelay: '0.1s' }}>
          Stranded in Dubai? <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-red-500 drop-shadow-sm">We're On Our Way.</span>
        </h1>
        
        {/* Subheadline */}
        <p className="animate-fade-in-up text-lg md:text-xl text-gray-300 font-medium max-w-2xl leading-relaxed mx-auto" style={{ animationDelay: '0.2s' }}>
          24/7 Professional Car Recovery & Towing across Ajman, Dubai, and all UAE Emirates. 
          Fast, honest, and reliable roadside assistance when you need it most.
        </p>
        
        {/* Action Buttons */}
        <div className="animate-fade-in-up flex flex-col sm:flex-row items-center gap-5 mt-6 w-full sm:w-auto" style={{ animationDelay: '0.3s' }}>
          <a href="tel:+971503232452" className="w-full sm:w-auto" data-testid="hero-call-btn">
            <Button className="w-full sm:w-auto bg-brand-red hover:bg-red-800 text-white h-16 px-10 text-lg font-bold rounded-full shadow-[0_0_25px_rgba(192,0,30,0.5)] transition-all hover:scale-105 group relative overflow-hidden">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full"></div>
              <Phone className="w-6 h-6 mr-3 group-hover:animate-ping relative z-10" />
              <span className="relative z-10 tracking-wide">Call: 050-3232452</span>
            </Button>
          </a>
          
          <a href="https://wa.me/971503232452" className="w-full sm:w-auto" data-testid="hero-wa-btn">
            <Button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white h-16 px-10 text-lg font-bold rounded-full shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-all hover:scale-105 group">
              <MessageCircle className="w-6 h-6 mr-3" />
              <span className="tracking-wide">WhatsApp Us</span>
            </Button>
          </a>
        </div>
      </div>

      {/* Glassmorphism Stats Bar */}
      <div className="absolute bottom-0 left-0 w-full px-4 md:px-6 translate-y-1/2 z-20">
        <div 
          ref={statsRef} 
          className="container mx-auto max-w-5xl bg-zinc-900/60 backdrop-blur-xl border border-zinc-700/50 rounded-2xl md:rounded-full p-6 md:p-8 shadow-2xl animate-fade-in-up"
          style={{ animationDelay: '0.5s' }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-x-0 md:divide-x divide-zinc-700/50">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center text-center px-4 group">
              <Clock className="w-8 h-8 text-brand-red mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-3xl font-black text-white font-serif mb-1">{counts.always}/7</div>
              <div className="text-gray-400 font-semibold uppercase tracking-widest text-xs">Available</div>
            </div>
            
            {/* Stat 2 */}
            <div className="flex flex-col items-center text-center px-4 group">
              <Shield className="w-8 h-8 text-brand-gold mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-3xl font-black text-white font-serif mb-1">{counts.days}</div>
              <div className="text-gray-400 font-semibold uppercase tracking-widest text-xs">Days/Year</div>
            </div>
            
            {/* Stat 3 */}
            <div className="flex flex-col items-center text-center px-4 group">
              <MapPin className="w-8 h-8 text-brand-red mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-3xl font-black text-white font-serif mb-1">All UAE</div>
              <div className="text-gray-400 font-semibold uppercase tracking-widest text-xs">Coverage</div>
            </div>
            
            {/* Stat 4 */}
            <div className="flex flex-col items-center text-center px-4 group">
              <Zap className="w-8 h-8 text-brand-gold mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-3xl font-black text-white font-serif mb-1">{counts.response}m</div>
              <div className="text-gray-400 font-semibold uppercase tracking-widest text-xs">Avg. Arrival</div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}