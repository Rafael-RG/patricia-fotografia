import { notFound } from "next/navigation";
import { PortfolioCategoryPage } from "@/components/portfolio/PortfolioCategoryPage";
import { getPortfolioCategory } from "@/content/portfolio";
export const metadata = { title: "Fotografía de etapas de la vida", description: "Fotografía de bebés, primer añito, bautismos y embarazo." };
export default function LifeStagesPage() { const category = getPortfolioCategory("etapas-de-la-vida"); if (!category) notFound(); return <PortfolioCategoryPage category={category} />; }
