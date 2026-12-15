import { notFound } from "next/navigation";
import { PortfolioCategoryPage } from "@/components/portfolio/PortfolioCategoryPage";
import { getPortfolioCategory } from "@/content/portfolio";
export const metadata = { title: "Fotografía de XV años", description: "Fotografía de XV años con una mirada cercana y sensible." };
export default function XvPage() { const category = getPortfolioCategory("xv"); if (!category) notFound(); return <PortfolioCategoryPage category={category} />; }
