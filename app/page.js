/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { floors, galleryItems, highlights, nearby } from "../data/building";

export default function HomePage() {
  const router = useRouter();
  const [contactState, setContactState] = useState("idle");
  const [activeSection, setActiveSection] = useState("");
  const sectionHeadings = {
    hero: "",
    apie: "Šviesus, ramus, išmanus",
    vieta: "Šalia upės ir miesto ritmo",
    galerija: "Vizualizacijos ir nuotaika",
    kontaktai: "Susisiekti dėl butų"
  };

  const totalFree = useMemo(
    () => floors.reduce((acc, f) => acc + f.apartments.filter((a) => a.status === "laisvas").length, 0),
    []
  );

  const handleCta = () => router.push("/aukstai");

  const handleContact = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    console.log("Kontaktų forma:", Object.fromEntries(form.entries()));
    setContactState("ok");
    setTimeout(() => setContactState("idle"), 2600);
    e.currentTarget.reset();
  };

  useEffect(() => {
    const ids = ["hero", "apie", "vieta", "galerija", "kontaktai"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, threshold: 0.3 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative overflow-visible">
      <TopBar onCta={handleCta} activeSection={activeSection} />

      <section id="hero" className="section-shell pt-16 pb-24 lg:pb-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="pill">Premium klasės projektas</div>
            <h1 className="text-4xl leading-tight sm:text-5xl font-semibold text-slate-900 tracking-tight">
              Naujos kartos namai mieste
            </h1>
            <p className="text-lg text-slate-600 max-w-xl">
              Šviesūs, tykūs, aukštos energinės klasės butai su stiklintomis terasomis ir išmaniomis namų
              sistemomis. Gyvenkite arčiau upės, parkų ir kultūros.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={handleCta}
                className="rounded-full bg-accent-500 px-6 py-3 text-white shadow-lg shadow-accent-500/30 transition hover:-translate-y-0.5 hover:bg-accent-600"
              >
                Rinktis butą
              </button>
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <span className="h-8 w-8 rounded-full bg-white/80 shadow-inner shadow-accent-500/10 border border-white/70 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-accent-500 animate-pulse" />
                </span>
                <div>
                  <p className="font-semibold text-slate-700">{totalFree} laisvi butai</p>
                  <p>Pasirinkite aukštą ir peržiūrėkite planus</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative h-[440px] lg:h-[520px]"
          >
            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-white/80 via-white/60 to-accent-50/70 shadow-xl shadow-accent-700/5 border border-white/70 backdrop-blur-base overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(23,144,217,0.18),transparent_32%),radial-gradient(circle_at_80%_0%,rgba(15,64,95,0.14),transparent_32%)]" />
              <div className="absolute inset-4 rounded-[24px] border border-white/70 bg-white/40 backdrop-blur-base shadow-inner shadow-white/60" />
              <div className="absolute left-[14%] top-[12%] h-[320px] w-[72%] rounded-[26px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 shadow-2xl shadow-accent-900/30">
                <div className="absolute inset-3 rounded-[22px] bg-gradient-to-b from-white/12 via-white/4 to-white/2 border border-white/20" />
                <div className="absolute left-6 right-6 top-10 space-y-4">
                  {[...Array(7)].map((_, idx) => (
                    <div
                      key={idx}
                      className="h-8 rounded-xl bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 border border-white/5 shadow-inner"
                    />
                  ))}
                </div>
                <div className="absolute left-10 right-10 bottom-8 h-10 rounded-full bg-accent-400/60 blur-2xl" />
              </div>
              <div className="absolute right-6 top-6 rounded-2xl bg-white/70 backdrop-blur-base px-4 py-3 shadow-lg shadow-accent-700/10">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Vieta</p>
                <p className="text-sm text-slate-800">Upės parkas · Senamiestis</p>
              </div>
              <div className="absolute left-6 bottom-6 rounded-2xl bg-white/80 backdrop-blur-base px-4 py-3 shadow-lg shadow-accent-700/10">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Energija</p>
                <p className="text-sm font-semibold text-slate-800">A++ klasė</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="apie" className="py-20 lg:py-24">
        <div className="section-shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <div className="pill">Apie projektą</div>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900">Šviesus, ramus, išmanus</h2>
              <p className="text-slate-600 max-w-xl">
                Architektūra, kuri jungia minimalistinį fasadą, stiklinius balkonus ir erdvias terasas. Viduje –
                geoterminis šildymas, rekuperacija ir išmanūs sensoriai.
              </p>
            </div>
            <div className="rounded-full bg-white/70 backdrop-blur-base px-4 py-2 shadow border border-white/80 text-sm text-slate-600">
              Raktai 2025 IV ketv.
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {highlights.map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="gradient-card rounded-2xl p-6 space-y-3"
              >
                <p className="text-sm uppercase tracking-[0.15em] text-slate-500">{item.title}</p>
                <p className="text-lg text-slate-700 leading-relaxed">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="vieta" className="py-20 bg-gradient-to-b from-white/40 to-accent-50/40">
        <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr_1fr] items-center">
          <div className="space-y-4">
            <div className="pill">Vieta</div>
            <h2 className="text-3xl font-semibold text-slate-900">Šalia upės ir miesto ritmo</h2>
            <p className="text-slate-600 max-w-xl">
              Gyvenvietė įsitaisiusi tarp skvero ir upės tako. Restoranai, galerijos ir mokyklos – visas miestas
              ranka pasiekiamas, o ramus vidinis kiemas išlieka jaukus ir žalios erdvės pilnas.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {nearby.map((item) => (
                <div key={item.name} className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-sm">
                  <p className="text-sm text-slate-500">{item.type}</p>
                  <p className="text-lg font-semibold text-slate-800">{item.name}</p>
                  <p className="text-sm text-slate-600">{item.time}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 bg-accent-200/20 blur-3xl" />
            <div className="relative h-[380px] rounded-[28px] bg-slate-900 overflow-hidden shadow-2xl shadow-accent-900/15 border border-white/10">
              <div className="absolute inset-0 bg-[conic-gradient(at_30%_80%,rgba(23,144,217,0.65),rgba(15,64,95,0.8),rgba(23,144,217,0.3),rgba(23,144,217,0.65))] opacity-80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08),transparent_70%)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-2xl bg-white/10 backdrop-blur-base px-5 py-3 text-white text-sm uppercase tracking-[0.2em]">
                  Žemėlapio vieta (embed ready)
                </div>
              </div>
              <div className="absolute left-6 top-6 rounded-2xl bg-white/80 text-slate-800 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Koordinatės</p>
                <p className="text-sm font-semibold">54.557 · 23.350</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="galerija" className="py-20 lg:py-24">
        <div className="section-shell space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="pill">Galerija</div>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900">Vizualizacijos ir nuotaika</h2>
            </div>
            <div className="hidden sm:inline-block rounded-full bg-white/70 px-4 py-2 text-sm text-slate-600 border border-white/80">
              6–8 vaizdai · Slankiojanti juosta
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {galleryItems.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="relative h-52 rounded-3xl overflow-hidden shadow-lg shadow-accent-900/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                  <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_25%_25%,rgba(23,144,217,0.5),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(15,64,95,0.5),transparent_30%)]" />
                  <div className="absolute inset-0 backdrop-blur-sm" />
                </div>
                <div className="absolute inset-0 flex flex-col justify-between p-4 text-white">
                  <div className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.18em] w-fit">
                    {item.tag}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold">{item.title}</p>
                    <span className="h-10 w-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center">
                      →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="kontaktai" className="py-20 lg:py-24 bg-gradient-to-b from-white/60 to-accent-50/30">
        <div className="section-shell grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
          <div className="space-y-4">
            <div className="pill">Kontaktai</div>
            <h2 className="text-3xl font-semibold text-slate-900">Susisiekti dėl butų</h2>
            <p className="text-slate-600 max-w-xl">
              Palikite kontaktus ir pasirinktą laiką – komanda suorganizuos individualią konsultaciją bei parodymą
              gyvai arba nuotoliu.
            </p>
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-white/80 border border-white/70 px-4 py-3 shadow-sm">
                <p className="text-xs uppercase tracking-[0.15em] text-slate-500">Vystytojas</p>
                <p className="font-semibold text-slate-800">Projektas: miesto namai</p>
              </div>
              <div className="rounded-2xl bg-white/80 border border-white/70 px-4 py-3 shadow-sm text-sm text-slate-700">
                Tel. — · El. paštas —
              </div>
            </div>
          </div>
          <motion.form
            onSubmit={handleContact}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-3xl p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="space-y-2 text-sm text-slate-700">
                Vardas, pavardė
                <input
                  required
                  name="vardas"
                  className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-3 outline-none focus:ring-2 focus:ring-accent-400"
                  placeholder="Jūsų vardas"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-700">
                Telefonas
                <input
                  required
                  name="telefonas"
                  className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-3 outline-none focus:ring-2 focus:ring-accent-400"
                  placeholder="+370..."
                />
              </label>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="space-y-2 text-sm text-slate-700">
                El. paštas
                <input
                  required
                  name="el_pastas"
                  type="email"
                  className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-3 outline-none focus:ring-2 focus:ring-accent-400"
                  placeholder="el. paštas"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-700">
                Pageidaujamas laikas
                <input
                  name="laikas"
                  className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-3 outline-none focus:ring-2 focus:ring-accent-400"
                  placeholder="Pvz., penktadienis 15:00"
                />
              </label>
            </div>
            <label className="space-y-2 text-sm text-slate-700 block">
              Žinutė
              <textarea
                name="zinute"
                rows={3}
                className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-3 outline-none focus:ring-2 focus:ring-accent-400"
                placeholder="Kuo galime padėti?"
              />
            </label>
            <label className="flex items-start gap-3 text-sm text-slate-600">
              <input type="checkbox" required className="mt-1 accent-accent-500" />
              Sutinku gauti informaciją apie projektą ir sutinku su privatumo politika.
            </label>
            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="rounded-full bg-accent-500 px-5 py-3 text-white shadow-lg shadow-accent-500/25 transition hover:-translate-y-0.5"
              >
                Siųsti užklausą
              </button>
              <AnimatePresence>
                {contactState === "ok" && (
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="text-sm text-accent-700"
                  >
                    Užklausa gauta — susisieksime!
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </div>
      </section>
    </main>
  );
}

function TopBar({ onCta, activeSection }) {
  const links = [
    { href: "#apie", label: "Apie projektą" },
    { href: "#vieta", label: "Vieta" },
    { href: "#galerija", label: "Galerija" },
    { href: "#kontaktai", label: "Kontaktai" }
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 border-b border-white/70 shadow-sm">
      <div className="section-shell flex items-center justify-between py-5 lg:py-6 gap-6">
        <div className="flex items-center gap-6 min-w-[200px]">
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
            {links.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`transition ${
                    isActive ? "text-slate-900 font-semibold" : "hover:text-slate-900"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center">
          <button
            onClick={onCta}
            className="rounded-full bg-slate-900 px-5 py-3 text-white text-sm lg:text-base shadow-lg shadow-slate-900/20"
          >
            Rinktis butą
          </button>
        </div>
      </div>
    </header>
  );
}
