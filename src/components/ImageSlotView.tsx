import React from "react";
import { imageSlots } from "../businessConfig";

interface ImageSlotViewProps {
  slotId: string;
  className?: string;
}

export default function ImageSlotView({ slotId, className = "" }: ImageSlotViewProps) {
  const slot = imageSlots.find((s) => s.id === slotId);

  if (!slot) {
    return (
      <div className={`p-4 bg-red-950/30 border border-red-500/20 text-red-200 text-xs rounded-xl ${className}`}>
        Image Slot "{slotId}" Not Programmed
      </div>
    );
  }

  if (slot.imagePath) {
    return (
      <div
        data-image-slot={slot.id}
        id={`slot-${slot.id}`}
        className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-[#14151a] shadow-2xl ${className}`}
      >
        <img
          src={slot.imagePath}
          alt={slot.fallbackLabel}
          className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-3 left-3 rounded-full border border-[#00C2FF]/20 bg-black/80 px-2.5 py-1 text-[9px] font-mono font-bold text-[#00C2FF] uppercase tracking-wider backdrop-blur-sm">
          {slot.purpose}
        </div>
      </div>
    );
  }

  return (
    <div
      data-image-slot={slot.id}
      id={`slot-${slot.id}`}
      className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-[#14151a] shadow-2xl transition-all duration-500 hover:border-[#00C2FF]/30 hover:shadow-[#00C2FF]/5 ${className}`}
    >
      <div className="absolute -top-12 -left-12 h-32 w-32 rounded-full bg-[#00C2FF]/5 blur-3xl transition-all duration-700 group-hover:bg-[#00C2FF]/10" />
      <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-blue-500/5 blur-3xl transition-all duration-700 group-hover:bg-blue-500/10" />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      <div className="relative flex h-full w-full flex-col justify-between p-6 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 rounded-full border border-[#00C2FF]/10 bg-[#00C2FF]/5 px-2.5 py-1 text-[10px] font-mono text-[#00C2FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00C2FF] animate-pulse" />
            SLOT: {slot.id}
          </div>
        </div>

        <div className="my-8 flex flex-col items-center justify-center text-center">
          <div className="relative mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-neutral-900 border border-neutral-800 group-hover:bg-neutral-800/80 group-hover:border-[#00C2FF]/20 transition-all duration-500">
            <svg className="h-6 w-6 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
            </svg>
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#00C2FF] text-[8px] font-extrabold text-black">
              +
            </span>
          </div>
          <h4 className="font-display font-bold uppercase tracking-tight text-neutral-200 text-xs sm:text-sm group-hover:text-[#00C2FF] transition-colors duration-300">
            {slot.fallbackLabel}
          </h4>
          <p className="mt-1.5 max-w-xs text-xs text-neutral-400 font-light leading-relaxed px-2">
            {slot.description}
          </p>
        </div>

        <div className="border-t border-neutral-900 pt-3 text-center md:text-left">
          <span className="text-[10px] font-mono font-medium text-neutral-500 uppercase tracking-widest block mb-1">
            Suggested Real Content:
          </span>
          <span className="text-[11px] text-neutral-300 font-normal italic inline-flex items-center gap-1">
            <svg className="h-3.5 w-3.5 text-[#00C2FF]/60 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {slot.suggestedImage}
          </span>
        </div>
      </div>

      <span className="absolute block top-0 -left-[100%] w-1/2 h-full bg-linear-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none group-hover:animate-[shine_1s_ease-in-out_forwards]" />
    </div>
  );
}
