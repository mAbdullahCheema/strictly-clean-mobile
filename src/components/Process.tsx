import React from "react";
import { Phone, Navigation, Armchair, Sparkles } from "lucide-react";
import { businessConfig } from "../businessConfig";

export default function Process() {
  const steps = [
    {
      step: "01",
      title: "BOOK/CALL INSTANTLY",
      description: "Call Michael directly at (210) 269-9784 or specify your location, vehicle class, and selected package in our contact form below.",
      icon: Phone,
      accent: "from-[#00C2FF]/5 to-transparent",
      iconColor: "text-[#00C2FF]"
    },
    {
      step: "02",
      title: "WE COME TO YOU",
      description: "We navigate our fully organized mobile detailing unit straight to your San Antonio home, apartment complex, or business workspace.",
      icon: Navigation,
      accent: "from-[#00C2FF]/5 to-transparent",
      iconColor: "text-[#00C2FF]"
    },
    {
      step: "03",
      title: "METICULOUS WORK",
      description: "We perform heavy-duty vacuuming, upholstery restoration extractions, premium leather conditioning, and external hand washing/waxing.",
      icon: Armchair,
      accent: "from-[#00C2FF]/5 to-transparent",
      iconColor: "text-[#00C2FF]"
    },
    {
      step: "04",
      title: "SIGN-OFF & SPARKLE",
      description: "Inspect the immaculate glass shine and debris-free cabin before final delivery. We ensure you are ecstatic before driving off.",
      icon: Sparkles,
      accent: "from-[#00C2FF]/5 to-transparent",
      iconColor: "text-[#00C2FF]"
    }
  ];

  return (
    <section id="process" className="py-20 bg-[#0A0A0C] relative">
      <div className="absolute bottom-1/4 left-0 h-[300px] w-[300px] rounded-full bg-[#00C2FF]/5 blur-[90px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00C2FF]/10 bg-[#00C2FF]/5 px-3 py-1 text-xs font-bold text-[#00C2FF] uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5" />
            4-STEP DETAILING EXPERIENCE
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase text-gradient tracking-tight">
            OUR PROCESS
          </h2>
          <p className="text-neutral-400 font-medium text-xs sm:text-sm uppercase tracking-wide">
            We've streamlined our mobile service so you can enjoy premium auto care without shifting your plans, pausing your job, or leaving your home.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 relative">
          
          {/* Connecting Line for Desktops */}
          <div className="hidden md:block absolute top-8 left-8 right-8 h-[2px] bg-white/5 z-0" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative flex flex-col items-center text-center md:items-start md:text-left space-y-4 group z-10"
              >
                {/* Step Circle & Icon */}
                <div className="relative flex h-16 w-16 items-center justify-center rounded-xl bg-white/5 border border-white/5 group-hover:border-[#00C2FF] transition-all duration-300 shadow-xl">
                  {/* Step ID Overlay */}
                  <span className="absolute -top-3.5 -right-3.5 text-xs font-mono font-bold text-[#00C2FF] bg-[#0A0A0C] border border-white/5 px-2.5 py-1 rounded-lg">
                    {step.step}
                  </span>
                  <Icon className={`h-5 w-5 ${step.iconColor}`} />
                </div>

                {/* Step Content */}
                <div className="space-y-2">
                  <h3 className="font-display font-black text-white text-md uppercase tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
