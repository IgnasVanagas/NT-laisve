"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  return (
    <motion.nav
      className={`fixed z-50 left-0 right-0 mx-auto ${
        isScrolled ? "glass-header" : "bg-white/90 backdrop-blur-md border-b border-sand-200"
      }`}
      initial={{ 
        width: "100%", 
        top: 0,
        borderRadius: 0,
      }}
      animate={{ 
        width: isScrolled ? "90%" : "100%",
        maxWidth: isScrolled ? "1200px" : "100%",
        top: isScrolled ? 20 : 0,
        borderRadius: isScrolled ? "9999px" : "0px",
      }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="w-full px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-display font-bold tracking-tight text-stone-900 pl-4">
          NT LAISVĖ
        </Link>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-wider text-stone-600 pr-4">
          <Link href="/apartamentai" className="hover:text-sand-600 transition-colors">Apartamentai</Link>
          <Link href="#apie" className="hover:text-sand-600 transition-colors">Apie projektą</Link>
          <Link href="#vieta" className="hover:text-sand-600 transition-colors">Vieta</Link>
          <Link href="#kontaktai" className="hover:text-sand-600 transition-colors">Kontaktai</Link>
          <Link href="#susisiekti" className="px-6 py-2 bg-stone-900 text-white hover:bg-stone-800 transition-colors rounded-full">
            Susisiekti
          </Link>
        </div>

        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <div className="w-6 h-0.5 bg-stone-800 mb-1.5"></div>
          <div className="w-6 h-0.5 bg-stone-800 mb-1.5"></div>
          <div className="w-6 h-0.5 bg-stone-800"></div>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-sand-200 p-6 md:hidden shadow-xl rounded-b-3xl mt-2 mx-4">
           <div className="flex flex-col space-y-4 text-center">
            <Link href="/apartamentai" className="hover:text-sand-600 transition-colors" onClick={() => setIsMenuOpen(false)}>Apartamentai</Link>
            <Link href="#apie" className="hover:text-sand-600 transition-colors" onClick={() => setIsMenuOpen(false)}>Apie projektą</Link>
            <Link href="#vieta" className="hover:text-sand-600 transition-colors" onClick={() => setIsMenuOpen(false)}>Vieta</Link>
            <Link href="#kontaktai" className="hover:text-sand-600 transition-colors" onClick={() => setIsMenuOpen(false)}>Kontaktai</Link>
            <Link href="#susisiekti" className="px-6 py-2 bg-stone-900 text-white hover:bg-stone-800 transition-colors rounded-full inline-block" onClick={() => setIsMenuOpen(false)}>
              Susisiekti
            </Link>
          </div>
        </div>
      )}
    </motion.nav>
  );
}
