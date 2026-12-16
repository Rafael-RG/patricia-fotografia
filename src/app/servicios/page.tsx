import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/ServicesPage";

export const metadata: Metadata = { title: "Servicios fotográficos | Patricia Idiartegaray", description: "Conocé la experiencia de trabajar con Patricia Idiartegaray: fotografía de XV años, bodas y etapas de la vida en Uruguay." };
export default function ServicesRoute() { return <ServicesPage />; }
