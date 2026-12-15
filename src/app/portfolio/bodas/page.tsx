import { notFound } from "next/navigation";
import { PortfolioCategoryPage } from "@/components/portfolio/PortfolioCategoryPage";
import { getPortfolioCategory } from "@/content/portfolio";
export const metadata = { title: "Fotografía de bodas", description: "Fotografía de bodas centrada en los vínculos y los momentos reales." };
export default function WeddingsPage() { const category = getPortfolioCategory("bodas"); if (!category) notFound(); return <PortfolioCategoryPage category={category} />; }
