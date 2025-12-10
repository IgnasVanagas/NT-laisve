/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { floorInventory } from "../../../data/inventory";

const statusTone = {
  laisvas: {
    fill: "fill-emerald-500",
    border: "stroke-emerald-500",
    badge: "bg-emerald-100 text-emerald-700"
  },
  rezervuotas: {
    fill: "fill-amber-200",
    border: "stroke-amber-700",
    badge: "bg-amber-100 text-amber-800"
  },
  parduotas: {
    fill: "fill-slate-200",
    border: "stroke-slate-600",
    badge: "bg-slate-200 text-slate-700"
  }
};

export default function FloorPage({ params }) {
  const router = useRouter();
  const floorNumber = Number(params.id);
  const floor = useMemo(() => floorInventory.find((f) => Number(f.number) === floorNumber), [floorNumber]);

  const [activeApartment, setActiveApartment] = useState(floor?.apartments?.[0]);
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState("idle");

  if (!floor) {
    return (
      <div className="section-shell-wide py-16">
        <div className="rounded-3xl bg-white/80 backdrop-blur-base border border-white/80 p-10 text-center">
          <p className="text-2xl font-semibold text-slate-900">Aukštas nerastas</p>
          <p className="text-slate-600 mt-2">Pasirinktas aukštas neegzistuoja. Grįžkite ir pasirinkite kitą.</p>
          <Link href="/" className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 text-white hover:bg-stone-900 transition-colors">
            Grįžti į pagrindinį
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    console.log("Konsultacijos registracija:", Object.fromEntries(form.entries()));
    setFormState("success");
    setTimeout(() => {
      setShowForm(false);
      setFormState("idle");
    }, 1800);
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen pb-20 pt-24">
      <div className="section-shell-wide pt-10 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <Link href="/" className="text-slate-900 font-medium hover:text-primary transition-colors">
              Pagrindinis
            </Link>
            <span>→</span>
            <span className="text-slate-500">Aukštas {floor.number}</span>
          </div>
          <button
            onClick={() => router.push("/aukstai")}
            className="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm text-slate-700 shadow hover:text-primary transition-colors"
          >
            ← Grįžti prie pastato
          </button>
        </div>

        <div className="rounded-3xl border border-white/80 bg-white/75 p-6 md:p-8 shadow-xl shadow-primary/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Aukšto peržiūra</p>
              <h1 className="text-3xl md:text-4xl font-display font-semibold text-slate-900">Aukštas {floor.number}</h1>
              <p className="text-slate-600">
                {floor.title} · {floor.apartments.length} butai ·{" "}
                {floor.apartments.filter((a) => a.status === "laisvas").length} laisvi
              </p>
            </div>
            <div className="flex items-center gap-3">
              {Object.entries(statusTone).map(([status, style]) => (
                <span
                  key={status}
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${style.badge}`}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-current" />
                  {status}
                </span>
              ))}
            </div>
          </div>
        </div>

        <FloorPlan
          floor={floor}
          activeApartment={activeApartment}
          setActiveApartment={setActiveApartment}
          onOpenForm={() => setShowForm(true)}
          onApartmentClick={(apt) => router.push(`/apartamentas/${apt.id}`)}
        />

        {/* Apartments Table */}
        <div className="bg-white rounded-3xl shadow-xl shadow-accent-900/5 overflow-hidden border border-white/80">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary text-white text-sm font-medium">
                  <th className="px-6 py-4">Apartamentų nr.</th>
                  <th className="px-6 py-4">Kambarių sk.</th>
                  <th className="px-6 py-4">Plotas, m²</th>
                  <th className="px-6 py-4">Balkonas</th>
                  <th className="px-6 py-4">Statusas</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {floor.apartments.map((apt) => {
                  const isSold = apt.status === "parduotas";
                  const isReserved = apt.status === "rezervuotas";
                  const isActive = activeApartment?.id === apt.id;
                  
                  return (
                    <tr 
                      key={apt.id}
                      onClick={() => !isSold && router.push(`/apartamentas/${apt.id}`)}
                      onMouseEnter={() => setActiveApartment(apt)}
                      className={`border-b border-slate-100 transition-colors ${
                        isSold 
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                          : isActive 
                            ? 'bg-accent-50 cursor-pointer' 
                            : isReserved
                              ? 'bg-amber-50/50 cursor-pointer hover:bg-amber-50'
                              : 'bg-white hover:bg-slate-50 cursor-pointer'
                      }`}
                    >
                      <td className={`px-6 py-4 font-medium ${isSold ? 'text-slate-500' : 'text-slate-900'}`}>{apt.number}</td>
                      <td className="px-6 py-4">{apt.rooms}</td>
                      <td className="px-6 py-4">{apt.area}</td>
                      <td className="px-6 py-4">{apt.balcony || '-'}</td>
                      <td className="px-6 py-4 font-medium capitalize">
                        <span className={`inline-flex items-center gap-2 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusTone[apt.status]?.badge} ${isSold ? 'opacity-75' : ''}`}>
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur"
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              className="absolute inset-x-4 top-10 md:top-16 md:mx-auto w-auto max-w-2xl rounded-3xl bg-white/90 p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-slate-900">Registracija konsultacijai</h3>
                <button onClick={() => setShowForm(false)} className="text-slate-600 hover:text-slate-900">
                  ✕
                </button>
              </div>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="text-sm text-slate-700 space-y-2">
                    Vardas, pavardė
                    <input
                      required
                      name="vardas"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-accent-400"
                      placeholder="Jūsų vardas"
                      defaultValue=""
                    />
                  </label>
                  <label className="text-sm text-slate-700 space-y-2">
                    Telefonas
                    <input
                      required
                      name="telefonas"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-accent-400"
                      placeholder="+370..."
                      defaultValue=""
                    />
                  </label>
                </div>
                <label className="text-sm text-slate-700 space-y-2 block">
                  El. paštas
                  <input
                    required
                    name="el_pastas"
                    type="email"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-accent-400"
                    placeholder="el. paštas"
                    defaultValue=""
                  />
                </label>
                <label className="text-sm text-slate-700 space-y-2 block">
                  Žinutė
                  <textarea
                    name="zinute"
                    rows={3}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-accent-400"
                    placeholder="Pageidaujamas laikas, klausimai..."
                    defaultValue=""
                  />
                </label>
                <label className="flex items-start gap-3 text-sm text-slate-600">
                  <input type="checkbox" required className="mt-1 accent-accent-500" />
                  Sutinku gauti informaciją ir privatumo politiką.
                </label>
                <div className="flex items-center justify-between">
                  <button
                    type="submit"
                    className="rounded-full bg-slate-900 px-5 py-3 text-white shadow-lg shadow-slate-900/20"
                  >
                    Siųsti užklausą
                  </button>
                  <AnimatePresence>
                    {formState === "success" && (
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        className="text-sm text-accent-700"
                      >
                        Užklausa priimta!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FloorPlan({ floor, activeApartment, setActiveApartment, onOpenForm, onApartmentClick }) {
  const currentApartment = activeApartment ?? floor.apartments[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-8">
      {/* Info Panel */}
      <div className="bg-white rounded-[28px] border border-slate-200 p-6 md:p-8 shadow-xl shadow-slate-200/50 h-fit">
        <div>
          <p className="pill mb-3">Planas</p>
          <p className="text-2xl font-semibold text-slate-900">Top-down schema</p>
          <p className="text-sm text-slate-500 mt-1">Aukštas {floor.number}</p>
        </div>

        {currentApartment && (
          <div className="space-y-5 mt-6">
            <div>
              <p className="text-sm text-slate-500">Butas</p>
              <p className="text-3xl font-semibold text-slate-900">{currentApartment.number}</p>
              <p className="text-slate-600">{currentApartment.orientation}</p>
            </div>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                statusTone[currentApartment.status].badge
              }`}
            >
              {currentApartment.status}
            </span>

            <div className="grid grid-cols-2 gap-3 text-sm text-slate-700">
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-3">
                <p className="text-slate-500">Plotas</p>
                <p className="text-lg font-semibold text-slate-900">{currentApartment.area} m²</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-3">
                <p className="text-slate-500">Kambariai</p>
                <p className="text-lg font-semibold text-slate-900">{currentApartment.rooms}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-3">
                <p className="text-slate-500">Kryptis</p>
                <p className="text-lg font-semibold text-slate-900">{currentApartment.orientation}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-3">
                <p className="text-slate-500">Statusas</p>
                <p className="text-lg font-semibold text-slate-900 capitalize">{currentApartment.status}</p>
              </div>
            </div>

            <button
              onClick={() => onOpenForm?.()}
              className="w-full rounded-full bg-primary px-5 py-3 text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5"
            >
              Registruotis konsultacijai
            </button>
          </div>
        )}
      </div>

      {/* Floor Plan Image */}
      <div className="relative min-h-[60vh] bg-white rounded-[28px] border border-slate-200 overflow-hidden shadow-xl shadow-slate-200/50">
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="relative max-w-full max-h-full">
            <img 
              src={`/uploads/${floor.number}a.png`} 
              alt={`Floor ${floor.number} Plan`} 
              className="max-w-full max-h-full w-auto h-auto"
            />
            <svg 
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100" 
              preserveAspectRatio="none"
            >
              {floor.apartments.map((apt) => {
                const isActive = activeApartment?.id === apt.id;
                const isSold = apt.status === "parduotas";
                
                return (
                  <polygon
                    key={apt.id}
                    points={apt.coords}
                    onClick={() => onApartmentClick?.(apt)}
                    onMouseEnter={() => setActiveApartment(apt)}
                    className={`
                      cursor-pointer transition-all duration-300
                      ${isSold 
                        ? 'pointer-events-none fill-slate-900/50' 
                        : isActive 
                          ? 'fill-accent-500/30 stroke-accent-600 stroke-[0.5]' 
                          : 'fill-transparent hover:fill-accent-500/10 stroke-transparent hover:stroke-accent-400/50 stroke-[0.5]'
                      }
                    `}
                  />
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
