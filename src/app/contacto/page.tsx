import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = { title: "Contacto | Patricia Idiartegaray", description: "Conversá con Patricia Idiartegaray sobre tu boda, fiesta de XV, embarazo, bautismo o celebración familiar en Uruguay." };
export default function ContactRoute() { return <ContactPage />; }
