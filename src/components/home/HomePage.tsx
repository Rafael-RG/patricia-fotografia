import Link from "next/link";
import { siteConfig } from "@/content/site";
import { PortfolioLinks } from "@/components/pages/PortfolioLinks";
import { ProvisionalImage } from "@/components/home/ProvisionalImage";
import { ProvisionalNotice } from "@/components/ui/ProvisionalNotice";

const weddingImage = "/photos/provisional/placeholder-wedding.jpg";
const coupleImage = "/photos/provisional/placeholder-couple.jpg";
const portraitImage = "/photos/provisional/placeholder-portrait.jpg";
const detailImage = "/photos/provisional/placeholder-details.jpg";

export function HomePage() {
  const { home } = siteConfig;

  return <>
    <section className="home-hero">
      <div className="home-hero-image"><ProvisionalImage src={weddingImage} alt="Pareja en un momento de celebración" priority /></div>
      <div className="home-hero-shade" />
      <div className="page-container home-hero-content">
        <p className="eyebrow home-eyebrow">{home.heroKicker}</p>
        <h1>{home.heroTitle}</h1>
        <p className="home-hero-description">{home.heroDescription}</p>
        <Link className="editorial-link editorial-link-light" href="/portfolio">Ver el portfolio <span aria-hidden="true">↗</span></Link>
      </div>
      <p className="home-hero-vertical" aria-hidden="true">Patricia Idiartegaray · fotografía</p>
      <span className="scroll-mark" aria-hidden="true">Deslizá para descubrir</span>
    </section>

    <section className="home-intro page-container section-space">
      <div className="home-intro-copy reveal-on-scroll">
        <p className="eyebrow">Una mirada cercana</p>
        <h2 className="section-title">{home.introTitle}</h2>
        <p className="intro-lede">{home.introDescription}</p>
        <Link className="editorial-link" href="/sobre-mi">Conocer la historia <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="home-intro-portrait reveal-on-scroll"><ProvisionalImage src={portraitImage} alt="Retrato editorial provisional" /></div>
    </section>

    <section className="home-categories section-space">
      <div className="page-container">
        <div className="section-heading-row"><div><p className="eyebrow">Portfolio</p><h2 className="section-title">Historias de celebración, amor y crecimiento.</h2></div><p className="section-aside">Tres formas de mirar aquello que queremos conservar.</p></div>
        <div className="mt-16"><PortfolioLinks /></div>
      </div>
    </section>

    <section className="immersive-scroll-section">
      <div className="immersive-scroll-image"><ProvisionalImage src={coupleImage} alt="Pareja en una escena íntima" /></div>
      <div className="immersive-scroll-overlay" />
      <div className="page-container immersive-scroll-content reveal-on-scroll"><p className="eyebrow">Mirar lo que permanece</p><blockquote>{home.immersiveQuote}</blockquote><span className="immersive-caption">La imagen como memoria, vínculo y presencia.</span></div>
    </section>

    <section className="trajectory-section section-space">
      <div className="page-container trajectory-grid">
        <div className="trajectory-number reveal-on-scroll"><span>desde</span><strong>2006</strong></div>
        <div className="trajectory-copy reveal-on-scroll"><p className="eyebrow">Trayectoria y continuidad</p><h2 className="section-title">{home.trajectoryTitle}</h2><p>{home.trajectoryDescription}</p><Link className="editorial-link" href="/sobre-mi">Sobre Patricia <span aria-hidden="true">↗</span></Link></div>
        <div className="trajectory-detail"><ProvisionalImage src={detailImage} alt="Detalle floral provisional" /></div>
      </div>
    </section>

    <section className="perspectives-section section-space">
      <div className="page-container"><div className="section-heading-row"><div><p className="eyebrow">Dos miradas sobre un instante</p><h2 className="section-title">Cuando el momento sucede, también importa lo que queda alrededor.</h2></div><p className="section-aside">En los eventos que lo requieren, Patricia trabaja con un segundo fotógrafo para registrar distintas perspectivas de una misma emoción.</p></div><div className="perspectives-grid"><div className="perspective-image perspective-image-main"><ProvisionalImage src={weddingImage} alt="Escena de celebración provisional" /></div><div className="perspective-image perspective-image-detail"><ProvisionalImage src={coupleImage} alt="Reacción de una pareja provisional" /></div><p className="perspective-caption">Una mirada para el instante. Otra para quienes lo están viviendo.</p></div></div>
    </section>

    <section className="testimonials-section section-space"><div className="page-container testimonials-inner"><p className="eyebrow">Palabras de quienes confiaron</p><div className="testimonial-placeholder"><span>Los testimonios reales se incorporarán cuando estén disponibles.</span><i aria-hidden="true">“</i></div></div></section>

    <section className="home-cta section-space"><div className="page-container home-cta-inner"><p className="eyebrow">Tu historia también merece un lugar</p><h2 className="section-title">Conversemos sobre lo que querés conservar.</h2><Link className="cta-button" href="/contacto">Realizar una consulta <span aria-hidden="true">↗</span></Link></div></section>
    <div className="page-container home-provisional-note"><ProvisionalNotice /></div>
  </>;
}
