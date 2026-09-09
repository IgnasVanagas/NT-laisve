import { floorInventory } from "./inventory";

export const apartments = floorInventory.flatMap((floor) =>
  floor.apartments.map((apartment) => ({ ...apartment, floor: floor.number })),
);

export const statusLabels = {
  laisvas: "Laisvas",
  rezervuotas: "Rezervuotas",
  parduotas: "Parduotas",
};

// These are illustrative layouts, not measured architectural plans. Keep the
// inventory as the source of truth for area, rooms, availability and identity.
export function getApartmentLayout(apartment) {
  const width = Math.sqrt(apartment.area * 1.38);
  const depth = apartment.area / width;
  return {
    width,
    depth,
    bedrooms: Math.max(0, apartment.rooms - 1),
    outdoor: apartment.balcony && apartment.balcony !== "-",
    terrace: apartment.tags.includes("terasa"),
    palette: apartment.id.charCodeAt(1) % 3,
  };
}

// Position each unit consistently in the exterior and floor selector, using
// the normalized selection coordinates already assigned in the inventory.
export function getApartmentBounds(apartment) {
  const points = apartment.coords
    .split(" ")
    .map((point) => point.split(",").map(Number));
  const xs = points.map(([x]) => x);
  const zs = points.map(([, z]) => z);
  const minX = Math.min(...xs),
    maxX = Math.max(...xs);
  const minZ = Math.min(...zs),
    maxZ = Math.max(...zs);
  return {
    x: ((minX + maxX) / 200 - 0.5) * 32,
    z: ((minZ + maxZ) / 200 - 0.5) * 12,
    width: ((maxX - minX) / 100) * 32,
    depth: ((maxZ - minZ) / 100) * 12,
  };
}
