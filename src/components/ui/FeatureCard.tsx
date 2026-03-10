"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay?: number;
}

export const FeatureCard = ({ title, description, icon, delay = 0 }: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-500 rounded-sm relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="text-gold-400 mb-6 transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="font-serif text-2xl mb-4 text-white tracking-wide">{title}</h3>
      <p className="text-white/70 font-light leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export const ParallaxSection = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        {/* Parallax Background */}
        <div className="w-full h-[120%] bg-forest-900 border-y border-white/5 opacity-50 relative pointer-events-none -top-[10%]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 opacity-10">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" className="text-gold-900" />
          </svg>
        </div>
      </motion.div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
