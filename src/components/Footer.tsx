import React from "react";
import { Phone, Mail, MapPin, Star, ShieldCheck, Heart } from "lucide-react";
import { businessConfig } from "../businessConfig";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050507] border-t border-white/5 pt-16 pb-12 text-neutral-400 font-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Segment: Brand, Contacts & Meta */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-12 border-b border-white/5">
          
          {/* Logo Column (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Elegant SC Monogram Brand */}
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#00C2FF] p-[1px] shadow-lg shadow-[#00C2FF]/15">
                <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#0A0A0C] font-display font-black text-[#00C2FF] tracking-tighter text-xs">
                  SC
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black uppercase tracking-wider text-white text-sm leading-none">
                  STRICTLY CLEAN
                </span>
                <span className="font-mono text-[9px] font-black text-[#00C2FF] uppercase tracking-widest mt-0.5 leading-none">
                  MOBILE DETAIL LLC
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              Strictly Clean Mobile Detail Service LLC provides high-end interior stain extractions, buffer waxing, and full vehicle decontaminations on-location 24 hours a day across San Antonio, TX.
            </p>

            {/* Micro Rating Row */}
            <div className="flex items-center gap-2 text-xs">
              <div className="flex text-[#00C2FF]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#00C2FF] text-[#00C2FF]" />
                ))}
              </div>
              <span className="text-white font-medium">{businessConfig.googleRating} Google Rating</span>
              <span className="text-neutral-700">|</span>
              <span className="text-neutral-500 font-bold uppercase tracking-wide">6 Verified Reviews</span>
            </div>

          </div>

          {/* Quick Links (3 columns) */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-display font-black text-white text-xs uppercase tracking-wider">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-xs font-medium uppercase tracking-wide">
              <li>
                <a href="#pricing" className="hover:text-[#00C2FF] transition-colors">
                  Detailing Packages
                </a>
              </li>
              <li>
                <a href="#other-services" className="hover:text-[#00C2FF] transition-colors">
                  Other Wash Services
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-[#00C2FF] transition-colors">
                  The Meticulous Advantage
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#00C2FF] transition-colors">
                  Our Media Showcase
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#00C2FF] transition-colors">
                  Our Simple Process
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-[#00C2FF] transition-colors">
                  Inquiries & FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details (4 columns) */}
          <div className="lg:col-span-4 space-y-5">
            <h4 className="font-display font-black text-white text-xs uppercase tracking-wider">
              BUSINESS COORDINATES
            </h4>
            <ul className="space-y-3.5 text-xs leading-relaxed uppercase tracking-wide font-medium">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-[#00C2FF] mt-0.5 shrink-0" />
                <span>
                  {businessConfig.address}
                  <span className="block text-neutral-500 text-[10px] mt-0.5 font-light">
                    {businessConfig.addressNotes}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-[#00C2FF] shrink-0" />
                <a href={`tel:${businessConfig.phoneRaw}`} className="text-white hover:text-[#00C2FF] font-black">
                  {businessConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-[#00C2FF] shrink-0" />
                <a href={`mailto:${businessConfig.email}`} className="hover:text-[#00C2FF]">
                  {businessConfig.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Segment: Trust badges, design tag and legal copyrights */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-500">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <span className="uppercase tracking-wide font-medium text-[10px]">
              &copy; {currentYear} {businessConfig.legalName}. All rights reserved and verified.
            </span>
            <span className="text-[9px] text-neutral-600 font-medium uppercase tracking-wider">
              Upholstery stains extractions, buff wax, and mobile wash services dispatched 24 hours a day.
            </span>
          </div>

          <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
            <span>Designed with precision for Michael by</span>
            <Heart className="h-3 w-3 text-[#00C2FF] fill-[#00C2FF] mx-0.5 animate-pulse" />
            <span className="text-[#00C2FF]">
              OpenCode Partner
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
