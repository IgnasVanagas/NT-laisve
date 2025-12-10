"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import Map from "./components/Map";
import GalleryCarousel from "./components/GalleryCarousel";

// Placeholder components for icons
const IconCheck = () => (
  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
);

export default function HomePage() {
  return (
    <main className="bg-cream text-stone-800 font-sans selection:bg-primary selection:text-white">
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-stone-200">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-90" />
           <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <p className="text-sm md:text-base uppercase tracking-[0.2em] mb-4 opacity-90">Poilsis miesto širdyje</p>
          <h1 className="text-5xl md:text-7xl font-display font-medium mb-8 leading-tight">
            Turėk nuosavą <br/> ramybės oazę
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apartamentai" className="px-8 py-4 bg-white text-stone-900 uppercase tracking-widest text-sm hover:bg-primary hover:text-white transition-colors min-w-[200px] rounded-full">
              Rinktis
            </Link>
            <Link href="#susisiekti" className="px-8 py-4 border border-white text-white uppercase tracking-widest text-sm hover:bg-primary hover:border-primary transition-colors min-w-[200px] rounded-full">
              Susisiekti
            </Link>
          </div>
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
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-display text-stone-900 mb-4">Galerija</h3>
            <p className="text-stone-500 uppercase tracking-widest text-sm">Vizualizacijos</p>
          </div>

          <GalleryCarousel />
        </div>
      </section>

      {/* Location Section */}
      <section id="vieta" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative h-[500px] bg-stone-100 rounded-3xl overflow-hidden shadow-lg">
               <Map />
            </div>
            <div className="order-1 md:order-2">
              <p className="text-primary uppercase tracking-widest text-sm mb-4">Vieta mieste</p>
              <h3 className="text-4xl font-display text-stone-900 mb-6">Lokacija, kurios nereikia pristatyti</h3>
              <p className="text-stone-600 leading-relaxed mb-8">
                Čia laikas teka lėčiau, o ramybė tampa kasdieniu palydovu. 
                Nebelieka jausmo, jog ką nors praleidai, nes viskas pasiekiama ranka. 
                Kultūra, restoranai, parkai – viskas aplink tave.
                Namai ten, kur širdis, kur nėra nerimo ir chaoso.
              </p>
              <Link href="#apartamentai" className="inline-block border-b border-stone-900 pb-1 text-stone-900 uppercase tracking-widest text-sm hover:text-primary hover:border-primary transition-colors">
                Rinktis apartamentus
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="susisiekti" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-4xl font-display text-stone-900 mb-8">Susisiekite</h3>
              <p className="text-stone-600 mb-12">
                Tai pirmas žingsnis link tavo svajonės. Užpildykite formą ir mes su jumis susisieksime.
              </p>
              
              <div className="flex items-center space-x-8 mb-8">
                <div className="w-48 h-48 bg-stone-300 rounded-full overflow-hidden shrink-0">
                   <img 
                    src="/uploads/image.png" 
                    alt="Oskaras Šulskis" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-2xl text-stone-900">Oskaras Šulskis</p>
                  <p className="text-sm text-stone-500 uppercase tracking-wider">Pardavimų vadovas</p>
                  <a href="tel:+37060000000" className="block mt-2 text-stone-900 hover:text-primary transition-colors">+370 600 00000</a>
                  <a href="mailto:info@alejosnamai.lt" className="block text-stone-900 hover:text-primary transition-colors">info@alejosnamai.lt</a>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 shadow-xl shadow-stone-200/50 rounded-3xl">
              <form className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Jūsų vardas*</label>
                  <input type="text" className="w-full bg-cream border-0 px-4 py-3 rounded-xl focus:ring-2 focus:ring-stone-900 transition-colors" placeholder="Vardenis Pavardenis" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">El. paštas*</label>
                  <input type="email" className="w-full bg-cream border-0 px-4 py-3 rounded-xl focus:ring-2 focus:ring-stone-900 transition-colors" placeholder="vardas@pastas.lt" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Telefono nr.*</label>
                  <input type="tel" className="w-full bg-cream border-0 px-4 py-3 rounded-xl focus:ring-2 focus:ring-stone-900 transition-colors" placeholder="+370 600 00000" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Jūsų žinutė</label>
                  <textarea rows="4" className="w-full bg-cream border-0 px-4 py-3 rounded-xl focus:ring-2 focus:ring-stone-900 transition-colors" placeholder="Sveiki, domina..."></textarea>
                </div>
                <button type="submit" className="w-full bg-primary text-white py-4 uppercase tracking-widest text-sm hover:bg-stone-900 transition-colors rounded-full">
                  Išsiųsti užklausą
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="mb-6 relative w-40 h-12">
                <img 
                  src="/uploads/Logo-B-AN.png" 
                  alt="Alėjos namai" 
                  className="object-contain object-left w-full h-full"
                />
              </div>
              <p className="text-stone-400 max-w-sm">
                Išskirtiniai apartamentai miesto širdyje tiems, kurie vertina kokybę ir ramybę.
              </p>
            </div>
            <div>
              <h5 className="text-sm font-sans uppercase tracking-widest text-stone-500 mb-6">Navigacija</h5>
              <ul className="space-y-4 text-stone-300">
                <li><Link href="#apartamentai" className="hover:text-primary transition-colors">Apartamentai</Link></li>
                <li><Link href="#apie" className="hover:text-primary transition-colors">Apie projektą</Link></li>
                <li><Link href="#vieta" className="hover:text-primary transition-colors">Vieta</Link></li>
                <li><Link href="#kontaktai" className="hover:text-primary transition-colors">Kontaktai</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-sans uppercase tracking-widest text-stone-500 mb-6">Kontaktai</h5>
              <ul className="space-y-4 text-stone-300">
                <li>Laisvės al. 72b, Kaunas</li>
                <li>+370 600 00000</li>
                <li>info@alejosnamai.lt</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-stone-500">
            <p>&copy; 2025 Alėjos namai. Visos teisės saugomos.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
