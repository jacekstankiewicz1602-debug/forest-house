"use client";

import { useState, useEffect } from "react";
import { format, addDays } from "date-fns";
import { Calendar, Users, Home, ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PACKAGES = [
  { id: "standard", name: "Forest Suite", price: 1200, desc: "Perfect for couples. 800 sq ft with private sauna." },
  { id: "deluxe", name: "Canopy Villa", price: 2500, desc: "Suspended among the trees. 1500 sq ft with plunge pool." },
  { id: "estate", name: "The Entire Estate", price: 8000, desc: "Absolute privacy. All 3 cabins, private chef, and guides." },
];

export const BookingForm = () => {
  const [step, setStep] = useState(1);
  const [dates, setDates] = useState({ checkIn: new Date(), checkOut: addDays(new Date(), 3) });
  const [guests, setGuests] = useState(2);
  const [selectedPackage, setSelectedPackage] = useState(PACKAGES[0]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const nights = Math.ceil((dates.checkOut.getTime() - dates.checkIn.getTime()) / (1000 * 60 * 60 * 24));
    setTotalPrice(Math.max(1, nights) * selectedPackage.price);
  }, [dates, selectedPackage]);

  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  const renderStepIndicator = () => (
    <div className="flex justify-between items-center mb-12 relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-white/10 z-0"></div>
      <div 
        className="absolute left-0 top-1/2 -translate-y-1/2 h-[1px] bg-gold-400 z-0 transition-all duration-500"
        style={{ width: `${((step - 1) / 3) * 100}%` }}
      ></div>
      {[1, 2, 3, 4].map((i) => (
        <div 
          key={i} 
          className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-serif transition-colors duration-300 ${
            step >= i ? "bg-gold-500 text-forest-950" : "bg-forest-900 border border-white/20 text-white/50"
          }`}
        >
          {step > i ? <Check size={16} /> : i}
        </div>
      ))}
    </div>
  );

  return (
    <div className="glass-card p-6 md:p-12 w-full max-w-4xl mx-auto rounded-sm relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent z-0 pointer-events-none" />
      
      <div className="relative z-10">
        {renderStepIndicator()}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <h2 className="font-serif text-3xl text-white">Select Your Dates</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <label className="text-white/60 text-sm tracking-widest uppercase flex items-center gap-2">
                    <Calendar size={16} className="text-gold-400" /> Check-in
                  </label>
                  <input 
                    type="date" 
                    className="w-full bg-black/20 border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-gold-400 transition-colors"
                    value={format(dates.checkIn, "yyyy-MM-dd")}
                    min={format(new Date(), "yyyy-MM-dd")}
                    onChange={(e) => setDates({ ...dates, checkIn: new Date(e.target.value) })}
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-white/60 text-sm tracking-widest uppercase flex items-center gap-2">
                    <Calendar size={16} className="text-gold-400" /> Check-out
                  </label>
                  <input 
                    type="date" 
                    className="w-full bg-black/20 border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-gold-400 transition-colors"
                    value={format(dates.checkOut, "yyyy-MM-dd")}
                    min={format(addDays(dates.checkIn, 1), "yyyy-MM-dd")}
                    onChange={(e) => setDates({ ...dates, checkOut: new Date(e.target.value) })}
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <label className="text-white/60 text-sm tracking-widest uppercase flex items-center gap-2">
                  <Users size={16} className="text-gold-400" /> Guests
                </label>
                <div className="flex items-center gap-6 bg-black/20 border border-white/10 rounded-sm p-2 w-max">
                  <button 
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    className="w-10 h-10 rounded-sm flex items-center justify-center hover:bg-white/5 text-white transition-colors"
                  >-</button>
                  <span className="text-xl text-white min-w-[2ch] text-center">{guests}</span>
                  <button 
                    onClick={() => setGuests(Math.min(10, guests + 1))}
                    className="w-10 h-10 rounded-sm flex items-center justify-center hover:bg-white/5 text-white transition-colors"
                  >+</button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <h2 className="font-serif text-3xl text-white">Choose Your Sanctuary</h2>
              <div className="space-y-4">
                {PACKAGES.map((pkg) => (
                  <div 
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`p-6 border rounded-sm cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                      selectedPackage.id === pkg.id 
                        ? "border-gold-400 bg-gold-400/5" 
                        : "border-white/10 hover:border-white/30 bg-black/20 hover:bg-black/40"
                    }`}
                  >
                    {selectedPackage.id === pkg.id && (
                      <div className="absolute top-0 right-0 p-4">
                        <Check className="text-gold-400" size={24} />
                      </div>
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-serif text-2xl text-white group-hover:text-gold-200 transition-colors flex items-center gap-3">
                        <Home size={20} className="text-gold-400/50" />
                        {pkg.name}
                      </h3>
                      <span className="text-gold-400 font-medium">${pkg.price} <span className="text-white/40 text-sm font-light">/ night</span></span>
                    </div>
                    <p className="text-white/60 font-light max-w-xl">{pkg.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <h2 className="font-serif text-3xl text-white">Guest Details & Requests</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <label className="text-white/60 text-sm tracking-widest uppercase">First Name</label>
                  <input type="text" className="w-full bg-black/20 border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-gold-400 transition-colors" placeholder="e.g. Eleanor" />
                </div>
                <div className="space-y-4">
                  <label className="text-white/60 text-sm tracking-widest uppercase">Last Name</label>
                  <input type="text" className="w-full bg-black/20 border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-gold-400 transition-colors" placeholder="e.g. Vance" />
                </div>
                <div className="space-y-4 md:col-span-2">
                  <label className="text-white/60 text-sm tracking-widest uppercase">Email Address</label>
                  <input type="email" className="w-full bg-black/20 border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-gold-400 transition-colors" placeholder="eleanor@example.com" />
                </div>
                <div className="space-y-4 md:col-span-2">
                  <label className="text-white/60 text-sm tracking-widest uppercase">Special Requests / Dietary Requirements</label>
                  <textarea rows={4} className="w-full bg-black/20 border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-gold-400 transition-colors resize-none" placeholder="Let us know how we can make your stay perfect..."></textarea>
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 text-center py-12"
            >
              <div className="w-24 h-24 mx-auto border-2 border-gold-400 rounded-full flex items-center justify-center mb-8 bg-gold-400/5">
                <Check className="text-gold-400 w-12 h-12" />
              </div>
              <h2 className="font-serif text-4xl text-white mb-4">Request Submitted</h2>
              <p className="text-white/70 max-w-lg mx-auto font-light leading-relaxed mb-8">
                Thank you. Our concierge team will review your request for the <strong>{selectedPackage.name}</strong> and contact you shortly to confirm your reservation and arrange payment.
              </p>
              <div className="inline-block p-6 bg-black/20 border border-white/10 rounded-sm text-left">
                <p className="text-white/50 text-sm uppercase tracking-widest mb-2">Estimated Total</p>
                <p className="text-3xl text-gold-400 font-serif">${totalPrice.toLocaleString()}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Navigation */}
        {step < 4 && (
          <div className="mt-12 flex items-center justify-between pt-8 border-t border-white/10">
            {step > 1 ? (
              <button 
                onClick={handlePrev}
                className="px-6 py-3 text-white/70 hover:text-white uppercase tracking-widest text-sm transition-colors"
              >
                Back
              </button>
            ) : <div></div>}
            
            <div className="flex items-center gap-8">
              <div className="text-right hidden sm:block">
                <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Total</p>
                <p className="text-gold-400 font-serif text-2xl">${totalPrice.toLocaleString()}</p>
              </div>
              <button 
                onClick={handleNext}
                className="group flex items-center gap-3 px-8 py-4 bg-gold-500 text-forest-950 font-medium tracking-widest uppercase hover:bg-gold-400 transition-colors rounded-sm"
              >
                {step === 3 ? "Submit Request" : "Continue"}
                <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
