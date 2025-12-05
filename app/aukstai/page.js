/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { floors } from "../../data/building";

const statusTone = {
  laisvas: { dot: "bg-accent-500" },
  rezervuotas: { dot: "bg-amber-500" },
  parduotas: { dot: "bg-slate-500" }
};

const sortedFloors = [...floors].sort((a, b) => b.number - a.number);

const floorPolygons = {
  4: [
    [0, 280],
    [804, 74],
    [1977, 420],
    [2059, 403],
    [2400, 434],
    [2400, 633],
    [806, 396],
    [0, 525]
  ],
  3: [
    [0, 525], // top-left
    [806, 396], // top-mid
    [2400, 633], // top-right
    [2400, 794], // bottom-right
    [806, 652], // bottom-mid
    [0, 741] // bottom-left
  ],
  2: [
    [0, 741], // top-left (matches floor 3 bottom-left)
    [806, 652], // top-mid
    [2400, 794], // top-right
    [2400, 960], // bottom-right
    [804, 878], // bottom-mid
    [0, 938] // bottom-left
  ],
  1: [
    [0, 938], // top-left (matches floor 2 bottom-left)
    [804, 878], // top-mid
    [2400, 960], // top-right
    [2400, 1140], // bottom-right
    [804, 1161], // bottom-mid
    [0, 1152] // bottom-left
  ]
};

const baseImageSize = { width: 2400, height: 1512 };

const floorPositions = {
  4: "14%",
  3: "34%",
  2: "54%",
  1: "74%"
};

function FloorOverlay({ polygons, baseSize, floors, hoveredFloor, onHover, onSelect, isHovering }) {
  return (
    <svg
      viewBox={`0 0 ${baseSize.width} ${baseSize.height}`}
      className="absolute inset-0 z-[1] h-full w-full pointer-events-auto"
    >
      {Object.entries(polygons).map(([num, points]) => {
        const floorNum = Number(num);
        const isHover = hoveredFloor?.number === floorNum;
        const floorData = floors.find((f) => f.number === floorNum);
        const pointString = points.map((p) => p.join(",")).join(" ");
        const isVisible = isHover;
        return (
          <polygon
            key={num}
            points={pointString}
            fill={isVisible ? "rgba(23,144,217,0.35)" : "rgba(255,255,255,0.04)"}
            stroke={isVisible ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.08)"}
            strokeWidth={isVisible ? 8 : 2}
            className="cursor-pointer transition-all duration-150"
            pointerEvents="all"
            onMouseEnter={() => floorData && onHover(floorData)}
            onClick={() => floorData && onSelect(floorData)}
          />
        );
      })}
    </svg>
  );
}

function FloorPins({ floors, hoveredFloor, onSelect, onHover, isHovering }) {
  return (
    <div className="absolute inset-0 z-[2] pointer-events-none">
      {floors.map((floor) => {
        const isHover = hoveredFloor?.number === floor.number;
        if (!isHover) return null;

        const topPos = floorPositions[floor.number] || "10%";
        const freeCount = floor.apartments.filter((a) => a.status === "laisvas").length;
        const reservedCount = floor.apartments.filter((a) => a.status === "rezervuotas").length;
        const soldCount = floor.apartments.filter((a) => a.status === "parduotas").length;

        return (
          <motion.div
            key={floor.number}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="absolute left-[10%] md:left-[20%] bg-white/95 backdrop-blur-sm rounded-lg shadow-xl p-5 pointer-events-auto cursor-pointer min-w-[200px] border border-slate-100"
            style={{ top: topPos, transform: 'translateY(-25%)' }}
            onClick={() => onSelect(floor)}
          >
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
              <h3 className="text-2xl font-display font-bold text-slate-900">{floor.number} Aukštas</h3>
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </div>
            <div className="space-y-1 text-sm text-slate-600">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-3 bg-emerald-500 rounded-full"></div>
                  <span>Laisvi</span>
                </div>
                <span className="font-medium text-slate-900">{freeCount}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-3 bg-amber-500 rounded-full"></div>
                  <span>Rezervuoti</span>
                </div>
                <span className="font-medium text-slate-900">{reservedCount}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-3 bg-red-500 rounded-full"></div>
                  <span>Parduoti</span>
                </div>
                <span className="font-medium text-slate-900">{soldCount}</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function FloorsPage() {
  const router = useRouter();
  const [hoveredFloor, setHoveredFloor] = useState(null);
  const [isHovering, setIsHovering] = useState(false);

  const totalFree = useMemo(
    () => floors.reduce((acc, f) => acc + f.apartments.filter((a) => a.status === "laisvas").length, 0),
    []
  );

  const handleFloorClick = (floor) => {
    if (!floor) return;
    router.push(`/aukstas/${floor.number}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white/70 to-accent-50/40 pt-24">
      <section className="section-shell-wide pt-14 pb-20 lg:pt-20 lg:pb-24 space-y-10">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="space-y-3">
            <div className="pill">Aukštų pasirinkimas</div>
            <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900">Pasirinkite aukštą</h1>
            <p className="text-slate-600 max-w-2xl">
              Interaktyvus fasadas su realiu laisvų butų skaičiumi ir sklandžiu perėjimu į konkretaus aukšto planą.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2 text-sm text-slate-600">
            <div className="flex items-center gap-3 rounded-full bg-white/80 backdrop-blur-base px-4 py-2 shadow">
              <span className="h-2.5 w-2.5 rounded-full bg-accent-500" />
              <span>Laisvi · Rezervuoti · Parduoti</span>
            </div>
            <p className="text-slate-500">Iš viso laisvi: {totalFree}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="w-full max-w-[1600px] mx-auto">
            <div
              className="relative w-full aspect-[2400/1512] rounded-2xl bg-slate-900 overflow-hidden shadow-2xl shadow-accent-900/20 border border-slate-800/60"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => {
                setIsHovering(false);
                setHoveredFloor(null);
              }}
            >
              <img
                src="/uploads/apartment.png"
                alt="Pastato fasadas"
                className="absolute inset-0 h-full w-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-slate-900/60" />
              <div className="absolute inset-3 rounded-xl border border-white/10 pointer-events-none" />
              <FloorOverlay
                polygons={floorPolygons}
                baseSize={baseImageSize}
                floors={sortedFloors}
                hoveredFloor={hoveredFloor}
                onHover={setHoveredFloor}
                onSelect={handleFloorClick}
                isHovering={isHovering}
              />
              <FloorPins
                floors={sortedFloors}
                hoveredFloor={hoveredFloor}
                onSelect={handleFloorClick}
                onHover={setHoveredFloor}
                isHovering={isHovering}
              />
            </div>
          </div>

          {/* Info panel removed per request */}
        </div>
      </section>
    </main>
  );
}

function StatCard({ label, value, subtle }) {
  return (
    <div className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-inner shadow-white/60">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
      {subtle && <p className="text-sm text-slate-500">{subtle}</p>}
    </div>
  );
}


