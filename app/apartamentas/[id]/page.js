import { notFound } from "next/navigation";
import ApartmentExperience from "../../components/visualizer/ApartmentExperience";
import { apartments } from "../../../data/apartment-layouts";

export function generateMetadata({ params }) {
  const apartment = apartments.find((apt) => apt.id === params.id);
  return {
    title: apartment
      ? `Apartamentas ${apartment.number} · ${apartment.area} m² | Alėjos namai`
      : "Apartamentas nerastas",
  };
}

export default function ApartmentPage({ params }) {
  if (!apartments.some((apt) => apt.id === params.id)) notFound();
  return <ApartmentExperience key={params.id} apartmentId={params.id} />;
}
