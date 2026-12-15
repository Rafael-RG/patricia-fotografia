import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Footer() {
  return <footer className="border-t border-toasted-brown/20 bg-toasted-brown py-10 text-ivory-warm"><div className="page-container flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><div><p className="font-serif text-3xl">{siteConfig.name}</p><p className="mt-2 max-w-sm text-sm text-ivory-warm/80">Momentos, vínculos y recuerdos para conservar en el tiempo.</p></div><div className="flex flex-col gap-2 text-sm sm:items-end"><Link href="/contacto" className="font-semibold text-warm-sand hover:text-ivory-warm">Realizar una consulta</Link><p className="text-ivory-warm/70">Contenido y datos de contacto pendientes de validación.</p></div></div></footer>;
}
