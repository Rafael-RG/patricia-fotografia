import Link from "next/link";
import { portfolioCategories, portfolioIntro, portfolioProcess } from "@/content/portfolio";
import { ProvisionalImage } from "@/components/home/ProvisionalImage";
import { ContactForm } from "@/components/home/ContactForm";

export function PortfolioLanding() {
  return <main className="portfolio-page">
    <section className="portfolio-intro page-container section-space"><p className="eyebrow">{portfolioIntro.eyebrow}</p><h1 className="editorial-title">{portfolioIntro.title}</h1><p>{portfolioIntro.description}</p></section>
    <section className="portfolio-category-stack" aria-label="Categorías del portfolio">
      {portfolioCategories.map((category, index) => <Link key={category.slug} href={`/portfolio/${category.slug}`} className={`portfolio-story portfolio-story-${index + 1}`}>
        <div className="portfolio-story-image"><ProvisionalImage src={category.image} alt={category.imageAlt} /></div>
        <div className="portfolio-story-shade" />
        <div className="page-container portfolio-story-content"><span className="portfolio-story-number">0{index + 1}</span><p className="eyebrow">{category.eyebrow}</p><h2>{category.label}</h2><p>{category.description}</p><span className="editorial-link editorial-link-light">Explorar {category.label} <span aria-hidden="true">↗</span></span></div>
      </Link>)}
    </section>
    <section className="portfolio-gallery section-space" aria-labelledby="portfolio-gallery-title">
      <div className="page-container"><div className="section-heading-row"><div><p className="eyebrow">Una mirada breve</p><h2 id="portfolio-gallery-title" className="section-title">Momentos para volver a mirar.</h2></div><p className="section-aside">Una selección visual de los universos que forman parte del trabajo de Patricia.</p></div><div className="portfolio-mini-gallery">{portfolioCategories.map((category) => <figure key={`${category.slug}-gallery`}><ProvisionalImage src={category.image} alt={category.imageAlt} /><figcaption>{category.label}</figcaption></figure>)}<figure className="portfolio-mini-gallery-wide"><ProvisionalImage src={portfolioCategories[0].secondaryImage} alt={portfolioCategories[0].secondaryImageAlt} /><figcaption>Detalles que cuentan</figcaption></figure></div></div>
    </section>
    <section className="portfolio-process section-space" aria-labelledby="portfolio-process-title">
      <div className="page-container portfolio-process-inner"><p className="eyebrow">{portfolioProcess.eyebrow}</p><h2 id="portfolio-process-title" className="section-title">{portfolioProcess.title}</h2><p>{portfolioProcess.description}</p></div>
    </section>
    <section className="portfolio-contact home-cta section-space" aria-labelledby="portfolio-contact-title">
      <div className="page-container home-cta-inner contact-slide-down"><div className="home-cta-copy"><p className="eyebrow">Me encantaría conocer tu historia</p><h2 id="portfolio-contact-title">Hablemos de ese momento tan especial.</h2><p>Contame qué estás imaginando y conversemos sobre la mejor forma de conservarlo.</p></div><ContactForm /></div>
    </section>
  </main>;
}
