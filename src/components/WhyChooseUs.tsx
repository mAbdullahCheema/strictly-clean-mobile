import React from "react";
import { Sparkles, Armchair, Navigation, ThumbsUp, ShieldCheck, Heart, Zap, PlaySquare } from "lucide-react";
import { businessConfig } from "../businessConfig";

export default function WhyChooseUs() {
  const cards = [
    {
      icon: Navigation,
      title: "WE COME TO YOU",
      description: "You never have to waste hours in public waiting rooms or deal with tedious transportation. We load up our fully equipped mobile detailing rig and wash, extraction-shampoo, and buff wax right at your address.",
      color: "from-[#00C2FF]/5 to-transparent",
      accent: "text-[#00C2FF]"
    },
    {
      icon: Armchair,
      title: "HARD MATERIAL SPECIALIST",
      description: "As Kirk, a local guide, verified: 'The beige seats in my vehicle are extremely hard to clean - Ecstatic I found Michael who is thorough and knows how to clean the material without residual water marks.'",
      color: "from-[#00C2FF]/5 to-transparent",
      accent: "text-[#00C2FF]"
    },
    {
      icon: Zap,
      title: "PROMPT & MOTIVATED OWNER",
      description: "We hate the back-and-forth as much as you do. Michael responds immediately to incoming mobile detail queries, provides direct transparent pricing structures, and shows up right on schedule.",
      color: "from-[#00C2FF]/5 to-transparent",
      accent: "text-[#00C2FF]"
    },
    {
      icon: ShieldCheck,
      title: "ECO-FRIENDLY FORMULAS",
      description: "Our high-grade interior shampoo solutions, leather conditions, and paint protection polishes are 100% biodegradable and non-toxic. Absolute safety for your children, pets, and delicate interior stitching.",
      color: "from-[#00C2FF]/5 to-transparent",
      accent: "text-[#00C2FF]"
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-[#0A0A0C] relative">
      <div className="absolute top-1/4 right-0 h-[300px] w-[300px] rounded-full bg-[#00C2FF]/5 blur-[80px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Text Left Column (4 columns) */}
          <div className="space-y-6 lg:col-span-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00C2FF]/10 bg-[#00C2FF]/5 px-3 py-1 text-xs font-bold text-[#00C2FF] uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5" />
              THE METICULOUS ADVANTAGE
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-gradient tracking-tight">
              WHY TRUST STRICTLY CLEAN
            </h2>
            
            <p className="text-neutral-400 font-light text-xs sm:text-sm uppercase tracking-wide leading-relaxed">
              We aren't a corporate car wash assembly line. We treat your Tesla, truck, SUV, or family sedan as if it were our own. No shortcuts, premium product lines, and prompt 24-hour service limits that move with your schedule.
            </p>

            {/* Quick Stats Block inside columns */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                <span className="font-sans font-black text-[#00C2FF] text-2xl">4.3★</span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold block mt-1">Google Rating</span>
              </div>
              <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                <span className="font-sans font-black text-[#00C2FF] text-2xl">24H</span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold block mt-1">Always Open</span>
              </div>
            </div>
          </div>

          {/* Cards Right Column (8 columns bento grid) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={i}
                  className="relative group overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-[#00C2FF] hover:shadow-2xl"
                >
                  {/* Decorative Background Glow Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-40 group-hover:opacity-100 transition-all duration-500 pointer-events-none`} />

                  <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-950 border border-white/5 text-white shadow-lg shadow-black/80">
                      <Icon className={`h-4.5 w-4.5 ${card.accent}`} />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display font-black text-white text-md uppercase tracking-tight">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
