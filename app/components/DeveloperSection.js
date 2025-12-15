"use client";
import { motion } from "framer-motion";

export default function DeveloperSection() {
  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-stone-500 uppercase tracking-widest text-sm mb-4">Projektą plėtoja</p>
          <h2 className="text-4xl font-display text-stone-900">55 Projektai</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Card 1 */}
           <div className="p-8 rounded-3xl border border-stone-200 bg-white hover:shadow-lg transition-shadow">
             <h3 className="text-5xl font-display text-primary mb-4">10,000m²</h3>
             <p className="text-sm uppercase tracking-wider text-stone-500 mb-6">Plotas</p>
             <p className="text-stone-600">
               Per pastaruosius metus išvystėme daugiau kaip 10 000 m² gyvenamųjų ir komercinių erdvių – nuo loftų iki individualių namų projektų.
             </p>
           </div>
           {/* Card 2 */}
           <div className="p-8 rounded-3xl border border-stone-200 bg-white hover:shadow-lg transition-shadow">
             <h3 className="text-5xl font-display text-primary mb-4">+200</h3>
             <p className="text-sm uppercase tracking-wider text-stone-500 mb-6">Laimingų klientų</p>
             <p className="text-stone-600">
               Daugiau nei 200 klientų patikėjo mums savo nekilnojamojo turto vizijas – nuo pirmos idėjos iki rakto atidavimo ir sėkmingo projekto užbaigimo.
             </p>
           </div>
        </div>
      </div>
    </section>
  );
}
