import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap { return ["/", "/sobre-mi", "/portfolio", "/portfolio/xv", "/portfolio/bodas", "/portfolio/etapas-de-la-vida", "/servicios", "/contacto"].map((route) => ({ url: `${siteConfig.url}${route}`, lastModified: new Date() })); }
