import React from "react";
import { Star, MessageSquareQuote, CheckCircle, Sparkles } from "lucide-react";
import { reviewsData, businessConfig } from "../businessConfig";

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-[#0A0A0C] relative">
      <div className="absolute top-1/4 right-10 h-[400px] w-[400px] rounded-full bg-[#00C2FF]/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00C2FF]/10 bg-[#00C2FF]/5 px-3 py-1 text-xs font-bold text-[#00C2FF] uppercase tracking-widest">
            <Star className="h-3.5 w-3.5 fill-[#00C2FF] text-[#00C2FF]" />
            VERIFIED LOCAL TESTIMONY
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase text-gradient tracking-tight">
            SAN ANTONIO REVIEWS
          </h2>
          <p className="text-neutral-400 font-medium text-xs sm:text-sm uppercase tracking-wide">
            Read exactly what our clients say about Michael's prompt responsiveness, carpet extraction results, and exterior paint shine.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {reviewsData.map((review, i) => {
            return (
              <div
                key={i}
                className="relative rounded-2xl border border-white/5 bg-white/[0.02] p-8 shadow-2xl flex flex-col justify-between"
              >
                {/* Quote Icon Background */}
                <div className="absolute top-6 right-6 text-white/5 pointer-events-none">
                  <MessageSquareQuote className="h-10 w-10" />
                </div>

                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`h-3.5 w-3.5 ${
                          starIdx < review.rating
                            ? "fill-[#00C2FF] text-[#00C2FF]"
                            : "text-neutral-800"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed italic">
                    "{review.text}"
                  </p>
                </div>

                {/* Reviewer Meta */}
                <div className="mt-8 pt-5 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-display font-black text-white text-xs uppercase tracking-tight">
                      {review.author}
                    </span>
                    <span className="text-[9px] text-[#00C2FF] font-mono uppercase tracking-wider font-bold mt-0.5">
                      {review.role}
                    </span>
                  </div>
                  
                  {/* Verified Check */}
                  <div className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[9px] font-bold text-[#00C2FF] border border-white/5 uppercase tracking-wide">
                    <CheckCircle className="h-3 w-3" />
                    <span>Verified</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Interactive summary CTA card */}
        <div className="mt-12 text-center">
          <p className="text-neutral-500 text-xs font-bold uppercase tracking-wide">
            Have we recently detailed your vehicle? Contact Michael at (210) 269-9784 or write your feedback!
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <a
              href={`tel:${businessConfig.phoneRaw}`}
              id="reviews-call-cta"
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#00C2FF] hover:text-[#00ACEC]"
            >
              <span>Call Michael & Submit Feedback</span>
              <span>&rarr;</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
