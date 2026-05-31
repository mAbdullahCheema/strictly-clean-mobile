import React from "react";
import { Star, ShieldAlert, Clock, Map, PhoneCall } from "lucide-react";
import { businessConfig } from "../businessConfig";

export default function TrustStrip() {
  const metrics = [
    {
      icon: Star,
      label: "GOOGLE RATING",
      value: "4.3 / 5.0 STARS",
      detail: "Based on 6 real reviews",
      accent: "text-[#00C2FF] fill-[#00C2FF]",
    },
    {
      icon: Clock,
      label: "SERVICE HOURS",
      value: "OPEN 24 HOURS",
      detail: "Always open, day & night",
      accent: "text-[#00C2FF]",
    },
    {
      icon: Map,
      label: "SERVICE AREA",
      value: "SAN ANTONIO, TX",
      detail: "We travel directly to you",
      accent: "text-[#00C2FF]",
    },
    {
      icon: PhoneCall,
      label: "RESPONSIVENESS",
      value: "HIGHLY PROMPT",
      detail: "Michael answers instantly",
      accent: "text-[#00C2FF]",
    },
  ];

  return (
    <div className="relative border-y border-white/5 bg-[#0A0A0C]/90 py-6 backdrop-blur-md">
      <div className="absolute inset-0 bg-radial-gradient from-[#00C2FF]/5 to-transparent pointer-events-none" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-y-6 md:grid-cols-4 md:gap-x-8 md:gap-y-0">
          {metrics.map((metric, i) => {
            const Icon = metric.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-3.5 pl-2 sm:pl-4 border-l border-white/5 first:border-0"
              >
                <div className="rounded-xl bg-white/5 border border-white/5 p-2.5 shadow-md">
                  <Icon className={`h-4.5 w-4.5 ${metric.accent}`} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-neutral-500 uppercase">
                    {metric.label}
                  </span>
                  <span className="font-display font-black text-white text-xs sm:text-sm uppercase tracking-tight">
                    {metric.value}
                  </span>
                  <span className="text-[11px] text-neutral-400 font-light mt-0.5">
                    {metric.detail}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
