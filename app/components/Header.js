"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      className={`fixed z-50 left-0 right-0 mx-auto transition-all duration-300 glass-header top-5 w-[90%] max-w-[1200px] ${isMenuOpen ? "rounded-[32px]" : "rounded-full"}`}
    >
      <div className="w-full px-6 h-20 flex items-center justify-between">
        <Link href="/" className="pl-4 relative w-32 h-12">
          <Image
            src="/uploads/Logo-S-AN.png"
            alt="Alėjos namai"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-display font-medium uppercase tracking-wider pr-4 transition-colors duration-300 text-stone-600">
          <Link href="/apartamentai" className="hover:text-primary transition-colors">Apartamentai</Link>
          <Link href="#apie" className="hover:text-primary transition-colors">Apie projektą</Link>
          <Link href="#vieta" className="hover:text-primary transition-colors">Vieta</Link>
          <Link href="#kontaktai" className="hover:text-primary transition-colors">Kontaktai</Link>
          <Link href="#susisiekti" className="px-6 py-2 transition-colors rounded-full bg-primary text-white hover:bg-stone-900">
            Susisiekti
          </Link>
        </div>

        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <div className="w-6 h-0.5 mb-1.5 transition-colors bg-stone-800"></div>
          <div className="w-6 h-0.5 mb-1.5 transition-colors bg-stone-800"></div>
          <div className="w-6 h-0.5 transition-colors bg-stone-800"></div>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="w-full border-t border-stone-200/50 p-6 md:hidden bg-white rounded-b-[32px]">
           <div className="flex flex-col space-y-4 text-center text-stone-900 font-display uppercase tracking-wider">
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