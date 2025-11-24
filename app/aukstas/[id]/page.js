/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { floors } from "../../../data/building";

const statusTone = {
  laisvas: {
    fill: "fill-accent-300",
    border: "stroke-accent-700",
    badge: "bg-accent-100 text-accent-800"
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
  const floor = useMemo(() => floors.find((f) => Number(f.number) === floorNumber), [floorNumber]);

  const [activeApartment, setActiveApartment] = useState(floor?.apartments?.[0]);
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState("idle");

  if (!floor) {
    return (
      <div className="section-shell-wide py-16">
        <div className="rounded-3xl bg-white/80 backdrop-blur-base border border-white/80 p-10 text-center">
          <p className="text-2xl font-semibold text-slate-900">Aukštas nerastas</p>
          <p className="text-slate-600 mt-2">Pasirinktas aukštas neegzistuoja. Grįžkite ir pasirinkite kitą.</p>
          <Link href="/" className="mt-6 inline-flex rounded-full bg-accent-500 px-5 py-3 text-white">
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
    <div className="min-h-screen pb-20">
      <div className="section-shell-wide pt-10 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <Link href="/" className="text-slate-900 font-medium hover:text-accent-600">
              Pagrindinis
            </Link>
            <span>→</span>
            <span className="text-slate-500">Aukštas {floor.number}</span>
          </div>
          <button
            onClick={() => router.push("/aukstai")}
            className="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm text-slate-700 shadow"
          >
            ← Grįžti prie pastato
          </button>
        </div>

        <div className="rounded-3xl border border-white/80 bg-white/75 p-6 md:p-8 shadow-xl shadow-accent-900/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Aukšto peržiūra</p>
              <h1 className="text-3xl md:text-4xl font-semibold text-slate-900">Aukštas {floor.number}</h1>
              <p className="text-slate-600">
                {floor.label} · {floor.apartments.length} butai ·{" "}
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
        />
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

function FloorPlan({ floor, activeApartment, setActiveApartment, onOpenForm }) {
  const currentApartment = activeApartment ?? floor.apartments[0];

  const handleSelect = (apartment, shouldOpenForm = false) => {
    setActiveApartment(apartment);
    if (shouldOpenForm && typeof onOpenForm === "function") {
      onOpenForm();
    }
  };

  return (
    <div className="relative rounded-[36px] border border-white/80 bg-white/70 p-4 md:p-8 shadow-2xl shadow-accent-900/10">
      <div className="relative min-h-[70vh] w-full overflow-hidden rounded-[28px] border border-slate-900/20 bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-950" />

        <div className="relative z-10 flex flex-col gap-8 lg:flex-row h-full">
          <div className="w-full lg:w-[420px] bg-white/95 backdrop-blur-xl text-slate-900 p-6 md:p-8 lg:p-10 flex flex-col rounded-[28px] lg:rounded-r-none gap-6">
            <div>
              <p className="pill mb-3">Planas</p>
              <p className="text-2xl font-semibold text-slate-900">Top-down schema</p>
              <p className="text-sm text-slate-500 mt-1">Aukštas {floor.number}</p>
            </div>

            {currentApartment && (
              <div className="space-y-5">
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

                <div className="rounded-2xl bg-slate-900 text-white p-4 shadow-lg">
                  <p className="text-sm text-white/70">Kaina</p>
                  <p className="text-3xl font-semibold">{currentApartment.price}</p>
                  <p className="text-sm text-white/70 mt-1">Finansavimo konsultacija ir kainos derinimas</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 flex items-center gap-4">
                  <div className="h-16 w-16 rounded-xl border border-slate-200 bg-slate-100/80 flex items-center justify-center text-[10px] font-semibold text-slate-500">
                    PLANAS
                  </div>
                  <div>
                    <p className="text-slate-900 font-semibold">Planas (peržiūra)</p>
                    <p className="text-sm text-slate-600">Pilnas brėžinys siunčiamas po registracijos</p>
                  </div>
                </div>

                <button
                  onClick={() => onOpenForm?.()}
                  className="w-full rounded-full bg-accent-500 px-5 py-3 text-white shadow-lg shadow-accent-500/30 transition hover:-translate-y-0.5"
                >
                  Registruotis konsultacijai
                </button>
              </div>
            )}
          </div>

          <div className="relative flex-1 min-h-[60vh]">
            <div className="absolute inset-0">
              <svg viewBox="0 0 100 70" className="h-full w-full">
                {floor.apartments.map((apt) => {
                  const tone = statusTone[apt.status];
                  const isActive = currentApartment?.id === apt.id;
                  return (
                    <g
                      key={apt.id}
                      onMouseEnter={() => handleSelect(apt)}
                      onClick={() => handleSelect(apt, true)}
                      className="cursor-pointer"
                    >
                      <motion.rect
                        x={apt.shape.x}
                        y={apt.shape.y}
                        width={apt.shape.width}
                        height={apt.shape.height}
                        rx="2"
                        className={`${tone.fill} ${tone.border} stroke-[0.6]`}
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0.7,
                          scale: isActive ? 1.02 : 1
                        }}
                        transition={{ duration: 0.2 }}
                      />
                      <rect
                        x={apt.shape.x + 2}
                        y={apt.shape.y + 2}
                        width={apt.shape.width - 4}
                        height={apt.shape.height - 4}
                        rx="1.2"
                        className="fill-white/10"
                      />
                      <text
                        x={apt.shape.x + apt.shape.width / 2}
                        y={apt.shape.y + apt.shape.height / 2}
                        textAnchor="middle"
                        className="fill-white text-[5px] font-semibold"
                        dy="1.8"
                      >
                        {apt.number}
                      </text>
                      {isActive && (
                        <motion.g
                          initial={{ opacity: 0, y: 2 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="pointer-events-none"
                        >
                          <rect
                            x={apt.shape.x}
                            y={apt.shape.y - 8}
                            width={apt.shape.width}
                            height="8"
                            rx="2"
                            className="fill-white/90"
                          />
                          <text x={apt.shape.x + 4} y={apt.shape.y - 2.2} className="fill-slate-800 text-[3px]">
                            {apt.rooms} kamb. · {apt.area} m² · {apt.status}
                          </text>
                          
                        </motion.g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="pointer-events-none absolute inset-4 rounded-[26px] border border-white/20" />
          </div>
        </div>
      </div>
    </div>
  );
}
