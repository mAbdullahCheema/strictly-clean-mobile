import React, { useState } from "react";
import { Sparkles, Eye, Info, RefreshCw, FileText, CheckCircle } from "lucide-react";
import ImageSlotView from "./ImageSlotView";

export default function InteractiveGallery() {
  const [activeTab, setActiveTab] = useState<"exterior" | "interior">("exterior");

  return (
    <section id="gallery" className="py-20 bg-[#0A0A0C] relative">
      <div className="absolute top-0 left-1/3 h-[500px] w-[500px] rounded-full bg-[#00C2FF]/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00C2FF]/10 bg-[#00C2FF]/5 px-3 py-1 text-xs font-bold text-[#00C2FF] uppercase tracking-widest">
            <Eye className="h-3.5 w-3.5 text-[#00C2FF]" />
            MEDIA SHOWCASE & SLOT ALLOCATION
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase text-gradient tracking-tight">
            PLANNED MEDIA SHOWCASE
          </h2>
          <p className="text-[#00C2FF] font-black text-xs uppercase tracking-wider">
            PRE-DESIGNED MEDIA HOUSING PLANNED FOR REAL DIRECTORY PHOTOS
          </p>
          <p className="text-neutral-400 text-xs sm:text-sm uppercase tracking-wide font-medium">
            This interactive grid highlights exactly how your physical business photos (such as your pristine red Tesla, cloud-reflecting white truck, and black RAM cockpit) are structured into highly-responsive image slots.
          </p>

          {/* Quick tab controls to demonstrate dynamic reactivity */}
          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={() => setActiveTab("exterior")}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeTab === "exterior"
                  ? "bg-[#00C2FF] text-black font-extrabold accent-glow"
                  : "bg-white/5 text-neutral-400 hover:text-neutral-200"
              }`}
            >
              Exterior Wash Slots
            </button>
            <button
              onClick={() => setActiveTab("interior")}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeTab === "interior"
                  ? "bg-[#00C2FF] text-black font-extrabold accent-glow"
                  : "bg-white/5 text-neutral-400 hover:text-neutral-200"
              }`}
            >
              Interior & Service Slots
            </button>
          </div>
        </div>

        {/* Mapped Media Slots Grid */}
        <div className="mt-16">
          {activeTab === "exterior" ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              
              <div className="md:col-span-2 group relative">
                <div className="absolute top-4 left-4 z-20 rounded-full border border-[#00C2FF]/20 bg-black/90 px-3 py-1.5 text-[10px] font-bold text-[#00C2FF] tracking-wide uppercase">
                  Primary Cover Visual
                </div>
                <ImageSlotView
                  slotId="hero-primary"
                  className="min-h-[280px] md:min-h-[350px] h-full"
                />
              </div>

              <div className="group relative">
                <div className="absolute top-4 left-4 z-20 rounded-full border border-[#00C2FF]/20 bg-black/90 px-3 py-1.5 text-[10px] font-bold text-[#00C2FF] tracking-wide uppercase">
                  Texas Gloss Showcase
                </div>
                <ImageSlotView
                  slotId="gallery-truck-exterior"
                  className="min-h-[280px] md:min-h-[350px]"
                />
              </div>

            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              
              <div className="group relative">
                <div className="absolute top-4 left-4 z-20 rounded-full border border-[#00C2FF]/20 bg-black/90 px-3 py-1.5 text-[10px] font-bold text-[#00C2FF] tracking-wide uppercase">
                  Pristine Cabin Showcase
                </div>
                <ImageSlotView
                  slotId="gallery-truck-interior"
                  className="min-h-[260px] md:min-h-[300px]"
                />
              </div>

              <div className="group relative">
                <div className="absolute top-4 left-4 z-20 rounded-full border border-[#00C2FF]/20 bg-black/90 px-3 py-1.5 text-[10px] font-bold text-[#00C2FF] tracking-wide uppercase">
                  Upholstery Restoration
                </div>
                <ImageSlotView
                  slotId="hero-secondary"
                  className="min-h-[260px] md:min-h-[300px]"
                />
              </div>

              <div className="group relative">
                <div className="absolute top-4 left-4 z-20 rounded-full border border-[#00C2FF]/20 bg-black/90 px-3 py-1.5 text-[10px] font-bold text-[#00C2FF] tracking-wide uppercase">
                  Meticulous Buff Detail
                </div>
                <ImageSlotView
                  slotId="service-showroom"
                  className="min-h-[260px] md:min-h-[300px]"
                />
              </div>

            </div>
          )}
        </div>

        {/* Contextual Box explaining the OpenCode integration flow */}
        <div className="mt-12 p-8 rounded-2xl bg-white/[0.01] border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-1/2 right-0 h-40 w-40 rounded-full bg-[#00C2FF]/5 blur-2xl translate-x-10 -translate-y-10" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold font-mono tracking-wider text-[#00C2FF] uppercase">
                <RefreshCw className="h-4 w-4 text-[#00C2FF] animate-spin" />
                <span>AUTOMATED OPENCODE MATCHING READY</span>
              </div>
              <h3 className="font-display font-black text-white text-md sm:text-xl leading-snug uppercase tracking-tight">
                Download This Project & Let OpenCode Replace Your Real Images Instantly!
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                We've built all image placeholders using modern React props and custom HTML <strong>data-image-slot</strong> selectors. Your attached photos—including the red Tesla exterior and interior white seats—are fully analyzed. Drag and drop your real images into the downloaded project, and our seamless OpenCode handoff prompt compiles, renames, and inserts every asset pixel-perfectly.
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="flex flex-col gap-3 w-full sm:w-auto">
                <div className="flex items-center gap-2 rounded-lg bg-white/5 border border-white/5 p-3 text-xs text-neutral-300 font-bold uppercase tracking-wider">
                  <CheckCircle className="h-4.5 w-4.5 text-[#00C2FF] shrink-0" />
                  <span>Interactive Slider Slots Coded</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-white/5 border border-white/5 p-3 text-xs text-neutral-300 font-bold uppercase tracking-wider">
                  <CheckCircle className="h-4.5 w-4.5 text-[#00C2FF] shrink-0" />
                  <span>Alt text and Responsiveness Coded</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
