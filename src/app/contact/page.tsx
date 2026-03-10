"use client";

import { MapPin, Phone, Mail, Instagram, Send, Check } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Contact() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setFormStatus("success");
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 px-6 w-full max-w-7xl mx-auto relative">
      <section className="mb-20 text-center max-w-3xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">Contact Us</h1>
        <p className="text-white/70 font-light leading-relaxed">
          Whether you&apos;re beginning to plan your retreat or have specific questions about our sanctuary,
          our dedicated team is available to assist you with every extraordinary detail.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative z-10 w-full">
        {/* Contact Information */}
        <div className="space-y-12">
          <div>
            <h2 className="font-serif text-3xl text-white mb-2">The Estate</h2>
            <p className="text-white/50 text-sm tracking-widest uppercase mb-8">Cascade Mountains, Washington</p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-gold-400 group-hover:bg-gold-400/5 transition-all duration-300">
                  <MapPin size={18} className="text-gold-400" />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1 tracking-wider text-sm uppercase">Location</h3>
                  <p className="text-white/60 font-light">1000 Whispering Pines Way<br/>Cascade Mountains, WA 98236</p>
                  <p className="text-gold-400/80 text-sm mt-2 italic font-serif">Coordinates provided upon booking confirmation to ensure absolute privacy.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-gold-400 group-hover:bg-gold-400/5 transition-all duration-300">
                  <Phone size={18} className="text-gold-400" />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1 tracking-wider text-sm uppercase">Concierge</h3>
                  <p className="text-white/60 font-light hover:text-gold-400 transition-colors cursor-pointer">+1 (800) 555-0199</p>
                  <p className="text-white/40 text-sm mt-1">Available 24/7 for reservations</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-gold-400 group-hover:bg-gold-400/5 transition-all duration-300">
                  <Mail size={18} className="text-gold-400" />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1 tracking-wider text-sm uppercase">General Inquiries</h3>
                  <p className="text-white/60 font-light hover:text-gold-400 transition-colors cursor-pointer">concierge@foresthaven.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <h3 className="text-white/50 text-sm tracking-widest uppercase mb-6">Social Resonance</h3>
            <a href="#" className="inline-flex items-center gap-3 text-white/70 hover:text-gold-400 transition-colors group">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold-400 transition-colors">
                <Instagram size={18} />
              </div>
              <span className="font-light tracking-wide">@ForestHavenRetreat</span>
            </a>
          </div>
        </div>

        {/* Contact Form & Map Placeholder */}
        <div className="space-y-8 h-full flex flex-col">
          {/* Abstract Map Placeholder */}
          <div className="w-full h-64 glass-card rounded-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-forest-900 z-0"></div>
            
            <Image 
              src="https://images.unsplash.com/photo-1763202366037-7af3922af081?q=80&w=2000&auto=format"
              alt="Forest Sanctuary Aerial View"
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-1000 opacity-60 mix-blend-screen"
              unoptimized
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute bottom-6 left-6 z-20">
              <p className="font-serif text-white text-lg">Sanctuary Environs</p>
              <p className="text-gold-400/80 text-xs tracking-widest uppercase mb-1">Secret Location</p>
            </div>
          </div>

          {/* Form */}
          <div className="glass-card p-8 md:p-10 rounded-flex-grow">
            <AnimatePresence mode="wait">
              {formStatus === "success" ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full border border-gold-400 flex items-center justify-center mb-6 bg-gold-400/10">
                    <Check className="text-gold-400" size={32} />
                  </div>
                  <h3 className="font-serif text-2xl text-white mb-2">Message Received</h3>
                  <p className="text-white/60 font-light max-w-sm">
                    Thank you for your interest. A member of our concierge team will respond to your inquiry shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-white/50 text-xs tracking-widest uppercase">First Name</label>
                      <input required type="text" className="w-full bg-black/20 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold-400 transition-colors bg-transparent rounded-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-white/50 text-xs tracking-widest uppercase">Last Name</label>
                      <input required type="text" className="w-full bg-black/20 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold-400 transition-colors bg-transparent rounded-none" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-white/50 text-xs tracking-widest uppercase">Email Address</label>
                    <input required type="email" className="w-full bg-black/20 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold-400 transition-colors bg-transparent rounded-none" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-white/50 text-xs tracking-widest uppercase">Select Subject</label>
                    <div className="relative">
                      <select className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold-400 transition-colors appearance-none cursor-pointer">
                        <option value="reservation" className="bg-forest-900">Reservation Inquiry</option>
                        <option value="events" className="bg-forest-900">Private Events</option>
                        <option value="press" className="bg-forest-900">Press & Media</option>
                        <option value="other" className="bg-forest-900">General Questions</option>
                      </select>
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">▼</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 pb-4">
                    <label className="text-white/50 text-xs tracking-widest uppercase">Message</label>
                    <textarea required rows={4} className="w-full bg-black/20 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold-400 transition-colors bg-transparent resize-none rounded-none" />
                  </div>

                  <button 
                    disabled={formStatus === "submitting"}
                    className="w-full flex items-center justify-center gap-3 py-4 bg-gold-400 text-forest-950 font-medium tracking-widest uppercase hover:bg-gold-500 transition-colors rounded-sm disabled:opacity-70"
                  >
                    {formStatus === "submitting" ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
