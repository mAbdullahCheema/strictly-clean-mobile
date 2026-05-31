import React, { useState, useEffect } from "react";
import { Phone, Menu, X, Sparkles, MapPin } from "lucide-react";
import { businessConfig } from "../businessConfig";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "SERVICES", href: "#pricing" },
    { label: "ADD-ONS", href: "#other-services" },
    { label: "METICULOUS EDGE", href: "#why-choose-us" },
    { label: "IMAGE SLOTS", href: "#gallery" },
    { label: "PROCESS", href: "#process" },
    { label: "FAQS", href: "#faqs" },
  ];

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "glossy-card border-b border-white/5 shadow-2xl backdrop-blur-md"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          
          {/* Logo with Branding */}
          <a
            href="#"
            className="flex items-center gap-2 group focus:outline-hidden"
            id="nav-logo"
            aria-label={businessConfig.name}
          >
            {/* Elegant SC Monogram Placeholder */}
            <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#00C2FF] font-sans font-black text-black text-xs">
              SC
            </div>
            
            <div className="flex flex-col">
              <span className="font-display font-black uppercase tracking-tighter text-white text-md leading-none group-hover:text-[#00C2FF] transition-colors">
                Strictly Clean
              </span>
              <span className="font-mono text-[9px] font-bold text-[#00C2FF]/90 uppercase tracking-widest mt-0.5 leading-none">
                Mobile Detail
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-widest font-semibold text-neutral-400 hover:text-[#00C2FF] transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="hidden sm:flex items-center gap-4">
            {/* Quick Location Badge */}
            <div className="hidden xl:flex items-center gap-1.5 rounded-full border border-white/5 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-neutral-400">
              <MapPin className="h-3.5 w-3.5 text-[#00C2FF]" />
              <span>SAN ANTONIO, TX</span>
            </div>

            {/* Tap to Call */}
            <a
              href={`tel:${businessConfig.phoneRaw}`}
              id="header-call-cta"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#00C2FF] hover:bg-[#00A1D6] text-black px-5 py-2.5 text-xs font-bold uppercase tracking-tighter accent-glow transition-all active:scale-95 duration-200"
            >
              <Phone className="h-3.5 w-3.5 animate-bounce group-hover:animate-none" />
              <span>{businessConfig.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-900 lg:hidden"
            id="mobile-menu-trigger"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="border-t border-white/5 bg-[#0A0A0C]/95 backdrop-blur-lg lg:hidden animate-fade-in">
          <div className="space-y-1.5 px-4 py-6">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-neutral-300 hover:bg-white/5 hover:text-[#00C2FF]"
              >
                {item.label}
              </a>
            ))}
            
            {/* Mobile Location */}
            <div className="flex items-center gap-2 px-3 py-2.5 text-xs text-neutral-400 font-bold uppercase tracking-wider">
              <MapPin className="h-4 w-4 text-[#00C2FF]" />
              <span>San Antonio, TX (We Come To You!)</span>
            </div>

            {/* Call Action */}
            <div className="pt-4">
              <a
                href={`tel:${businessConfig.phoneRaw}`}
                id="mobile-nav-call-cta"
                className="flex items-center justify-center gap-2.5 rounded-xl bg-[#00C2FF] py-3.5 text-xs font-bold text-black uppercase tracking-wider accent-glow"
              >
                <Phone className="h-4 w-4" />
                <span>Call Quick: {businessConfig.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
