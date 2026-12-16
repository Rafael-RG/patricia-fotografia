import Link from "next/link";
import type { CSSProperties } from "react";
import { siteConfig } from "@/content/site";
import { PortfolioLinks } from "@/components/pages/PortfolioLinks";
import { ProvisionalImage } from "@/components/home/ProvisionalImage";
import { ContactForm } from "@/components/home/ContactForm";
import { ServiceIcon } from "@/components/pages/ServiceIcon";
import { FaqSection } from "@/components/pages/FaqSection";

const weddingImage = "/photos/provisional/placeholder-wedding.jpg";
const coupleImage = "/photos/provisional/placeholder-couple.jpg";
const perspectiveMainImage = "/photos/provisional/service-xv-entrance-client.webp";
const perspectiveDetailImage = "/photos/provisional/service-xv-family-reaction-client.webp";
const patriciaImage = "/photos/patricia.jpg";

export function HomePage() {
  const { home } = siteConfig;

  return <>
    <section className="home-hero" style={{ "--hero-background": `url(${weddingImage})` } as CSSProperties}>
      <div className="home-hero-image"><ProvisionalImage src={weddingImage} alt="Pareja en un momento de celebración" priority /></div>
      <div className="home-hero-shade" />
      <div className="page-container home-hero-content">
        <h1>{home.heroTitle}</h1>
        <p className="home-hero-description">{home.heroDescription}</p>
        <Link className="editorial-link editorial-link-light" href="/portfolio">Ver el portfolio <span aria-hidden="true">↗</span></Link>
      </div>
      <p className="home-hero-vertical" aria-hidden="true">Patricia Idiartegaray · fotografía</p>
    </section>

    <section className="home-categories section-space">
      <div className="page-container">
        <div className="section-heading-row"><div><p className="eyebrow">Portfolio</p><h2 className="section-title">Tres momentos de la vida en donde quiero acompañarte.</h2></div></div>
        <div className="mt-16"><PortfolioLinks /></div>
      </div>
    </section>

    <section className="home-services section-space" aria-labelledby="home-services-title"><div className="page-container"><h2 id="home-services-title" className="section-title">Nuestros servicios</h2><div className="home-services-grid">{siteConfig.services.map((service, index) => <article key={service.label} className="home-service"><ServiceIcon index={index} /><h3>{service.label}</h3><p>{service.description}</p></article>)}</div></div></section>

    <section className="immersive-scroll-section" style={{ "--immersive-background": `url(${coupleImage})` } as CSSProperties}>
      <div className="immersive-scroll-image"><ProvisionalImage src={coupleImage} alt="Pareja en una escena íntima" /></div>
      <div className="immersive-scroll-overlay" />
      <div className="page-container immersive-scroll-content reveal-on-scroll"><p className="eyebrow">Mirar lo que permanece</p><blockquote>{home.immersiveQuote}</blockquote><span className="immersive-caption">La imagen como memoria, vínculo y presencia.</span></div>
    </section>

    <section className="trajectory-section section-space">
      <div className="page-container trajectory-grid">
        <div className="trajectory-copy reveal-on-scroll"><p className="eyebrow">Trayectoria y continuidad</p><h2 className="section-title">{home.trajectoryTitle}</h2><p>{home.trajectoryDescription}</p><Link className="editorial-link" href="/sobre-mi">Sobre Patricia <span aria-hidden="true">↗</span></Link></div>
        <div className="trajectory-detail"><ProvisionalImage src={patriciaImage} alt="Patricia Idiartegaray con su cámara fotográfica" provisional={false} /></div>
      </div>
    </section>

    <section className="perspectives-section section-space">
      <div className="page-container"><div className="section-heading-row"><div><p className="eyebrow">Dos miradas sobre un instante</p><h2 className="section-title"><span className="perspectives-title-line">Cuando el momento sucede, también</span><span className="perspectives-title-line">importa lo que queda alrededor.</span></h2></div></div><div className="perspectives-grid"><div className="perspective-image perspective-image-main"><ProvisionalImage src={perspectiveMainImage} alt="Quinceañera entrando a su fiesta" provisional={false} /></div><div className="perspective-image perspective-image-detail"><ProvisionalImage src={perspectiveDetailImage} alt="Familia emocionada al ver entrar a la quinceañera" provisional={false} /></div><p className="perspective-caption"><span className="perspective-caption-line">Una mirada para el instante.</span><span className="perspective-caption-line">Otra para quienes lo están viviendo.</span></p></div></div>
    </section>

    <section className="testimonials-section section-space"><div className="page-container testimonials-inner"><p className="eyebrow">Palabras de quienes confiaron</p><div className="testimonial-placeholder"><span>Los testimonios reales se incorporarán cuando estén disponibles.</span></div></div></section>

    <section className="home-cta section-space"><div className="page-container home-cta-inner"><div className="home-cta-copy"><p className="eyebrow">Me encantaría conocer tu historia</p><h2 className="section-title">Hablemos de ese momento tan especial.</h2><p>Contame qué estás imaginando y conversemos sobre la mejor forma de conservarlo.</p></div><ContactForm /></div></section>
    <FaqSection />
  </>;
}
