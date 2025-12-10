"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { floorInventory } from "../../data/inventory";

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

// --- Shared Components (Header/Footer) ---
// Ideally these should be in /components, but defining here for standalone page creation as requested.

const Footer = () => (
  <footer className="bg-stone-900 text-white py-16">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="relative w-48 h-16 mb-6">
            <Image
              src="/uploads/Logo-B-AN.png"
              alt="Alėjos namai"
              fill
              className="object-contain object-left"
            />
          </div>
          <p className="text-stone-400 max-w-sm">
            Išskirtiniai apartamentai miesto širdyje tiems, kurie vertina kokybę ir ramybę.
          </p>
        </div>
        <div>
          <h5 className="text-sm font-sans uppercase tracking-widest text-stone-500 mb-6">Navigacija</h5>
          <ul className="space-y-4 text-stone-300">
            <li><Link href="/apartamentai" className="hover:text-white transition-colors">Apartamentai</Link></li>
            <li><Link href="/#apie" className="hover:text-white transition-colors">Apie projektą</Link></li>
            <li><Link href="/#vieta" className="hover:text-white transition-colors">Vieta</Link></li>
            <li><Link href="/#kontaktai" className="hover:text-white transition-colors">Kontaktai</Link></li>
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
);

// --- Main Page Component ---

export default function ApartmentsPage() {
  // Flatten inventory
  const allApartments = useMemo(() => {
    return floorInventory.flatMap(floor => 
      floor.apartments.map(apt => ({
        ...apt,
        floor: floor.number
      }))
    );
  }, []);

  // Filters
  const [floorRange, setFloorRange] = useState([0, 12]);
  const [areaRange, setAreaRange] = useState([20, 150]);
  const [roomRange, setRoomRange] = useState([1, 5]);
  const [onlyFree, setOnlyFree] = useState(false);

  // Filter logic
  const filteredApartments = useMemo(() => {
    return allApartments.filter(apt => {
      if (apt.floor < floorRange[0] || apt.floor > floorRange[1]) return false;
      if (apt.rooms < roomRange[0] || apt.rooms > roomRange[1]) return false;
      if (apt.area < areaRange[0] || apt.area > areaRange[1]) return false;
      if (onlyFree && apt.status !== "laisvas") return false;
      return true;
    });
  }, [allApartments, floorRange, areaRange, roomRange, onlyFree]);

  return (
    <main className="bg-cream min-h-screen flex flex-col font-sans text-stone-800 pt-24">
      
      <BuildingVisualizer allApartments={allApartments} />

      <div className="pt-12 pb-12 px-4 md:px-8 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
          
          {/* Sidebar Filters */}
          <aside className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <div className="space-y-8">
              <RangeSlider 
                label="Aukštas" 
                min={0} 
                max={12} 
                value={floorRange} 
                onChange={setFloorRange} 
              />
              <RangeSlider 
                label="Plotas, m²" 
                min={20} 
                max={150} 
                value={areaRange} 
                onChange={setAreaRange} 
              />
              <RangeSlider 
                label="Kambariai" 
                min={1} 
                max={5} 
                value={roomRange} 
                onChange={setRoomRange} 
              />
            </div>
          </aside>

          {/* Main Content */}
          <div className="space-y-6">
            {/* Top Controls */}
            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${onlyFree ? 'bg-primary border-primary' : 'bg-white border-slate-300'}`}>
                  {onlyFree && <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>}
                </div>
                <input type="checkbox" checked={onlyFree} onChange={(e) => setOnlyFree(e.target.checked)} className="hidden" />
                <span className="text-sm text-slate-700">Rodyti tik laisvus apartamentus</span>
              </label>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-primary text-white text-sm font-medium">
                      <th className="px-6 py-4">Apartamentų nr.</th>
                      <th className="px-6 py-4">Aukštas</th>
                      <th className="px-6 py-4">Kambarių sk.</th>
                      <th className="px-6 py-4">Plotas, m²</th>
                      <th className="px-6 py-4">Balkonas</th>
                      <th className="px-6 py-4">Terasa</th>
                      <th className="px-6 py-4">Statusas</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <AnimatePresence>
                      {filteredApartments.map((apt) => {
                        const isSold = apt.status === "parduotas";
                        const isReserved = apt.status === "rezervuotas";
                        return (
                          <motion.tr 
                            key={apt.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => !isSold && router.push(`/apartamentas/${apt.id}`)}
                            className={`border-b border-slate-100 transition-colors cursor-pointer ${
                              isSold 
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                                : isReserved
                                  ? 'bg-amber-50/50 hover:bg-amber-50'
                                  : 'bg-white hover:bg-slate-50'
                            }`}
                          >
                            <td className={`px-6 py-4 font-medium ${isSold ? 'text-slate-500' : 'text-slate-900'}`}>{apt.number}</td>
                            <td className="px-6 py-4">{apt.floor}</td>
                            <td className="px-6 py-4">{apt.rooms}</td>
                            <td className="px-6 py-4">{apt.area}</td>
                            <td className="px-6 py-4">{apt.balcony ? apt.balcony.replace('Balkonas ', '').replace(' m²', '') : '-'}</td>
                            <td className="px-6 py-4">{apt.tags.includes('terasa') ? 'Taip' : '-'}</td>
                            <td className="px-6 py-4 font-medium capitalize">
                              <span className={`inline-flex items-center gap-2 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusTone[apt.status]?.badge} ${isSold ? 'opacity-75' : ''}`}>
                                {apt.status}
                              </span>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
              {filteredApartments.length === 0 && (
                <div className="p-12 text-center text-slate-500">
                  Pagal pasirinktus filtrus apartamentų nerasta.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

const floorPolygons = {
  2: [
    [7633, 1683],
    [99, 1683],
    [99, 515],
    [7633, 515]
  ],
  1: [
    [99, 2406],
    [7633, 2406],
    [7633, 1683],
    [99, 1683]
  ]
};

const baseImageSize = { width: 7680, height: 3444 };

const floorPositions = {
  2: "43%",
  1: "80%"
};

function BuildingVisualizer({ allApartments }) {
  const router = useRouter();
  const [activeFloor, setActiveFloor] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  // Calculate stats per floor
  const floorStats = useMemo(() => {
    const stats = {};
    allApartments.forEach(apt => {
      if (!stats[apt.floor]) {
        stats[apt.floor] = { total: 0, laisvi: 0, rezervuoti: 0, parduoti: 0 };
      }
      stats[apt.floor].total++;
      if (apt.status === 'laisvas') stats[apt.floor].laisvi++;
      else if (apt.status === 'rezervuotas') stats[apt.floor].rezervuoti++;
      else stats[apt.floor].parduoti++;
    });
    return stats;
  }, [allApartments]);

  return (
    <section className="w-full mt-24 px-4 md:px-6">
       <div 
         className="relative w-full max-w-[70%] rounded-3xl overflow-hidden shadow-2xl mx-auto"
         onMouseLeave={() => setActiveFloor(null)}
         onMouseMove={handleMouseMove}
       >
        <img 
          src="/uploads/33a_u.jpg" 
          alt="Building Visualization" 
          className="w-full h-auto block"
        />
        
        <svg
          viewBox={`0 0 ${baseImageSize.width} ${baseImageSize.height}`}
          className="absolute inset-0 z-[1] h-full w-full pointer-events-auto"
        >
          {Object.entries(floorPolygons).map(([num, points]) => {
            const floorNum = Number(num);
            const isHover = activeFloor === floorNum;
            const pointString = points.map((p) => p.join(",")).join(" ");
            
            return (
              <polygon
                key={num}
                points={pointString}
                fill={isHover ? "rgba(177, 51, 13, 0.35)" : "rgba(255,255,255,0.04)"}
                stroke={isHover ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.08)"}
                strokeWidth={isHover ? 8 : 2}
                className="cursor-pointer transition-all duration-150"
                pointerEvents="all"
                onMouseEnter={() => setActiveFloor(floorNum)}
                onClick={() => router.push(`/aukstas/${floorNum}`)}
              />
            );
          })}
        </svg>

        {/* Tooltips / Pins */}
        <div className="absolute inset-0 z-[2] pointer-events-none">
          <AnimatePresence>
            {activeFloor && (
              <motion.div
                key="tooltip"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute bg-white rounded-xl shadow-xl p-6 pointer-events-none min-w-[220px] z-50"
                style={{ 
                  left: mousePos.x + 20, 
                  top: mousePos.y,
                  transform: 'translateY(-50%)' 
                }}
              >
                {(() => {
                  const stats = floorStats[activeFloor] || { laisvi: 0, rezervuoti: 0, parduoti: 0 };
                  return (
                    <>
                      <h3 className="text-3xl font-light text-slate-900 mb-4">{activeFloor} Aukštas</h3>
                      <div className="space-y-3 text-base">
                        <div className="flex items-center justify-between gap-8">
                          <div className="flex items-center gap-3">
                            <div className="w-0.5 h-4 bg-emerald-500"></div>
                            <span className="text-slate-600">Laisvi</span>
                          </div>
                          <span className="font-medium text-slate-900">{stats.laisvi}</span>
                        </div>
                        <div className="flex items-center justify-between gap-8">
                          <div className="flex items-center gap-3">
                            <div className="w-0.5 h-4 bg-amber-500"></div>
                            <span className="text-slate-600">Rezervuoti</span>
                          </div>
                          <span className="font-medium text-slate-900">{stats.rezervuoti}</span>
                        </div>
                        <div className="flex items-center justify-between gap-8">
                          <div className="flex items-center gap-3">
                            <div className="w-0.5 h-4 bg-red-500"></div>
                            <span className="text-slate-600">Parduoti</span>
                          </div>
                          <span className="font-medium text-slate-900">{stats.parduoti}</span>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
       </div>
    </section>
  );
}

// Simple Dual Range Slider Component
function RangeSlider({ label, min, max, value, onChange }) {
  const [minVal, maxVal] = value;
  
  // Convert to percentage
  const getPercent = (v) => Math.round(((v - min) / (max - min)) * 100);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-10">
        <span className="text-primary font-medium text-sm">{label}</span>
      </div>
      
      <div className="relative h-5 mb-6">
        {/* Track */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 rounded-full -translate-y-1/2"></div>
        <div 
          className="absolute top-1/2 h-1 bg-primary rounded-full -translate-y-1/2"
          style={{ left: `${getPercent(minVal)}%`, right: `${100 - getPercent(maxVal)}%` }}
        ></div>

        {/* Inputs */}
        <input 
          type="range" min={min} max={max} value={minVal}
          onChange={(event) => {
            const val = Math.min(Number(event.target.value), maxVal - 1);
            onChange([val, maxVal]);
          }}
          className="absolute top-1/2 left-0 w-full -translate-y-1/2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-20"
        />
        <input 
          type="range" min={min} max={max} value={maxVal}
          onChange={(event) => {
            const val = Math.max(Number(event.target.value), minVal + 1);
            onChange([minVal, val]);
          }}
          className="absolute top-1/2 left-0 w-full -translate-y-1/2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-20"
        />
        
        {/* Value Labels */}
        <div 
          className="absolute -top-9 px-2 py-1 bg-primary text-white text-xs font-bold rounded min-w-[24px] text-center transition-all shadow-sm"
          style={{ left: `${getPercent(minVal)}%`, transform: 'translateX(-50%)' }}
        >
          {minVal}
        </div>
        <div 
          className="absolute -top-9 px-2 py-1 bg-primary text-white text-xs font-bold rounded min-w-[24px] text-center transition-all shadow-sm"
          style={{ left: `${getPercent(maxVal)}%`, transform: 'translateX(-50%)' }}
        >
          {maxVal}
        </div>
      </div>
    </div>
  );
}
