"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const darkNavigation = isScrolled || pathname !== "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Check initial scroll
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed z-50 left-0 right-0 mx-auto transition-all duration-500 ease-in-out ${
        isScrolled 
          ? "top-6 w-[95%] max-w-7xl rounded-full shadow-sm" 
          : "top-0 w-full rounded-none shadow-none"
      }`}
    >
      {/* White Background */}
      <div className={`absolute inset-0 rounded-[inherit] bg-white transition-opacity duration-500 ${
        darkNavigation ? "opacity-100" : "opacity-0"
      }`} />

      {/* Gradient background for readability when transparent */}
      <div className={`absolute inset-0 bg-gradient-to-b from-black/50 to-transparent transition-opacity duration-500 pointer-events-none ${
        darkNavigation ? "opacity-0" : "opacity-100"
      }`} />

      <div className={`w-full px-8 flex items-center justify-between relative z-10 transition-all duration-500 ${
        isScrolled ? "h-20" : "h-24"
      }`}>
        <Link href="/" className="relative w-48 h-16">
          <div className="relative w-full h-full">
             {/* Show White Logo when not scrolled */}
             <Image
              src="/uploads/Logo-B-AN.png"
              alt="Alėjos namai"
              fill
              className={`object-contain object-left transition-opacity duration-500 ${
                darkNavigation ? "opacity-0" : "opacity-100"
              }`}
              priority
            />
            {/* Show Dark Logo when scrolled */}
            <Image
              src="/uploads/Logo-S-AN.png"
              alt="Alėjos namai"
              fill
              className={`object-contain object-left transition-opacity duration-500 ${
                darkNavigation ? "opacity-100" : "opacity-0"
              }`}
              priority
            />
          </div>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-sans font-medium uppercase tracking-wider transition-colors duration-300">
          <div className={`flex space-x-8 transition-colors duration-500 ${
            darkNavigation ? "text-stone-900" : "text-white"
          }`}>
            <Link href="/apartamentai" className="hover:opacity-70 transition-opacity">Apartamentai</Link>
            <Link href="/#apie" className="hover:opacity-70 transition-opacity">Apie projektą</Link>
            <Link href="/#vieta" className="hover:opacity-70 transition-opacity">Vieta</Link>
            <Link href="/#kontaktai" className="hover:opacity-70 transition-opacity">Kontaktai</Link>
            <Link href="/#kontaktai" className="hover:opacity-70 transition-opacity">Susisiekti</Link>
          </div>
          <Link href="/apartamentai">
            <span 
              className={`px-6 py-3 rounded-full transition-all duration-500 hover:opacity-90 ${
                darkNavigation
                  ? "bg-primary text-white" 
                  : "bg-white text-stone-900 hover:bg-primary hover:text-white"
              }`}
            >
              Rinktis
            </span>
          </Link>
        </div>

        <button className="md:hidden p-2" aria-label={isMenuOpen ? "Uždaryti meniu" : "Atidaryti meniu"} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <div className={`w-6 h-0.5 mb-1.5 transition-colors duration-500 ${darkNavigation ? "bg-stone-900" : "bg-white"}`}></div>
          <div className={`w-6 h-0.5 mb-1.5 transition-colors duration-500 ${darkNavigation ? "bg-stone-900" : "bg-white"}`}></div>
          <div className={`w-6 h-0.5 transition-colors duration-500 ${darkNavigation ? "bg-stone-900" : "bg-white"}`}></div>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="w-full border-t border-stone-200/50 p-6 md:hidden bg-white absolute top-full left-0 glass-effect">
           <div className="flex flex-col space-y-4 text-center text-stone-900 font-sans uppercase tracking-wider">
            <Link href="/apartamentai" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Apartamentai</Link>
            <Link href="/#apie" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Apie projektą</Link>
            <Link href="/#vieta" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Vieta</Link>
            <Link href="/#kontaktai" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Kontaktai</Link>
            <Link href="/#kontaktai" className="px-6 py-2 bg-stone-900 text-white hover:bg-stone-800 transition-colors rounded-full inline-block" onClick={() => setIsMenuOpen(false)}>
              Susisiekti
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
