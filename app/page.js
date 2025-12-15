"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import Map from "./components/Map";
import GalleryCarousel from "./components/GalleryCarousel";
import DeveloperSection from "./components/DeveloperSection";
import ConstructionTimeline from "./components/ConstructionTimeline";
import FAQ from "./components/FAQ";

// Placeholder components for icons
const IconCheck = () => (
  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
);

export default function HomePage() {
  return (
    <main className="bg-cream text-stone-800 font-sans selection:bg-primary selection:text-white">
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-stone-200">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-90" />
           <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative z-10 text-white px-6 max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-medium mb-12 leading-tight">
              Ramybė <br/> miesto ritmu
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Intro / Philosophy Section */}
            <section id="apie" className="py-24 px-6 bg-cream">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display text-stone-900 mb-8">
            Tai, ką sukuria žmogus, <br/> įkvepia aplinka.
          </h2>
          <p className="text-stone-600 leading-relaxed text-lg mb-12">
            Šio unikalaus projekto inspiracija – ramybės ir miesto ritmo harmonija. 
            Architektūrą kuriame taip, kad ji įsilietų į Laisvės alėjos peizažą, 
            išlaikant privatumą ir jaukumą. Šiandien Tavo svajonė įgavo kitą svorį – 
            tapo galimybe turėti nuosavą dalelę istorijos.
          </p>
          <div className="w-px h-24 bg-primary/20 mx-auto"></div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-primary uppercase tracking-widest text-sm mb-4">Privalumai</p>
              <h3 className="text-4xl font-display text-stone-900 mb-8">Namai, kurie kviečia pasilikti</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-cream rounded-full"><IconCheck /></div>
                  <div>
                    <h4 className="font-display text-lg mb-2">Pilna apdaila</h4>
                    <p className="text-sm text-stone-500">Aukščiausios kokybės medžiagos ir sprendimai.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-cream rounded-full"><IconCheck /></div>
                  <div>
                    <h4 className="font-display text-lg mb-2">Balkonai ir terasos</h4>
                    <p className="text-sm text-stone-500">Erdvės rytinei kavai ar vakariniam poilsiui.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-cream rounded-full"><IconCheck /></div>
                  <div>
                    <h4 className="font-display text-lg mb-2">Rekuperacija</h4>
                    <p className="text-sm text-stone-500">Gaivus oras ir komfortiškas mikroklimatas.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-cream rounded-full"><IconCheck /></div>
                  <div>
                    <h4 className="font-display text-lg mb-2">Privatus kiemas</h4>
                    <p className="text-sm text-stone-500">Uždara teritorija tik gyventojams.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-[600px] bg-stone-100 overflow-hidden rounded-3xl">
               <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop" 
                alt="Interior" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery / Visualizations */}
      <section className="bg-cream">
        <GalleryCarousel />
      </section>

      {/* Location Section */}
      <section id="vieta" className="relative h-[700px] w-full overflow-hidden">
         <div className="absolute inset-0">
            <Map />
         </div>
         {/* Gradient overlay to make text readable */}
         <div className="absolute inset-0 bg-gradient-to-r from-[#2C241F] via-transparent to-transparent pointer-events-none" />
         
         <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center">
            <div className="max-w-xl text-white">
              <p className="text-primary uppercase tracking-widest text-sm mb-4">Vieta mieste</p>
              <h3 className="text-5xl md:text-6xl font-display mb-6">Tik 2 gatvės <br/> iki centro</h3>
              <p className="text-stone-300 leading-relaxed mb-8 text-lg">
                Puikiai išvystyta infrastruktūra užtikrina kasdienį komfortą.
                Viskas pasiekiama ranka.
              </p>
            </div>
         </div>
      </section>

      <DeveloperSection />
      <ConstructionTimeline />
      <FAQ />

      {/* Footer with Contact Form */}
      <footer id="kontaktai" className="bg-[#2C241F] text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-display text-center mb-20">
            Kviečiame susisiekti ir atrasti <br/> Kauną iš geriausios pusės!
          </h2>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
            
            {/* Left: Person (4 cols) */}
            <div className="lg:col-span-4">
              <div className="w-48 h-48 bg-stone-800 rounded-full overflow-hidden mb-8">
                 <img 
                  src="/uploads/image.png" 
                  alt="Oskaras Šulskis" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-display mb-2">Oskaras Šulskis</h3>
              <p className="text-stone-400 text-sm uppercase tracking-wider mb-6">Pardavimų vadovas</p>
              <a href="tel:+37060000000" className="block text-lg hover:text-primary transition-colors mb-2">+370 600 00000</a>
              <a href="mailto:info@alejosnamai.lt" className="block text-lg hover:text-primary transition-colors">info@alejosnamai.lt</a>
              
              <div className="flex gap-4 mt-8">
                <a href="#" className="text-stone-500 hover:text-white transition-colors">Facebook</a>
                <a href="#" className="text-stone-500 hover:text-white transition-colors">Instagram</a>
              </div>
            </div>

            {/* Right: Form (8 cols) */}
            <div className="lg:col-span-8">
              <form className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div>
                     <label className="block text-xs uppercase tracking-widest text-stone-500 mb-3">Vardas*</label>
                     <input type="text" className="w-full bg-stone-800/30 border border-stone-700/50 text-white px-6 py-4 rounded-full focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all" />
                   </div>
                   <div>
                     <label className="block text-xs uppercase tracking-widest text-stone-500 mb-3">El. paštas*</label>
                     <input type="email" className="w-full bg-stone-800/30 border border-stone-700/50 text-white px-6 py-4 rounded-full focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all" />
                   </div>
                   <div>
                     <label className="block text-xs uppercase tracking-widest text-stone-500 mb-3">Telefonas*</label>
                     <input type="tel" className="w-full bg-stone-800/30 border border-stone-700/50 text-white px-6 py-4 rounded-full focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all" />
                   </div>
                 </div>
                 
                 <div>
                   <label className="block text-xs uppercase tracking-widest text-stone-500 mb-3">Žinutė</label>
                   <textarea rows="4" className="w-full bg-stone-800/30 border border-stone-700/50 text-white px-6 py-4 rounded-3xl focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all resize-none"></textarea>
                 </div>

                 {/* Checkboxes */}
                 <div className="space-y-6 pt-4">
                    <label className="flex items-start gap-4 cursor-pointer group max-w-2xl">
                       <div className="w-5 h-5 border border-stone-600 rounded flex items-center justify-center mt-0.5 group-hover:border-primary transition-colors shrink-0"></div>
                       <span className="text-xs text-stone-500 group-hover:text-stone-400 transition-colors leading-relaxed">
                         Sutinku, kad UAB „Alėjos namai“ tvarkytų aukščiau prašomus mano asmens duomenis atsakymo į užklausas parengimo tikslais.
                       </span>
                    </label>
                 </div>

                 <div className="pt-8">
                   <button type="submit" className="flex items-center gap-6 text-white group">
                     <span className="uppercase tracking-widest text-sm font-medium">Siųsti</span>
                     <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all duration-300 transform group-hover:scale-110">
                       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                     </div>
                   </button>
                 </div>
              </form>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-stone-800 pt-12 flex flex-col md:flex-row justify-between items-end gap-8 opacity-60 hover:opacity-100 transition-opacity">
             <div className="w-48">
                <img src="/uploads/Logo-B-AN.png" alt="Alėjos namai" className="w-full" />
             </div>
             
             <div className="flex gap-8 text-xs text-stone-500 uppercase tracking-wider">
               <Link href="#" className="hover:text-white transition-colors">Privatumo politika</Link>
               <span>&copy; 2025 Alėjos namai</span>
             </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
