import Link from "next/link";
import { siteConfig } from "@/content/site";
import { portfolioCategories } from "@/content/portfolio";
import { ProvisionalImage } from "@/components/home/ProvisionalImage";
export function PortfolioLinks() { return <div className="portfolio-category-links">{siteConfig.portfolioCategories.map((category) => { const portfolioCategory = portfolioCategories.find((item) => item.slug === category.slug); return <Link key={category.slug} href={`/portfolio/${category.slug}`} className="portfolio-category group"><h2 className="mt-0 text-3xl text-toasted-brown transition-transform group-hover:translate-x-2">{category.label}</h2><p className="mt-4 text-sm text-toasted-brown/75">{category.description}</p>{portfolioCategory && <div className={`portfolio-category-image portfolio-category-image-${category.slug} reveal-on-scroll`}><ProvisionalImage src={portfolioCategory.image} alt={portfolioCategory.imageAlt} /></div>}</Link>; })}</div>; }
