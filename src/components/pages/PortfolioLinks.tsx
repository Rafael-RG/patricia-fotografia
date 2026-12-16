import Link from "next/link";
import { siteConfig } from "@/content/site";
import { portfolioCategories } from "@/content/portfolio";
import { CategoryIcon } from "@/components/pages/CategoryIcon";
import { ProvisionalImage } from "@/components/home/ProvisionalImage";
export function PortfolioLinks() { return <div className="portfolio-category-links">{siteConfig.portfolioCategories.map((category, index) => { const portfolioCategory = portfolioCategories.find((item) => item.slug === category.slug); return <Link key={category.slug} href={`/portfolio/${category.slug}`} className="portfolio-category group"><div className="flex items-start justify-between"><span className="text-sm text-toasted-brown/70">0{index + 1}</span><CategoryIcon slug={category.slug} /></div><h2 className="mt-8 text-3xl text-toasted-brown transition-transform group-hover:translate-x-2">{category.label}</h2><p className="mt-4 text-sm text-toasted-brown/75">{category.description}</p>{portfolioCategory && <div className={`portfolio-category-image portfolio-category-image-${category.slug} reveal-on-scroll`}><ProvisionalImage src={portfolioCategory.image} alt={portfolioCategory.imageAlt} /></div>}</Link>; })}</div>; }
