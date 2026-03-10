"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { Fireflies } from "@/components/ui/Fireflies";
import Link from "next/link";
import Image from "next/image";

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax effects
  const scrollY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  
  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 1.5, delay: 3, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1, delay: 3.5, ease: "easeOut" }
    }
  };

  const buttonVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.8, delay: 4, ease: "backOut" }
    }
  };

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-forest-950 -mt-24"
      style={{ perspective: "1500px" }}
    >
      <motion.div 
        className="absolute inset-0 z-0 origin-center"
        style={{ y: scrollY }}
      >
        <motion.div
          className="absolute inset-0 z-10 origin-center"
          initial={{ scale: 1.1, filter: "brightness(1.1) contrast(1.1)" }}
          animate={{ 
            scale: 1,
            filter: "brightness(0.6) contrast(1.1)"
          }}
          transition={{ duration: 4, ease: "easeOut" }}
        >
          <Image 
            src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2800&auto=format"
            alt="Full Forest House Exterior"
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </motion.div>
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent z-30" />
      </motion.div>

      <div className="absolute inset-0 z-40">
        <Fireflies />
      </div>

      {/* Hero Content */}
      <motion.div 
        className="relative z-50 text-center px-6 max-w-5xl mx-auto"
        style={{ opacity }}
      >
        <motion.p 
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="text-gold-400 uppercase tracking-[0.3em] font-medium text-sm md:text-base mb-6 drop-shadow-lg"
        >
          A Sanctuary Beyond Time
        </motion.p>
        
        <motion.h1 
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="font-serif text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-white mb-8 leading-tight tracking-wider drop-shadow-2xl"
        >
          FOREST HAVEN
        </motion.h1>
        
        <motion.div 
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-12"
        >
          <p className="text-white text-lg md:text-xl font-light max-w-2xl leading-relaxed drop-shadow-md">
            Discover an ultra-luxury retreat hidden within ancient canopy. 
            Where untamed nature meets unparalleled architectural brilliance.
          </p>
        </motion.div>
        
        <motion.div
          variants={buttonVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Link 
            href="/booking"
            className="group relative px-8 py-4 bg-gold-500 text-forest-950 font-medium tracking-widest uppercase overflow-hidden w-full sm:w-auto text-center interactive rounded-sm shadow-xl"
          >
            <span className="relative z-10 transition-colors group-hover:text-white">Reserve Your Stay</span>
            <div className="absolute inset-0 bg-forest-900 transform scale-y-0 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100" />
          </Link>
          
          <Link 
            href="/experience"
            className="group px-8 py-4 border border-white/50 text-white font-medium tracking-widest uppercase hover:border-gold-400 hover:text-gold-400 transition-all duration-300 w-full sm:w-auto text-center interactive rounded-sm bg-black/40 backdrop-blur-md shadow-xl"
          >
            Discover the Experience
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 text-white/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-[0.2em] font-light drop-shadow-md">Scroll to Explore</span>
        <motion.div 
          className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"
          animate={{ height: ["0px", "48px"], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
};
