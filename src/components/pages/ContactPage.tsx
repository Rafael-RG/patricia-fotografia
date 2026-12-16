"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/home/ContactForm";
import { FaqSection } from "@/components/pages/FaqSection";
import { ProvisionalImage } from "@/components/home/ProvisionalImage";
import { siteConfig } from "@/content/site";

const closingImage = "/photos/provisional/placeholder-couple.jpg";

function ContactPageContent() {
  const params = useSearchParams();
  const initialService = params.get("servicio") ?? "";
  const { contact } = siteConfig;

  return <>
    <main id="main-content">
      <section className="contact-page-main section-space" aria-labelledby="contact-form-title"><div className="page-container contact-page-grid"><div className="contact-page-form-column"><p className="eyebrow">Una primera conversación</p><h2 id="contact-form-title" className="section-title">Contame qué estás imaginando.</h2><ContactForm detailed initialService={initialService} /></div><aside className="contact-direct" aria-labelledby="contact-direct-title"><p className="eyebrow">Contacto directo</p><h2 id="contact-direct-title">¿Preferís que conversemos directamente?</h2><p>También podés escribirme por WhatsApp o comunicarte conmigo a través de mis otros canales de contacto.</p><div className="contact-direct-links"><a href={contact.whatsappHref}>WhatsApp <span aria-hidden="true">↗</span></a><a href={`mailto:${contact.email}`}>Correo electrónico <span aria-hidden="true">↗</span></a><a href={contact.instagram} target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a></div><div className="contact-direct-image"><ProvisionalImage src="/photos/patricia.jpg" alt="Patricia Idiartegaray con su cámara fotográfica" provisional={false} /></div></aside></div></section>
      <section className="contact-closing" aria-labelledby="contact-closing-title"><div className="contact-closing-image"><ProvisionalImage src={closingImage} alt="Pareja compartiendo un momento de celebración, imagen provisional" /></div><div className="contact-closing-overlay" /><div className="page-container contact-closing-content"><p id="contact-closing-title">El tiempo pasa. Lo que sentimos merece permanecer.</p></div></section>
      <FaqSection />
    </main>
  </>;
}

export function ContactPage() { return <Suspense fallback={<div className="contact-page-loading" aria-live="polite">Cargando contacto…</div>}><ContactPageContent /></Suspense>; }
