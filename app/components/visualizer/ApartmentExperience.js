"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { floorInventory } from "../../../data/inventory";
import { apartments, statusLabels } from "../../../data/apartment-layouts";
import Icon from "./ViewerIcon";
import "./visualizer.css";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => (
    <div className="scene-loading">
      <span className="scene-loading-ring" />
      <span>Kraunamas 3D modelis</span>
    </div>
  ),
});

function Status({ status }) {
  return (
    <span className={`residence-status ${status}`}>
      <i />
      {statusLabels[status]}
    </span>
  );
}

function Compass() {
  return (
    <div className="viewer-compass" aria-label="Scheminė modelio kryptis">
      <span>Š</span>
      <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="currentColor"
          opacity=".2"
        />
        <path d="m24 9 5 15-5-3-5 3Z" fill="currentColor" />
        <path d="m24 39-5-15 5 3 5-3Z" fill="currentColor" opacity=".2" />
      </svg>
    </div>
  );
}

export default function ApartmentExperience({ apartmentId, initialFloor }) {
  const initialApartment = apartments.find((apt) => apt.id === apartmentId);
  const [selection, setSelection] = useState(
    initialApartment
      ? { id: initialApartment.id, floor: initialApartment.floor }
      : initialFloor
        ? { floor: initialFloor }
        : null,
  );
  const [hovered, setHovered] = useState(null);
  const [mode, setMode] = useState(
    initialApartment ? "interior" : initialFloor ? "floor" : "building",
  );
  const [selectionMode, setSelectionMode] = useState("floor");
  const [angle, setAngle] = useState("perspective");
  const [expanded, setExpanded] = useState(false);
  const [floorFilter, setFloorFilter] = useState("all");
  const [roomFilter, setRoomFilter] = useState("all");
  const [areaFilter, setAreaFilter] = useState(110);
  const [onlyFree, setOnlyFree] = useState(false);
  const [sort, setSort] = useState("number");
  const [listStyle, setListStyle] = useState("list");
  const scene = useRef(null);
  const viewer = useRef(null);
  const expandButton = useRef(null);
  const closeButton = useRef(null);
  const chosenApartment = apartments.find((apt) => apt.id === selection?.id);
  const chosenFloor = floorInventory.find(
    (floor) => floor.number === selection?.floor,
  );
  const hoveredApartment = apartments.find((apt) => apt.id === hovered?.id);
  const available = apartments.filter((apt) => apt.status === "laisvas").length;

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const keydown = (event) => {
      if (event.key === "Escape") setExpanded(false);
      if (event.key === "Tab") {
        const focusable = [
          ...viewer.current.querySelectorAll(
            'button:not(:disabled), a[href], canvas[tabindex="0"]',
          ),
        ].filter((node) => node.getClientRects().length);
        const first = focusable[0],
          last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", keydown);
      expandButton.current?.focus();
    };
  }, [expanded]);

  function select(value) {
    setSelection(value);
    setHovered(null);
    if (value?.id) setSelectionMode("apartment");
    if (!value?.id && mode === "interior") setMode("floor");
  }
  function changeMode(next) {
    if (next === mode) scene.current?.preset("perspective");
    setMode(next);
    setAngle("perspective");
    setHovered(null);
    if (next === "floor" && !selection?.floor) setSelection({ floor: 2 });
    if (next === "interior" && !chosenApartment) {
      const apartment = apartments.find(
        (apt) =>
          apt.floor === (selection?.floor || 2) && apt.status === "laisvas",
      );
      setSelection({ id: apartment.id, floor: apartment.floor });
    }
  }
  function showApartment(apt, interior = true) {
    select({ id: apt.id, floor: apt.floor });
    setMode(interior ? "interior" : "building");
    setAngle("perspective");
    viewer.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  }
  function changeAngle(value) {
    setAngle(value);
    scene.current?.preset(value);
  }
  function resetFilters() {
    setFloorFilter("all");
    setRoomFilter("all");
    setAreaFilter(110);
    setOnlyFree(false);
  }
  const filteredApartments = useMemo(
    () =>
      apartments
        .filter(
          (apt) =>
            (floorFilter === "all" || apt.floor === Number(floorFilter)) &&
            (roomFilter === "all" || apt.rooms === Number(roomFilter)) &&
            apt.area <= areaFilter &&
            (!onlyFree || apt.status === "laisvas"),
        )
        .sort((a, b) =>
          sort === "area-asc"
            ? a.area - b.area
            : sort === "area-desc"
              ? b.area - a.area
              : Number(a.number) - Number(b.number),
        ),
    [floorFilter, roomFilter, areaFilter, onlyFree, sort],
  );
  const hasFilters =
    floorFilter !== "all" ||
    roomFilter !== "all" ||
    areaFilter < 110 ||
    onlyFree;

  return (
    <main className="residences-page">
      <div className="residences-shell">
        <div className="residences-breadcrumb">
          <Link href="/">Pradžia</Link>
          <span>/</span>
          {initialApartment ? (
            <>
              <Link href="/apartamentai">Apartamentai</Link>
              <span>/</span>
              <span>{initialApartment.number}</span>
            </>
          ) : (
            <span>Apartamentai</span>
          )}
        </div>
        <header className="residences-intro">
          <div>
            <p className="residences-eyebrow">
              <span />
              ALĖJOS NAMAI · KAUNAS
            </p>
            <h1>
              {initialApartment ? (
                <>
                  Jūsų erdvė. <em>Nr. {initialApartment.number}.</em>
                </>
              ) : (
                <>
                  Laisvė rinktis. <em>Erdvė gyventi.</em>
                </>
              )}
            </h1>
          </div>
          <div className="residences-intro-copy">
            <p>
              Pažinkite namus iš visų pusių.
              <br />
              Atraskite aukštą, vaizdą ir erdvę, kuri artima jums.
            </p>
            <a href="#apartamentu-sarasas">
              {available} laisvų apartamentų <Icon name="arrow" size={17} />
            </a>
          </div>
        </header>

        <section
          ref={viewer}
          className={`residence-viewer ${expanded ? "is-expanded" : ""}`}
          aria-label="Interaktyvus apartamentų pasirinkimas"
          role={expanded ? "dialog" : undefined}
          aria-modal={expanded ? "true" : undefined}
        >
          <div className="viewer-main">
            <div className="viewer-topbar">
              <div
                className="viewer-tabs"
                role="group"
                aria-label="Vizualizacijos tipas"
              >
                {[
                  { id: "building", label: "Pastatas", icon: "cube" },
                  { id: "floor", label: "Aukšto planas", icon: "layers" },
                  { id: "interior", label: "Interjeras", icon: "sofa" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    aria-pressed={mode === tab.id}
                    onClick={() => changeMode(tab.id)}
                    className={mode === tab.id ? "is-active" : ""}
                  >
                    <Icon name={tab.icon} size={17} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
              <span className="viewer-live">
                <i />
                INTERAKTYVUS 3D
              </span>
              {expanded && (
                <button
                  className="viewer-icon-button"
                  ref={closeButton}
                  aria-label="Uždaryti viso ekrano vaizdą"
                  onClick={() => setExpanded(false)}
                >
                  <Icon name="close" />
                </button>
              )}
            </div>

            <SceneCanvas
              sceneRef={scene}
              mode={mode}
              apartment={chosenApartment}
              floor={selection?.floor || 2}
              selectionMode={selectionMode}
              hovered={hovered}
              selected={selection}
              onHover={setHovered}
              onSelect={select}
              onAngleChange={setAngle}
            />

            {mode === "building" && (
              <div
                className="viewer-select-mode"
                role="group"
                aria-label="Pasirinkimo tikslumas"
              >
                <span>RINKTIS</span>
                <button
                  aria-pressed={selectionMode === "floor"}
                  className={selectionMode === "floor" ? "is-active" : ""}
                  onClick={() => {
                    setSelectionMode("floor");
                    setHovered(null);
                  }}
                >
                  Aukštą
                </button>
                <button
                  aria-pressed={selectionMode === "apartment"}
                  className={selectionMode === "apartment" ? "is-active" : ""}
                  onClick={() => {
                    setSelectionMode("apartment");
                    setHovered(null);
                  }}
                >
                  Apartamentą
                </button>
              </div>
            )}

            {mode !== "interior" && (
              <div
                className="viewer-floor-switch"
                aria-label="Aukšto pasirinkimas"
              >
                <span>AUKŠTAS</span>
                {floorInventory.map((floor) => (
                  <button
                    key={floor.number}
                    aria-label={`Pasirinkti ${floor.number} aukštą`}
                    aria-pressed={selection?.floor === floor.number}
                    className={
                      selection?.floor === floor.number ||
                      hovered?.floor === floor.number
                        ? "is-active"
                        : ""
                    }
                    onMouseEnter={() => setHovered({ floor: floor.number })}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered({ floor: floor.number })}
                    onBlur={() => setHovered(null)}
                    onClick={() => select({ floor: floor.number })}
                  >
                    {floor.number.toString().padStart(2, "0")}
                  </button>
                ))}
              </div>
            )}

            {hovered && mode !== "interior" && (
              <div className="viewer-hover-label" role="status">
                <span className="hover-indicator" />
                <strong>
                  {hoveredApartment
                    ? `Apartamentas ${hoveredApartment.number}`
                    : `${hovered.floor} aukštas`}
                </strong>
                <span>
                  {hoveredApartment
                    ? `${hoveredApartment.area} m² · ${statusLabels[hoveredApartment.status]}`
                    : `${apartments.filter((apt) => apt.floor === hovered.floor && apt.status === "laisvas").length} laisvi apartamentai`}
                </span>
                <Icon name="arrow" size={16} />
              </div>
            )}

            <div className="viewer-bottom">
              <div className="viewer-instructions">
                <Icon name="hand" size={17} />
                <span>Vilkite ir apžiūrėkite iš visų pusių</span>
              </div>
              <div className="viewer-bottom-row">
                <Compass />
                <div
                  className="viewer-angles"
                  role="group"
                  aria-label="Kameros kampas"
                >
                  {[
                    { id: "perspective", name: "Perspektyva" },
                    { id: "front", name: "Fasadas" },
                    { id: "courtyard", name: "Kiemas" },
                    { id: "top", name: "Iš viršaus" },
                  ]
                    .filter(
                      (item) =>
                        mode !== "interior" ||
                        ["perspective", "top"].includes(item.id),
                    )
                    .map((item) => (
                      <button
                        key={item.id}
                        onClick={() => changeAngle(item.id)}
                        aria-pressed={angle === item.id}
                        className={angle === item.id ? "is-active" : ""}
                      >
                        {item.name}
                      </button>
                    ))}
                </div>
                <div className="viewer-tools">
                  <button
                    className="viewer-icon-button"
                    title="Pasukti modelį"
                    aria-label="Pasukti modelį"
                    onClick={() => scene.current?.rotate(1)}
                  >
                    <Icon name="rotate" size={18} />
                  </button>
                  <span />
                  <button
                    className="viewer-icon-button"
                    title="Atitolinti"
                    aria-label="Atitolinti"
                    onClick={() => scene.current?.zoom(1 / 1.2)}
                  >
                    <Icon name="minus" size={18} />
                  </button>
                  <button
                    className="viewer-icon-button"
                    title="Priartinti"
                    aria-label="Priartinti"
                    onClick={() => scene.current?.zoom(1.2)}
                  >
                    <Icon name="plus" size={18} />
                  </button>
                  <span />
                  <button
                    ref={expandButton}
                    className="viewer-icon-button"
                    title={expanded ? "Sumažinti vaizdą" : "Visas ekranas"}
                    aria-label={expanded ? "Sumažinti vaizdą" : "Visas ekranas"}
                    onClick={() => setExpanded(!expanded)}
                  >
                    <Icon name={expanded ? "close" : "expand"} size={18} />
                  </button>
                </div>
              </div>
            </div>
            <div className="viewer-scene-caption">
              {mode === "interior"
                ? `NR. ${chosenApartment?.number} · BALDŲ IŠDĖSTYMO IDĖJA`
                : "LAISVĖS AL. 72B · SCHEMINĖ VIZUALIZACIJA"}
            </div>
          </div>

          <aside
            className="viewer-sidebar"
            aria-label="Pasirinktos erdvės informacija"
          >
            <div className="viewer-sidebar-header">
              <span className="residences-eyebrow">
                JŪSŲ NAUJŲ NAMŲ PRADŽIA
              </span>
              <span className="viewer-step">
                {chosenApartment ? "03" : chosenFloor ? "02" : "01"}
                <span> / 03</span>
              </span>
            </div>
            {chosenApartment ? (
              <div className="apartment-selection" key={chosenApartment.id}>
                <button
                  className="viewer-back"
                  onClick={() => {
                    select({ floor: chosenApartment.floor });
                    setMode("floor");
                  }}
                >
                  <Icon name="back" size={14} />
                  Visi {chosenApartment.floor} aukšto apartamentai
                </button>
                <div className="apartment-selection-title">
                  <div>
                    <span>APARTAMENTAS</span>
                    <h2>{chosenApartment.number}</h2>
                  </div>
                  <Status status={chosenApartment.status} />
                </div>
                <p className="selection-description">
                  {chosenApartment.description}
                </p>
                <dl className="apartment-facts">
                  <div>
                    <dt>Bendras plotas</dt>
                    <dd>
                      {chosenApartment.area}
                      <small> m²</small>
                    </dd>
                  </div>
                  <div>
                    <dt>Kambariai</dt>
                    <dd>{chosenApartment.rooms.toString().padStart(2, "0")}</dd>
                  </div>
                  <div>
                    <dt>Aukštas</dt>
                    <dd>{chosenApartment.floor.toString().padStart(2, "0")}</dd>
                  </div>
                  <div>
                    <dt>Lauko erdvė</dt>
                    <dd className="fact-outdoor">
                      {chosenApartment.balcony === "-"
                        ? "—"
                        : chosenApartment.balcony}
                    </dd>
                  </div>
                </dl>
                <div className="apartment-orientation">
                  <Icon name="sun" size={18} />
                  <span>{chosenApartment.orientation}</span>
                </div>
                <div className="interior-palette">
                  <div>
                    <span className="residences-eyebrow">
                      {mode === "interior"
                        ? "INTERJERO KRYPTIS"
                        : "ATRASKITE INTERJERĄ"}
                    </span>
                    <p>Natūralumas. Šviesa. Ramybė.</p>
                  </div>
                  <div className="material-swatches">
                    <span title="Natūralus ąžuolas" />
                    <span title="Šiltas linas" />
                    <span title="Alyvuogių tonai" />
                  </div>
                </div>
                <div className="selection-actions">
                  {mode !== "interior" ? (
                    <button
                      className="residence-primary-button"
                      onClick={() => changeMode("interior")}
                    >
                      <Icon name="sofa" size={18} />
                      Apžiūrėti 3D interjerą
                      <Icon name="arrow" size={18} />
                    </button>
                  ) : (
                    <button
                      className="residence-secondary-button"
                      onClick={() => changeMode("building")}
                    >
                      <Icon name="cube" size={18} />
                      Vieta pastate
                      <Icon name="arrow" size={18} />
                    </button>
                  )}
                  {initialApartment?.id === chosenApartment.id ? (
                    <Link
                      href="/#kontaktai"
                      className="residence-primary-button"
                    >
                      {chosenApartment.status === "laisvas"
                        ? "Susitarti dėl apžiūros"
                        : "Pasiteirauti apie alternatyvas"}
                      <Icon name="arrow" size={18} />
                    </Link>
                  ) : (
                    <Link
                      href={`/apartamentas/${chosenApartment.id}`}
                      className="selection-details-link"
                    >
                      Daugiau apie apartamentą
                      <Icon name="arrow" size={16} />
                    </Link>
                  )}
                </div>
              </div>
            ) : chosenFloor ? (
              <div className="floor-selection">
                <button
                  className="viewer-back"
                  onClick={() => {
                    select(null);
                    setMode("building");
                  }}
                >
                  <Icon name="back" size={14} />
                  Visas pastatas
                </button>
                <h2>
                  {chosenFloor.number} aukštas
                  <span className="floor-availability">
                    {
                      chosenFloor.apartments.filter(
                        (apt) => apt.status === "laisvas",
                      ).length
                    }{" "}
                    laisvi
                  </span>
                </h2>
                <p className="selection-description">
                  Pasirinkite apartamentą ir pažinkite jo erdvę.
                </p>
                <div className="floor-apartment-list">
                  {chosenFloor.apartments.map((apt) => (
                    <button
                      key={apt.id}
                      data-apartment={apt.id}
                      className={`floor-apartment-row ${hovered?.id === apt.id ? "is-hovered" : ""}`}
                      onMouseEnter={() =>
                        setHovered({ id: apt.id, floor: chosenFloor.number })
                      }
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() =>
                        setHovered({ id: apt.id, floor: chosenFloor.number })
                      }
                      onBlur={() => setHovered(null)}
                      onClick={() =>
                        select({ id: apt.id, floor: chosenFloor.number })
                      }
                    >
                      <strong>{apt.number}</strong>
                      <span>
                        {apt.rooms} kamb. · {apt.area} m²
                      </span>
                      <i className={`availability-dot ${apt.status}`} />
                      <Icon name="chevron" size={14} />
                    </button>
                  ))}
                </div>
                <button
                  className="residence-primary-button"
                  onClick={() =>
                    changeMode(mode === "floor" ? "building" : "floor")
                  }
                >
                  <Icon name={mode === "floor" ? "cube" : "layers"} size={18} />
                  {mode === "floor"
                    ? "Grįžti prie pastato"
                    : "Apžiūrėti aukšto planą"}
                  <Icon name="arrow" size={17} />
                </button>
              </div>
            ) : (
              <div className="building-selection">
                <h2>
                  Atraskite
                  <br />
                  <em>savo erdvę.</em>
                </h2>
                <p className="selection-description">
                  Užveskite ant pastato ir pasirinkite aukštą. Jūsų namų
                  istorija prasideda čia.
                </p>
                <div className="floor-choice-list">
                  {floorInventory.map((floor) => (
                    <button
                      key={floor.number}
                      data-floor={floor.number}
                      className={
                        hovered?.floor === floor.number ? "is-hovered" : ""
                      }
                      onMouseEnter={() => setHovered({ floor: floor.number })}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered({ floor: floor.number })}
                      onBlur={() => setHovered(null)}
                      onClick={() => select({ floor: floor.number })}
                    >
                      <span className="floor-choice-number">
                        0{floor.number}
                      </span>
                      <span>
                        <strong>{floor.title}</strong>
                        <small>
                          <i />
                          {
                            floor.apartments.filter(
                              (apt) => apt.status === "laisvas",
                            ).length
                          }{" "}
                          laisvi apartamentai
                        </small>
                      </span>
                      <Icon name="arrow" size={19} />
                    </button>
                  ))}
                </div>
                <div className="viewer-address">
                  <Icon name="pin" size={17} />
                  <span>Laisvės al. 72b, Kaunas</span>
                </div>
                <div className="building-reference">
                  <img
                    src="/uploads/33a_u.jpg"
                    alt="Alėjos namų fasado architektūrinė vizualizacija"
                  />
                  <span>Istorijos apsuptyje. Jūsų ritmu.</span>
                </div>
              </div>
            )}
            <div className="viewer-sidebar-footer">
              <span>
                <i className="availability-dot laisvas" />
                Laisvas
              </span>
              <span>
                <i className="availability-dot rezervuotas" />
                Rezervuotas
              </span>
              <span>
                <i className="availability-dot parduotas" />
                Parduotas
              </span>
            </div>
          </aside>
        </section>
        <div className="viewer-footnote">
          <span>
            <Icon name="cube" size={14} />
            Erdvė, kurią galite pažinti dar prieš įžengdami.
          </span>
          <p>
            Pastato modelis ir baldų išdėstymas – iliustraciniai. Tikslūs planai
            derinami individualiai.
          </p>
        </div>

        <section className="residence-inventory" id="apartamentu-sarasas">
          <div className="inventory-heading">
            <div>
              <p className="residences-eyebrow">
                KIEKVIENAI GYVENIMO ISTORIJAI
              </p>
              <h2>
                Raskite <em>savąjį.</em>
                <span>{apartments.length}</span>
              </h2>
            </div>
            <p>
              Nuo jaukios studijos iki erdvės visai šeimai.
              <br />
              Visi namai – vos keli žingsniai nuo Laisvės alėjos.
            </p>
          </div>
          <div className="inventory-filters">
            <label>
              <span>Aukštas</span>
              <select
                value={floorFilter}
                onChange={(e) => setFloorFilter(e.target.value)}
              >
                <option value="all">Visi aukštai</option>
                <option value="1">1 aukštas</option>
                <option value="2">2 aukštas</option>
              </select>
            </label>
            <label>
              <span>Kambariai</span>
              <select
                value={roomFilter}
                onChange={(e) => setRoomFilter(e.target.value)}
              >
                <option value="all">Visi kambariai</option>
                {[1, 2, 3, 4].map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "kambarys" : "kambariai"}
                  </option>
                ))}
              </select>
            </label>
            <label className="inventory-area">
              <span>
                Plotas iki <strong>{areaFilter} m²</strong>
              </span>
              <input
                type="range"
                min="32"
                max="110"
                value={areaFilter}
                onChange={(e) => setAreaFilter(Number(e.target.value))}
                aria-label="Didžiausias plotas"
              />
            </label>
            <label className="inventory-available">
              <input
                type="checkbox"
                checked={onlyFree}
                onChange={(e) => setOnlyFree(e.target.checked)}
              />
              <span>Tik laisvi apartamentai</span>
            </label>
            {hasFilters && (
              <button
                className="filter-reset"
                onClick={resetFilters}
                aria-label="Išvalyti filtrus"
              >
                <Icon name="close" size={14} />
                Išvalyti
              </button>
            )}
          </div>
          <div className="inventory-toolbar">
            <p aria-live="polite">
              Rasta <strong>{filteredApartments.length}</strong> apartamentų
            </p>
            <div>
              <label className="inventory-sort">
                <span>Rikiuoti:</span>
                <select
                  aria-label="Rikiuoti apartamentus"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="number">Pagal numerį</option>
                  <option value="area-asc">Plotas: nuo mažiausio</option>
                  <option value="area-desc">Plotas: nuo didžiausio</option>
                </select>
              </label>
              <div className="inventory-view-toggle">
                <button
                  aria-label="Sąrašo vaizdas"
                  aria-pressed={listStyle === "list"}
                  onClick={() => setListStyle("list")}
                  className={listStyle === "list" ? "is-active" : ""}
                >
                  <Icon name="list" size={17} />
                </button>
                <button
                  aria-label="Kortelių vaizdas"
                  aria-pressed={listStyle === "grid"}
                  onClick={() => setListStyle("grid")}
                  className={listStyle === "grid" ? "is-active" : ""}
                >
                  <Icon name="grid" size={17} />
                </button>
              </div>
            </div>
          </div>
          {listStyle === "list" ? (
            <div className="inventory-table-wrap">
              <table className="inventory-table">
                <thead>
                  <tr>
                    <th>Apartamentas</th>
                    <th>Aukštas</th>
                    <th>Kambariai</th>
                    <th>Plotas</th>
                    <th>Lauko erdvė</th>
                    <th>Statusas</th>
                    <th>
                      <span className="sr-only">Veiksmai</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApartments.map((apt) => (
                    <tr
                      key={apt.id}
                      className={
                        selection?.id === apt.id || hovered?.id === apt.id
                          ? "is-selected"
                          : ""
                      }
                      onMouseEnter={() =>
                        setHovered({ id: apt.id, floor: apt.floor })
                      }
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() =>
                        setHovered({ id: apt.id, floor: apt.floor })
                      }
                      onBlur={() => setHovered(null)}
                    >
                      <td>
                        <button
                          className="apartment-number-link"
                          onClick={() => showApartment(apt, false)}
                        >
                          <span>Nr.</span> {apt.number}
                          <Icon name="arrow" size={15} />
                        </button>
                      </td>
                      <td>0{apt.floor}</td>
                      <td>{apt.rooms}</td>
                      <td className="table-area">
                        {apt.area}
                        <span> m²</span>
                      </td>
                      <td>{apt.balcony === "-" ? "—" : apt.balcony}</td>
                      <td>
                        <Status status={apt.status} />
                      </td>
                      <td>
                        <button
                          className="table-preview"
                          aria-label={`Apžiūrėti ${apt.number} apartamentą 3D`}
                          onClick={() => showApartment(apt)}
                        >
                          <Icon name="cube" size={17} />
                          Apžiūrėti 3D
                          <Icon name="arrow" size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="inventory-cards">
              {filteredApartments.map((apt) => (
                <article
                  key={apt.id}
                  onMouseEnter={() =>
                    setHovered({ id: apt.id, floor: apt.floor })
                  }
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="inventory-card-top">
                    <span>APARTAMENTAS</span>
                    <Status status={apt.status} />
                  </div>
                  <h3>
                    {apt.number}
                    <span>{apt.area} m²</span>
                  </h3>
                  <p>
                    {apt.rooms} {apt.rooms === 1 ? "kambarys" : "kambariai"} ·{" "}
                    {apt.floor} aukštas · {apt.orientation}
                  </p>
                  <button
                    className="residence-secondary-button"
                    onClick={() => showApartment(apt)}
                  >
                    <Icon name="cube" size={17} />
                    Apžiūrėti 3D
                    <Icon name="arrow" size={16} />
                  </button>
                </article>
              ))}
            </div>
          )}
          {!filteredApartments.length && (
            <div className="inventory-empty">
              <Icon name="layers" size={32} />
              <h3>Šį kartą erdvės neradome.</h3>
              <p>Pakeiskite filtrus ir atraskite daugiau galimybių.</p>
              <button
                className="residence-secondary-button"
                onClick={resetFilters}
              >
                Rodyti visus apartamentus
                <Icon name="arrow" size={17} />
              </button>
            </div>
          )}
        </section>
        <section className="residence-contact">
          <div>
            <span className="residences-eyebrow">SUSIPAŽINKIME GYVAI</span>
            <h2>
              Namų jausmas prasideda
              <br />
              <em>nuo pirmo apsilankymo.</em>
            </h2>
          </div>
          <Link href="/#kontaktai" className="residence-primary-button">
            Susitarkime dėl apžiūros
            <Icon name="arrow" size={20} />
          </Link>
        </section>
        <footer className="residence-footer">
          <Link href="/">
            ALĖJOS NAMAI<span>LAISVĖ GYVENTI SAVAIP</span>
          </Link>
          <p>Laisvės al. 72b, Kaunas</p>
          <span>© {new Date().getFullYear()} Alėjos namai</span>
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Į viršų ↑
          </a>
        </footer>
      </div>
    </main>
  );
}
