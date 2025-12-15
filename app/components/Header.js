"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  // Animation values
  // Map scroll to percentage [-20, 100] to ensure it starts fully white (gradient below view)
  // Increased range to [0, 80] for a smoother, slower transition
  const progress = useTransform(scrollY, [0, 80], [-20, 100]);
  const maskEnd = useTransform(progress, p => p + 20);
  
  const glassMask = useMotionTemplate`linear-gradient(to top, black ${progress}%, transparent ${maskEnd}%)`;
  const whiteMask = useMotionTemplate`linear-gradient(to top, transparent ${progress}%, black ${maskEnd}%)`;
  
  const textColor = useTransform(scrollY, [0, 100], ["rgba(28, 25, 23, 1)", "rgba(28, 25, 23, 1)"]); // Always dark
  const logoFilter = useTransform(scrollY, [0, 100], ["brightness(1) invert(0)", "brightness(1) invert(0)"]); // Always original
  const buttonBg = useTransform(scrollY, [0, 100], ["rgba(177, 51, 13, 1)", "rgba(177, 51, 13, 1)"]); // Always primary
  const buttonText = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 1)", "rgba(255, 255, 255, 1)"]); // Always white

  return (
    <nav
      className="fixed z-50 left-0 right-0 top-6 mx-auto w-[95%] max-w-7xl rounded-2xl overflow-hidden"
    >
      {/* White Background (fades out from bottom) */}
      <motion.div 
        style={{ 
          maskImage: whiteMask,
          WebkitMaskImage: whiteMask
        }}
        className="absolute inset-0 bg-white"
      />

      {/* Glass Background (fades in from bottom) */}
      <motion.div 
        style={{ 
          maskImage: glassMask,
          WebkitMaskImage: glassMask
        }}
        className="absolute inset-0 glass-effect"
      />

      <div className="w-full px-8 h-20 flex items-center justify-between relative z-10">
        <Link href="/" className="relative w-48 h-16">
          <motion.div style={{ filter: logoFilter }} className="relative w-full h-full">
            <Image
              src="/uploads/Logo-S-AN.png"
              alt="Alėjos namai"
              fill
              className="object-contain object-left"
              priority
            />
          </motion.div>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-sans font-medium uppercase tracking-wider transition-colors duration-300">
          <motion.div style={{ color: textColor }} className="flex space-x-8">
            <Link href="/apartamentai" className="hover:opacity-70 transition-opacity">Apartamentai</Link>
            <Link href="#apie" className="hover:opacity-70 transition-opacity">Apie projektą</Link>
            <Link href="#vieta" className="hover:opacity-70 transition-opacity">Vieta</Link>
            <Link href="#kontaktai" className="hover:opacity-70 transition-opacity">Kontaktai</Link>
          </motion.div>
          <Link href="#susisiekti">
            <motion.span 
              style={{ backgroundColor: buttonBg, color: buttonText }}
              className="px-6 py-3 rounded-full transition-colors hover:opacity-90"
            >
              Susisiekti
            </motion.span>
          </Link>
        </div>

        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <motion.div style={{ backgroundColor: textColor }} className="w-6 h-0.5 mb-1.5 transition-colors"></motion.div>
          <motion.div style={{ backgroundColor: textColor }} className="w-6 h-0.5 mb-1.5 transition-colors"></motion.div>
          <motion.div style={{ backgroundColor: textColor }} className="w-6 h-0.5 transition-colors"></motion.div>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="w-full border-t border-stone-200/50 p-6 md:hidden bg-white absolute top-full left-0 glass-effect">
           <div className="flex flex-col space-y-4 text-center text-stone-900 font-sans uppercase tracking-wider">
            <Link href="/apartamentai" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Apartamentai</Link>
            <Link href="#apie" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Apie projektą</Link>
            <Link href="#vieta" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Vieta</Link>
            <Link href="#kontaktai" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Kontaktai</Link>
            <Link href="#susisiekti" className="px-6 py-2 bg-stone-900 text-white hover:bg-stone-800 transition-colors rounded-full inline-block" onClick={() => setIsMenuOpen(false)}>
              Susisiekti
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}