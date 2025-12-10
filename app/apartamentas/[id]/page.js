"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { floorInventory } from "../../../data/inventory";

export default function ApartmentPage({ params }) {
  const router = useRouter();
  const apartmentId = params.id;

  const apartment = useMemo(() => {
    for (const floor of floorInventory) {
      const found = floor.apartments.find((a) => a.id === apartmentId);
      if (found) return { ...found, floorNumber: floor.number };
    }
    return null;
  }, [apartmentId]);

  if (!apartment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">Apartamentas nerastas</h1>
          <Link href="/" className="mt-4 inline-block text-primary hover:underline">
            Grįžti į pagrindinį
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-20 pt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Images */}
          <div className="space-y-6">
            <div className="aspect-[4/3] bg-slate-200 rounded-3xl overflow-hidden">
              <img
                src={apartment.visual}
                alt={`Apartamentas ${apartment.number}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] bg-white border border-slate-200 rounded-3xl overflow-hidden p-8 flex items-center justify-center">
              <img
                src={apartment.plan}
                alt="Planas"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="inline-flex items-center rounded-full bg-stone-900 px-3 py-1 text-xs font-medium text-white">
                  {apartment.floorNumber} aukštas
                </span>
                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium capitalize
                  ${apartment.status === 'laisvas' ? 'bg-emerald-100 text-emerald-700' : 
                    apartment.status === 'rezervuotas' ? 'bg-amber-100 text-amber-800' : 
                    'bg-slate-200 text-slate-700'}`}>
                  {apartment.status}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-2">
                Apartamentas {apartment.number}
              </h1>
              <p className="text-xl text-slate-600">{apartment.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-2xl border border-slate-200">
                <p className="text-sm text-slate-500">Plotas</p>
                <p className="text-2xl font-semibold text-slate-900">{apartment.area} m²</p>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-200">
                <p className="text-sm text-slate-500">Kambariai</p>
                <p className="text-2xl font-semibold text-slate-900">{apartment.rooms}</p>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-200">
                <p className="text-sm text-slate-500">Orientacija</p>
                <p className="text-2xl font-semibold text-slate-900">{apartment.orientation}</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-display font-semibold text-slate-900 mb-4">Privalumai</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {apartment.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2 text-slate-700">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-slate-200">
              <button className="w-full rounded-full bg-primary px-8 py-4 text-lg font-medium text-white hover:bg-stone-900 transition-colors shadow-lg shadow-primary/20">
                Susisiekti dėl apžiūros
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
