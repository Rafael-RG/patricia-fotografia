import Link from "next/link";
import { portfolioCategories, portfolioIntro } from "@/content/portfolio";
import { ProvisionalImage } from "@/components/home/ProvisionalImage";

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
  </main>;
}
