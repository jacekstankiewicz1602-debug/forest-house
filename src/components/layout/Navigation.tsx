"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", path: "/" },
    { name: "Experience", path: "/experience" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "py-4 glass-nav" : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="group flex items-center gap-2 z-50">
          <div className="w-8 h-8 rounded-full border border-gold-400 flex items-center justify-center overflow-hidden">
            <div className="w-2 h-2 bg-gold-400 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
          </div>
          <span className="font-serif text-2xl tracking-widest text-white group-hover:text-gold-200 transition-colors">
            FOREST HAVEN
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link 
              key={link.path} 
              href={link.path}
              className={`text-sm tracking-widest uppercase transition-colors hover:text-gold-400 relative overflow-hidden group ${
                pathname === link.path ? "text-gold-400" : "text-white/70"
              }`}
            >
              {link.name}
              <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-gold-400 transform origin-left transition-transform duration-300 ${
                pathname === link.path ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              }`}></span>
            </Link>
          ))}
          <Link 
            href="/booking"
            className="ml-4 px-6 py-2 border border-gold-400/50 hover:bg-gold-500 hover:text-forest-950 transition-all duration-300 text-sm tracking-widest uppercase rounded-full"
          >
            Reserve
          </Link>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden z-50 text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: "-100%" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "-100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 bg-forest-950/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center gap-8"
            >
              {links.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                >
                  <Link 
                    href={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`font-serif text-3xl tracking-widest transition-colors ${
                      pathname === link.path ? "text-gold-400" : "text-white hover:text-gold-200"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-8"
              >
                <Link 
                  href="/booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-8 py-4 bg-gold-500 text-forest-950 font-medium tracking-widest uppercase rounded-full hover:bg-gold-400 transition-colors"
                >
                  Reserve Your Stay
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
