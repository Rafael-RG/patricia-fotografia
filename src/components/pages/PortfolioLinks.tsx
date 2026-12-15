import Link from "next/link";
import { siteConfig } from "@/content/site";
import { CategoryIcon } from "@/components/pages/CategoryIcon";
export function PortfolioLinks() { return <div className="portfolio-category-links">{siteConfig.portfolioCategories.map((category, index) => <Link key={category.slug} href={`/portfolio/${category.slug}`} className="portfolio-category group"><div className="flex items-start justify-between"><span className="text-sm text-toasted-brown/70">0{index + 1}</span><CategoryIcon slug={category.slug} /></div><h2 className="mt-8 text-3xl text-toasted-brown transition-transform group-hover:translate-x-2">{category.label}</h2><p className="mt-4 text-sm text-toasted-brown/75">{category.description}</p></Link>)}</div>; }
