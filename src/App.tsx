/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { Phone, Calendar, Sparkles } from "lucide-react";
import { businessConfig } from "./businessConfig";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import InteractiveGallery from "./components/InteractiveGallery";
import Process from "./components/Process";
import Reviews from "./components/Reviews";
import FAQs from "./components/FAQs";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  // Set accurate tab details to represent a complete website preview on startup
  useEffect(() => {
    document.title = `Strictly Clean | Premium Mobile Detailing in San Antonio, TX`;
    
    // Add custom Meta Description dynamically for SEO confidence
    const metaDesc = document.querySelector("meta[name='description']");
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "We come to you! Experience premium, 24/7 mobile detailing in San Antonio. Hot-water upholstery shampoo extractions, leather conditioning, and showroom-ready carnauba buff waxing."
      );
    } else {
      const newMeta = document.createElement("meta");
      newMeta.name = "description";
      newMeta.content =
        "We come to you! Experience premium, 24/7 mobile detailing in San Antonio. Hot-water upholstery shampoo extractions, leather conditioning, and showroom-ready carnauba buff waxing.";
      document.head.appendChild(newMeta);
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#060608] text-[#f1f5f9] font-sans antialiased selection:bg-[#00C2FF]/30 selection:text-white overflow-x-hidden">
      
      {/* Decorative top-most orbital glow */}
      <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-[#00C2FF]/5 blur-[120px] pointer-events-none" />

      {/* Primary Header */}
      <Navbar />

      {/* Main Core Layout Storytelling Sections */}
      <main className="relative z-10">
        
        {/* 1. Cinematic Hero Section */}
        <Hero />

        {/* 2. Micro Trust Metrics Strip */}
        <TrustStrip />

        {/* 3. Dynamic Interactive Detailing & Sizing Packages */}
        <Services />

        {/* 4. Meticulous Strengths Upholstery Analysis */}
        <WhyChooseUs />

        {/* 5. Planned Gallery & Image Slot Mappings */}
        <InteractiveGallery />

        {/* 6. Streamlined Customer Detailing Pipeline */}
        <Process />

        {/* 7. Authenticated Google Reviews */}
        <Reviews />

        {/* 8. Collapsible Accordion Inquiries */}
        <FAQs />

        {/* 9. Live Cost Calculators Form */}
        <ContactSection />

      </main>

      {/* Premium Footer */}
      <Footer />

      {/* Sticky Mobile Click-to-Call Bottom Bar (Visible only on screens below md: 768px Width) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0A0A0C]/95 border-t border-white/5 shadow-2xl backdrop-blur-md px-4 py-3 md:hidden flex items-center justify-between gap-4 animate-slide-up">
        
        <div className="flex flex-col text-left">
          <span className="font-mono text-[9px] font-bold text-[#00C2FF] uppercase tracking-widest leading-none">
            STRICTLY CLEAN MOBILE
          </span>
          <span className="text-[10px] font-black text-white mt-1 leading-none uppercase">
            ALWAYS OPEN 24/7
          </span>
        </div>

        <a
          href={`tel:${businessConfig.phoneRaw}`}
          id="mobile-sticky-bar-cta"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#00C2FF] hover:bg-[#00ACEC] text-black px-4 py-3.5 text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer text-center"
        >
          <Phone className="h-4 w-4 animate-bounce" />
          <span>CALL Michael</span>
        </a>

      </div>

    </div>
  );
}
