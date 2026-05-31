import React, { useState } from "react";
import { Plus, Minus, HelpCircle, Sparkles } from "lucide-react";
import { faqsData } from "../businessConfig";

export default function FAQs() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faqs" className="py-20 bg-[#0A0A0C] relative">
      <div className="absolute top-1/2 left-0 h-[300px] w-[300px] rounded-full bg-[#00C2FF]/5 blur-[90px]" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00C2FF]/10 bg-[#00C2FF]/5 px-3 py-1 text-xs font-bold text-[#00C2FF] uppercase tracking-widest">
            <HelpCircle className="h-3.5 w-3.5" />
            COMMON DETAILS INQUIRIES
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase text-gradient tracking-tight">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-neutral-400 font-medium text-xs sm:text-sm uppercase tracking-wide">
            Everything you need to know about our mobile parameters, electrical plug setups, scheduling limits, and pricing adjustments.
          </p>
        </div>

        {/* FAQs Accordions */}
        <div className="space-y-4">
          {faqsData.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#00C2FF] bg-[#101115]"
                    : "border-white/5 bg-white/[0.02] hover:border-white/10"
                }`}
              >
                {/* Accordion Toggle Header */}
                <button
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-hidden"
                  id={`faq-trigger-${idx}`}
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-black text-white text-xs sm:text-sm uppercase tracking-tight pr-4">
                    {faq.question}
                  </span>
                  <div className="shrink-0 flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-900 border border-white/5 text-neutral-400">
                    {isOpen ? <Minus className="h-4 w-4 text-[#00C2FF]" /> : <Plus className="h-4 w-4" />}
                  </div>
                </button>

                {/* Accordion Body Content */}
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    isOpen ? "max-h-80 opacity-100 border-t border-white/5" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="p-6 text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                    {faq.answer}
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
