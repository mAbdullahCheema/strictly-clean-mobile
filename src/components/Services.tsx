import React, { useState } from "react";
import { Check, ShieldCheck, Car, HelpCircle, ArrowRight, Paintbrush, ShieldAlert, Sparkles, Droplet, Layers } from "lucide-react";
import { businessConfig, detailingPackages, secondaryServices } from "../businessConfig";

export default function Services() {
  // Vehicle size state selector to control premium reactive pricing
  const [vehicleSize, setVehicleSize] = useState<"car" | "truck">("car");

  return (
    <section id="pricing" className="py-20 bg-[#0A0A0C] relative">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-1/4 h-[400px] w-[400px] rounded-full bg-[#00C2FF]/5 blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00C2FF]/10 bg-[#00C2FF]/5 px-3 py-1 text-xs font-bold text-[#00C2FF] uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5" />
            TRANSPARENT PRICING
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase text-gradient tracking-tight">
            DETAILING PACKAGES
          </h2>
          <p className="text-neutral-400 font-medium text-xs sm:text-sm uppercase tracking-wider">
            No unexpected fees. Choose your package and toggle your vehicle size below for an instant, clear rate. All chemicals used are child, pet, and environment safe!
          </p>

          {/* Interactive Vehicle Sizer Togggler */}
          <div className="pt-6 flex justify-center">
            <div className="relative inline-flex flex-row p-1 rounded-full bg-white/5 border border-white/5 shadow-2xl">
              <button
                onClick={() => setVehicleSize("car")}
                className={`relative z-10 flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  vehicleSize === "car" ? "text-black bg-[#00C2FF]" : "text-neutral-400 hover:text-white"
                }`}
              >
                <Car className="h-3.5 w-3.5" />
                <span>SEDAN / COUPE</span>
              </button>
              
              <button
                onClick={() => setVehicleSize("truck")}
                className={`relative z-10 flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  vehicleSize === "truck" ? "text-black bg-[#00C2FF]" : "text-neutral-400 hover:text-white"
                }`}
              >
                <div className="font-bold flex items-center shrink-0">SUV / TRUCK / VAN</div>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Pricing Cards Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3 md:items-stretch">
          {detailingPackages.map((pkg) => {
            const isPopular = pkg.popular;
            const finalPrice = vehicleSize === "car" ? pkg.carPrice : pkg.truckPrice;

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-8 shadow-2xl transition-all duration-500 ${
                  isPopular
                    ? "border-[#00C2FF] bg-[#101115] scale-103 shadow-[#00C2FF]/10 ring-1 ring-[#00C2FF]/20 md:-translate-y-2 z-10"
                    : "border-white/5 bg-white/[0.02] hover:border-white/10"
                }`}
              >
                <div>
                  {/* Package Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      {pkg.badge && (
                        <span className="inline-block rounded-full bg-[#00C2FF]/10 px-2.5 py-1 text-[9px] font-bold text-[#00C2FF] uppercase tracking-wider mb-3">
                          {pkg.badge}
                        </span>
                      )}
                      <h3 className="font-display font-black text-white text-lg sm:text-xl uppercase tracking-tight">
                        {pkg.name}
                      </h3>
                    </div>
                  </div>

                  {/* Package Description */}
                  <p className="mt-4 text-xs text-neutral-400 font-light leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Pricing Display */}
                  <div className="mt-6 flex items-baseline">
                    <span className="text-neutral-500 text-sm font-light">$</span>
                    <span className="font-sans font-black text-white text-5xl leading-none">
                      {finalPrice}
                    </span>
                    <span className="ml-2 text-[10px] text-neutral-500 font-mono uppercase tracking-wider font-bold">
                      / Flat Rate
                    </span>
                  </div>

                  <div className="mt-6 border-t border-white/5 pt-6">
                    <span className="text-[10px] font-mono tracking-widest text-[#00C2FF] uppercase block font-bold mb-3">
                      EVERYTHING INCLUDED:
                    </span>
                    <ul className="space-y-3">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs text-neutral-300">
                          <Check className="h-4 w-4 text-[#00C2FF] mt-0.5 shrink-0" />
                          <span className="font-light leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Direct Trigger to Call or Estimator */}
                <div className="mt-8 pt-6 border-t border-white/5">
                  <a
                    href={`tel:${businessConfig.phoneRaw}`}
                    id={`cta-${pkg.id}`}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-lg py-4 text-xs font-bold uppercase tracking-tight transition-all duration-300 ${
                      isPopular
                        ? "bg-[#00C2FF] hover:bg-[#00ACEC] text-black shadow-lg accent-glow active:scale-98"
                        : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    <span>Instant Quote & Book</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Secondary Specialty Services Section */}
        <div id="other-services" className="mt-24 pt-16 border-t border-white/5">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <h3 className="font-display font-black text-[#f1f5f9] text-2xl sm:text-3xl uppercase tracking-tight">
              SPECIALTY SERVICES
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm font-light uppercase tracking-wide">
              Strictly Clean delivers professional home services and auto detailing under one roof with high-difficulty equipment solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 items-stretch">
            {secondaryServices.map((service, i) => {
              return (
                <div
                  key={service.id}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-6 flex flex-col justify-between shadow-xl"
                >
                  <div className="space-y-4">
                    {/* Header with Title */}
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/5 text-[#00C2FF]">
                        {service.id === "pressure-wash" ? (
                          <Droplet className="h-5 w-5" />
                        ) : service.id === "car-lots" ? (
                          <Car className="h-5 w-5" />
                        ) : (
                          <Layers className="h-5 w-5" />
                        )}
                      </div>
                      <h4 className="font-display font-black text-white text-sm uppercase tracking-tight">
                        {service.name}
                      </h4>
                    </div>

                    <p className="text-xs text-neutral-400 font-light leading-relaxed">
                      {service.description}
                    </p>

                    {/* Pricing Tiers Table */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[9px] font-mono tracking-widest text-[#00C2FF] uppercase block font-bold">
                        FLYER FLAT RATES:
                      </span>
                      {service.rates.map((rate, rIdx) => (
                        <div
                          key={rIdx}
                          className="flex items-center justify-between border-b border-white/5 py-2.5 text-xs"
                        >
                          <span className="text-neutral-300 font-light">{rate.label}</span>
                          <span className="font-sans font-bold text-[#00C2FF]">{rate.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Immediate Book button */}
                  <div className="mt-8 pt-4">
                    <a
                      href={`tel:${businessConfig.phoneRaw}`}
                      id={`cta-sec-${service.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 py-3.5 text-xs font-bold text-neutral-300 uppercase tracking-wider hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <span>Reserve Rate & Time</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Conditional Disclaimers from Image */}
          <div className="mt-10 max-w-3xl mx-auto rounded-lg bg-white/[0.01] border border-white/5 p-4 text-center">
            <span className="text-[10px] font-bold tracking-wider text-[#00C2FF] uppercase">
              IMPORTANT FLYER CONDITIONS:
            </span>
            <p className="mt-1 text-xs text-neutral-400 font-light max-w-2xl mx-auto leading-relaxed uppercase tracking-tight">
              *Additional charges may be added depending on the vehicle's excessive dirt condition. Each Showroom Detail service is sold separately at a rate of <strong>$50 apiece</strong> dynamically with any separate hand wash query.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
