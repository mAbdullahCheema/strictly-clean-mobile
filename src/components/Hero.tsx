import React from "react";
import { Phone, Calendar, Star, Sparkles, Compass, ShieldCheck } from "lucide-react";
import { businessConfig } from "../businessConfig";
import ImageSlotView from "./ImageSlotView";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0A0A0C] pt-28 pb-16 lg:pt-40 lg:pb-24 blue-shine">
      {/* Decorative Cinematic Lights */}
      <div className="absolute top-1/4 -left-1/4 h-[500px] w-[500px] rounded-full bg-[#00C2FF]/10 blur-[120px]" />
      <div className="absolute top-1/3 -right-1/4 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:24px_24px] opacity-30 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Hero Copy (Left 6 Columns on Desktop) */}
          <div className="text-center lg:text-left lg:col-span-6 space-y-6">
            
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00C2FF]/15 bg-[#00C2FF]/5 px-3 py-1.5 text-xs font-bold text-[#00C2FF] uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-[#00C2FF] animate-spin" />
              <span>SAN ANTONIO'S 24/7 PREMIUM DETAILING</span>
            </div>

            {/* Direct Professional Headline (Bold Typography Theme Style) */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.9] tracking-tighter uppercase text-gradient mb-4">
              THE SHOWROOM FINISH <br/>
              <span className="text-[#00C2FF]">AT YOUR DOORSTEP.</span>
            </h1>

            {/* Highly Conversion-focused Intro */}
            <p className="mx-auto lg:mx-0 max-w-2xl text-[13px] sm:text-sm uppercase tracking-tight text-neutral-400 font-medium leading-relaxed">
              Serving San Antonio 24 hours a day. Meticulous, prompt, and thorough mobile car detailing brought straight to your driveway. We specialize in absolute exterior gloss and high-difficulty interior seat cleanups.
            </p>

            {/* Real Business Value Proposition */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-y-3 gap-x-4">
              <div className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                <Star className="h-4 w-4 fill-[#00C2FF] text-[#00C2FF]" />
                <span className="text-white">{businessConfig.googleRating} Google Rating</span>
              </div>
              <span className="text-neutral-800 hidden sm:inline">|</span>
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                <Compass className="h-4 w-4 text-[#00C2FF]" />
                <span>24/7 Availability</span>
              </div>
              <span className="text-neutral-800 hidden sm:inline">|</span>
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                <ShieldCheck className="h-4 w-4 text-[#00C2FF]" />
                <span>Eco-Safe Care</span>
              </div>
            </div>

            {/* Conversion CTA Grid */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={`tel:${businessConfig.phoneRaw}`}
                id="hero-call-now"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#00C2FF] hover:bg-[#00ACEC] text-black px-8 py-4 font-bold uppercase tracking-tight shadow-lg accent-glow transition-all active:scale-98 text-sm duration-200"
              >
                <Phone className="h-4 w-4 animate-pulse" />
                <span>Call Now: {businessConfig.phone}</span>
              </a>
              
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 py-4 font-bold uppercase tracking-wide hover:-translate-y-0.5 transition-all text-sm duration-200"
              >
                <Calendar className="h-4 w-4 text-[#00C2FF]" />
                <span>View Work & Packages</span>
              </a>
            </div>

            {/* Address Context */}
            <div className="text-neutral-500 text-xs uppercase tracking-wider font-semibold">
              Dispatching from: <span className="text-neutral-300 font-bold">{businessConfig.address}</span> ({businessConfig.addressNotes})
            </div>
          </div>

          {/* Graphic Interactive Slot Collage (Right 6 Columns) */}
          <div className="lg:col-span-6 relative flex flex-col gap-4">
            
            {/* Primary Exterior Image Slot Card */}
            <div className="relative group/hero-primary">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#00C2FF] to-blue-600 opacity-20 blur-sm group-hover/hero-primary:opacity-35 transition-all duration-500" />
              <ImageSlotView
                slotId="hero-primary"
                className="min-h-[260px] md:min-h-[300px] h-full"
              />
              <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-[#00C2FF]/30 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs text-[#00C2FF] font-bold tracking-wider uppercase shadow-xl">
                <Sparkles className="h-3.5 w-3.5 animate-spin text-[#00C2FF]" />
                EXTERIOR SHINE RESULT
              </div>
            </div>

            {/* Side-by-side secondary detail & promotional slots */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative group/hero-sec">
                <ImageSlotView
                  slotId="hero-secondary"
                  className="min-h-[220px]"
                />
                <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[10px] text-[#00C2FF] font-bold tracking-wide uppercase">
                  Interior Detail Spot
                </div>
              </div>
              
              {/* Value Proposition interactive Card */}
              <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#14151a] p-6 flex flex-col justify-between shadow-2xl">
                <div className="absolute -top-6 -right-6 h-20 w-20 rounded-full bg-blue-500/10 blur-xl" />
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-900 border border-neutral-850 text-[#00C2FF]">
                  <Star className="h-5 w-5 fill-[#00C2FF] text-[#00C2FF]" />
                </div>
                <div className="mt-4 space-y-1">
                  <span className="text-[9px] font-mono tracking-widest text-[#00C2FF] uppercase block font-bold">
                    CUSTOMER SPOTLIGHT
                  </span>
                  <h4 className="font-display font-black uppercase text-white text-xs sm:text-sm">
                    "Michael did an excellent job!"
                  </h4>
                  <p className="text-[11px] text-neutral-400 font-light leading-relaxed italic">
                    — All stains on fabric seat covers were thoroughly cleaned. Sparkling-clean finish!
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
