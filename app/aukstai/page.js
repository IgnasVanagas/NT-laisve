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
    [312, 280],
    [804, 74],
    [1977, 420],
    [2059, 403],
    [2152, 434],
    [2148, 633],
    [806, 396],
    [307, 525]
  ],
  3: [
    [307, 525], // top-left
    [806, 396], // top-mid
    [2148, 633], // top-right
    [2150, 794], // bottom-right
    [806, 652], // bottom-mid
    [307, 741] // bottom-left
  ],
  2: [
    [307, 741], // top-left (matches floor 3 bottom-left)
    [806, 652], // top-mid
    [2150, 794], // top-right
    [2155, 960], // bottom-right
    [804, 878], // bottom-mid
    [307, 938] // bottom-left
  ],
  1: [
    [307, 938], // top-left (matches floor 2 bottom-left)
    [804, 878], // top-mid
    [2155, 960], // top-right
    [2157, 1140], // bottom-right
    [804, 1161], // bottom-mid
    [302, 1152] // bottom-left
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
      preserveAspectRatio="xMidYMid slice"
      onMouseLeave={() => onHover(null)}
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
    <div className="absolute inset-4 z-[2]">
      {floors.map((floor) => {
        const isHover = hoveredFloor?.number === floor.number;
        const topPos = floorPositions[floor.number] || "10%";
        const freeCount = floor.apartments.filter((a) => a.status === "laisvas").length;
        return (
          <div key={floor.number}>
            {isHover && (
              <motion.div
                layout
                className="absolute left-3 right-3 rounded-xl border border-white/30 bg-white/12"
                style={{ top: topPos, height: "14%" }}
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 0.6 }}
              />
            )}
            <motion.button
              whileHover={{ scale: 1.01, x: -2 }}
              onMouseEnter={() => onHover(floor)}
              onMouseLeave={() => onHover(null)}
              onClick={() => onSelect(floor)}
              className={`group absolute right-4 flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left backdrop-blur-base transition ${
                isHover ? "bg-white/85 border-white/70 shadow-lg shadow-accent-900/20" : "bg-white/20 border-white/50"
              }`}
              style={{ top: topPos }}
            >
              <div className="flex items-center gap-3 text-slate-900">
                <span className="h-2.5 w-2.5 rounded-full bg-accent-500 shadow shadow-accent-500/40" />
                <div>
                  <p className="text-base font-semibold">{floor.number} aukštas</p>
                  <p className="text-xs text-slate-600">laisvi: {freeCount}</p>
                </div>
              </div>
              <div className="text-xs text-slate-600">viso: {floor.total}</div>
            </motion.button>
          </div>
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
    <main className="min-h-screen bg-gradient-to-b from-white/70 to-accent-50/40">
      <FloorsTopBar />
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
          <div className="rounded-[30px] border border-white/80 bg-white/75 shadow-xl shadow-accent-900/10 p-6 lg:p-10">
            <div
              className="relative h-[720px] rounded-2xl bg-slate-900 overflow-hidden shadow-2xl shadow-accent-900/20 border border-slate-800/60"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => {
                setIsHovering(false);
                setHoveredFloor(null);
              }}
            >
              <img
                src="/uploads/VAS0001-copy-1.jpg"
                alt="Pastato fasadas"
                className="absolute inset-0 h-full w-full object-cover"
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

function FloorsTopBar() {
  const links = [
    { href: "/", label: "Pagrindinis" },
    { href: "/#apie", label: "Apie projektą" },
    { href: "/#vieta", label: "Vieta" },
    { href: "/#galerija", label: "Galerija" },
    { href: "/#kontaktai", label: "Kontaktai" }
  ];
  return (
    <header className="sticky top-0 z-30 backdrop-blur-base bg-white/80 border-b border-white/60">
      <div className="section-shell-wide flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-accent-400 to-slate-900 shadow-lg shadow-accent-900/20 flex items-center justify-center text-white font-bold">
            N
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-slate-500">NT Marijampolė</p>
            <p className="text-slate-900 font-semibold">Projektas</p>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-slate-900 transition">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/aukstai"
          className="rounded-full bg-slate-900 px-4 py-2.5 text-white text-sm shadow-lg shadow-slate-900/20"
        >
          Rinktis butą
        </Link>
      </div>
    </header>
  );
}
