import React, { useState } from "react";
import { Phone, Mail, MapPin, Calendar, Car, Sparkles, CheckSquare, Send, CheckCircle, AlertTriangle } from "lucide-react";
import { businessConfig, detailingPackages } from "../businessConfig";
import ImageSlotView from "./ImageSlotView";

export default function ContactSection() {
  // Booking Form States
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    vehicleSize: "car" as "car" | "truck",
    selectedPackage: "showroom-detail",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Live Pricing Calculation based on State
  const activePackage = detailingPackages.find((p) => p.id === formData.selectedPackage) || detailingPackages[0];
  const activePrice = formData.vehicleSize === "car" ? activePackage.carPrice : activePackage.truckPrice;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setErrorMsg("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSizeChange = (size: "car" | "truck") => {
    setFormData((prev) => ({ ...prev, vehicleSize: size }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setErrorMsg("Please enter your name and phone number so we can contact you.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-[#0A0A0C] relative">
      <div className="absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-[#00C2FF]/5 blur-[100px]" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00C2FF]/10 bg-[#00C2FF]/5 px-3 py-1 text-xs font-bold text-[#00C2FF] uppercase tracking-widest">
            <Calendar className="h-3.5 w-3.5" />
            MOBILE BOOKING & LIVE ESTIMATION
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase text-gradient tracking-tight">
            BOOK YOUR DETAIL
          </h2>
          <p className="text-neutral-400 font-medium text-xs sm:text-sm uppercase tracking-wide">
            Configure your custom detail estimate below. Since Strictly Clean is fully mobile, Michael will dispatch our premium rig straight to you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          
          {/* Left Column: Info Cards & Mobile Rig Slot (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Card Grid */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6.5 space-y-6">
              
              <h3 className="font-display font-black text-white text-md uppercase tracking-tight">
                CONTACT DIRECTORY
              </h3>

              <div className="space-y-4">
                
                {/* Phone Card */}
                <a
                  href={`tel:${businessConfig.phoneRaw}`}
                  className="flex items-center gap-4 p-3 rounded-lg border border-white/5 bg-white/5 hover:border-[#00C2FF] transition-all group"
                  id="contact-phone"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-950 border border-white/5 text-[#00C2FF] group-hover:bg-[#00C2FF] group-hover:text-black transition-colors duration-300">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 font-bold">Call Michael</span>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#00C2FF] transition-colors uppercase">
                      {businessConfig.phone}
                    </span>
                  </div>
                </a>

                {/* Email Card */}
                <a
                  href={`mailto:${businessConfig.email}`}
                  className="flex items-center gap-4 p-3 rounded-lg border border-white/5 bg-white/5 hover:border-[#00C2FF] transition-all group"
                  id="contact-email"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-950 border border-white/5 text-[#00C2FF] group-hover:bg-[#00C2FF] group-hover:text-black transition-colors duration-300">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 font-bold">Email Query</span>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#00C2FF] transition-colors uppercase">
                      {businessConfig.email}
                    </span>
                  </div>
                </a>

                {/* Directions Card */}
                <a
                  href={businessConfig.directionsUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center gap-4 p-3 rounded-lg border border-white/5 bg-white/5 hover:border-[#00C2FF] transition-all group"
                  id="contact-directions"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-950 border border-white/5 text-[#00C2FF] group-hover:bg-[#00C2FF] group-hover:text-black transition-colors duration-300">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 font-bold">Get Directions</span>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#00C2FF] transition-colors truncate max-w-[200px] sm:max-w-xs uppercase">
                      {businessConfig.address}
                    </span>
                  </div>
                </a>

              </div>

              {/* Hours details with Always Open indicator */}
              <div className="border-t border-white/5 pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-400 font-medium uppercase tracking-wider">Service Hours:</span>
                  <span className="font-display font-black text-[#00C2FF] uppercase tracking-wider flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#00C2FF] animate-pulse" />
                    Always Open (24/7)
                  </span>
                </div>
              </div>

            </div>

            {/* Mobile Detailing Rig visual card placeholder */}
            <div className="relative group/rig">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-[#00C2FF]/5 to-blue-500/5 opacity-50 blur-md pointer-events-none" />
              <ImageSlotView
                slotId="contact-visual"
                className="min-h-[220px]"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-black/85 backdrop-blur-md border border-white/5 p-3 rounded-lg text-neutral-300 text-[11px] font-semibold uppercase tracking-wider text-center">
                *Strictly Clean mobilizes specialized pressure wash, carpet extractions, and polishing machinery to any site.
              </div>
            </div>

          </div>

          {/* Right Column: Premium Estimation & Booking Form Card (7 Columns) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/5 bg-[#101115] p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-28 w-28 rounded-full bg-[#00C2FF]/5 blur-xl pointer-events-none" />
              
              {!submitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-white text-md uppercase tracking-tight">
                      LIVE RATE ESTIMATOR
                    </h3>
                    <p className="text-neutral-400 text-xs font-light uppercase tracking-wider">
                      Choose your vehicle size and package. All calculations respond dynamically based on flyer limits.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs font-bold uppercase tracking-wide">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Estimation Selector Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Size selector */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                        1. SELECT VEHICLE SIZE
                      </label>
                      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-neutral-900 border border-white/5">
                        <button
                          type="button"
                          onClick={() => handleSizeChange("car")}
                          className={`flex items-center justify-center gap-2 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
                            formData.vehicleSize === "car"
                              ? "bg-[#00C2FF] text-black shadow-md"
                              : "text-neutral-400 hover:text-white"
                          }`}
                        >
                          <Car className="h-3.5 w-3.5 shrink-0" />
                          <span>SEDAN / COUPE</span>
                        </button>
                        
                        <button
                          type="button"
                          onClick={() => handleSizeChange("truck")}
                          className={`flex items-center justify-center py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
                            formData.vehicleSize === "truck"
                              ? "bg-[#00C2FF] text-black shadow-md"
                              : "text-neutral-400 hover:text-white"
                          }`}
                        >
                          <span className="shrink-0">SUV / TRUCK / VAN</span>
                        </button>
                      </div>
                    </div>

                    {/* Detailing Package dropdown */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                        2. SELECT PACKAGE
                      </label>
                      <select
                        name="selectedPackage"
                        value={formData.selectedPackage}
                        onChange={handleInputChange}
                        className="w-full h-11 px-4 py-2 text-xs font-bold rounded-xl bg-neutral-900 border border-white/5 text-white focus:border-[#00C2FF] focus:ring-1 focus:ring-[#00C2FF]/30"
                        id="booking-package-select"
                        aria-label="Package"
                      >
                        {detailingPackages.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>

                  </div>

                  {/* Estimation Price Box */}
                  <div className="p-4 rounded-xl bg-neutral-950 border border-white/5 flex items-center justify-between flex-wrap gap-4">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-[#00C2FF] font-black">
                        ESTIMATED FLAT RATE
                      </span>
                      <span className="text-[11px] text-neutral-400 font-light mt-0.5">
                        Selected: <strong className="text-white font-semibold">{activePackage.name}</strong>
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-neutral-400 text-sm font-light">$</span>
                      <span className="font-sans font-black text-[#00C2FF] text-3xl sm:text-4xl leading-none">
                        {activePrice}
                      </span>
                      <span className="text-[9px] text-neutral-500 font-mono tracking-wider uppercase ml-1 font-bold">
                        / FLAT rate
                      </span>
                    </div>
                  </div>

                  {/* Customer General Details Input Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-mono uppercase tracking-wider text-neutral-500">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Parit Malde"
                        className="w-full h-11 px-4 rounded-xl bg-neutral-900 border border-white/5 text-white focus:border-[#00C2FF] text-xs sm:text-sm focus:ring-1 focus:ring-[#00C2FF]/30"
                        id="booking-name"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-mono uppercase tracking-wider text-neutral-500">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. (210) 269-9784"
                        className="w-full h-11 px-4 rounded-xl bg-neutral-900 border border-white/5 text-white focus:border-[#00C2FF] text-xs sm:text-sm focus:ring-1 focus:ring-[#00C2FF]/30"
                        id="booking-phone"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-mono uppercase tracking-wider text-neutral-500">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. strictlyclean@yahoo.com"
                        className="w-full h-11 px-4 rounded-xl bg-neutral-900 border border-white/5 text-white focus:border-[#00C2FF] text-xs sm:text-sm focus:ring-1 focus:ring-[#00C2FF]/30"
                        id="booking-email"
                      />
                    </div>

                    {/* Detail Location Address */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-mono uppercase tracking-wider text-neutral-500">
                        Service Destination Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="e.g. Near Medical Center, San Antonio"
                        className="w-full h-11 px-4 rounded-xl bg-neutral-900 border border-white/5 text-white focus:border-[#00C2FF] text-xs sm:text-sm focus:ring-1 focus:ring-[#00C2FF]/30"
                        id="booking-address"
                      />
                    </div>

                  </div>

                  {/* Special Notes / Upholstery Stain Details */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-mono uppercase tracking-wider text-neutral-500">
                      Upholstery Type, Wood Trims or Key Stain Details
                    </label>
                    <textarea
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="e.g. Deep vacuum request for white seats, child stains on rear floor mats, or buff wax specifications."
                      className="w-full p-4 rounded-xl bg-neutral-900 border border-white/5 text-white focus:border-[#00C2FF] text-xs sm:text-sm focus:ring-1 focus:ring-[#00C2FF]/30 resize-none"
                      id="booking-notes"
                    />
                  </div>

                  {/* Booking Trigger Action Button */}
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#00C2FF] hover:bg-[#00ACEC] text-black py-4 font-bold uppercase tracking-widest shadow-lg text-xs transition-all active:scale-98 accent-glow cursor-pointer"
                    id="booking-submit-button"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Request - Michael Will reply instantly</span>
                  </button>

                </form>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    <CheckCircle className="h-10 w-10 animate-pulse" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-white text-xl sm:text-2xl uppercase tracking-tight">
                      REQUEST RECEIVED!
                    </h3>
                    <p className="text-sm text-neutral-300 max-w-md mx-auto">
                      Thank you, <strong className="text-white font-semibold">{formData.name}</strong>! Michael has received your request detailing estimate for <strong>{activePrice} / {activePackage.name}</strong>.
                    </p>
                    <p className="text-xs text-[#00C2FF] max-w-sm mx-auto font-bold uppercase tracking-wider">
                      Since Strictly Clean is highly responsive and always open, we will text your phone number <strong className="text-white font-semibold">{formData.phone}</strong> inside 5 minutes to confirm availability!
                    </p>
                  </div>

                  {/* Reset form view button */}
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        phone: "",
                        email: "",
                        address: "",
                        vehicleSize: "car",
                        selectedPackage: "showroom-detail",
                        notes: "",
                      });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-[#00C2FF] transition-colors"
                  >
                    <span>&larr;</span>
                    <span>Submit another vehicle detail inquiry</span>
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
