import Link from "next/link";
import { portfolioCategories, type PortfolioCategory } from "@/content/portfolio";
import { ProvisionalImage } from "@/components/home/ProvisionalImage";

export function PortfolioCategoryPage({ category }: { category: PortfolioCategory }) {
  const otherCategories = portfolioCategories.filter((item) => item.slug !== category.slug);
  return <main className="portfolio-category-page">
    <section className="portfolio-category-hero"><div className="portfolio-category-hero-image"><ProvisionalImage src={category.image} alt={category.imageAlt} /></div><div className="portfolio-category-hero-shade" /><div className="page-container portfolio-category-hero-content"><p className="eyebrow">{category.eyebrow}</p><h1>{category.title}</h1><p>{category.description}</p></div></section>
    <section className="portfolio-editorial-intro page-container section-space"><p className="eyebrow">Una selección para mirar despacio</p><p className="portfolio-editorial-lede">{category.description}</p></section>
    <section className="portfolio-mosaic page-container" aria-label={`Recorrido fotográfico de ${category.label}`}><div className="portfolio-mosaic-main"><ProvisionalImage src={category.secondaryImage} alt={category.secondaryImageAlt} /></div><div className="portfolio-mosaic-detail"><ProvisionalImage src={category.image} alt={category.imageAlt} /></div><p className="portfolio-mosaic-caption">{category.sections[0]}</p></section>
    <section className="portfolio-quote-section"><div className="page-container"><p className="eyebrow">Mirar lo que permanece</p><blockquote>{category.quote}</blockquote></div></section>
    <section className="portfolio-sections page-container section-space"><div className="portfolio-section-list">{category.sections.map((section, index) => <div key={section} className="portfolio-section-row"><span>0{index + 1}</span><h2>{section}</h2><p>Una composición visual preparada para incorporar la selección fotográfica validada de esta categoría.</p></div>)}</div><div className="portfolio-double-perspective"><div><ProvisionalImage src={category.image} alt={category.imageAlt} /></div><div><ProvisionalImage src={category.secondaryImage} alt={category.secondaryImageAlt} /></div><p>Dos perspectivas de un mismo universo visual.</p></div></section>
    <section className="portfolio-category-footer section-space"><div className="page-container"><p className="eyebrow">Seguir explorando</p><div className="portfolio-next-links">{otherCategories.map((item) => <Link key={item.slug} href={`/portfolio/${item.slug}`}><span>{item.label}</span><span aria-hidden="true">↗</span></Link>)}</div><Link className="editorial-link" href="/contacto">Conversemos sobre tu historia <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}
