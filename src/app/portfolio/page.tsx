import { PortfolioLinks } from "@/components/pages/PortfolioLinks";
import { SectionIntro } from "@/components/pages/SectionIntro";
export const metadata = { title: "Portfolio", description: "Portfolio de fotografía de XV años, bodas y etapas de la vida." };
export default function PortfolioPage() { return <><SectionIntro eyebrow="Portfolio" title="Fotografías para volver a sentir." description="Una selección organizada en tres universos, con las personas y sus vínculos en el centro." /><div className="page-container pb-24"><PortfolioLinks /></div></>; }
