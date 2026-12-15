import Link from "next/link";
import { ProvisionalNotice } from "@/components/ui/ProvisionalNotice";
import { SectionIntro } from "@/components/pages/SectionIntro";
type PlaceholderPageProps = { eyebrow: string; title: string; description: string; backHref?: string };
export function PlaceholderPage({ eyebrow, title, description, backHref = "/" }: PlaceholderPageProps) { return <><SectionIntro eyebrow={eyebrow} title={title} description={description} /><div className="page-container pb-24"><div className="grid gap-8 md:grid-cols-[1fr_.7fr]"><div className="provisional-frame min-h-[18rem]">Contenido fotográfico pendiente</div><div className="flex flex-col justify-between gap-8 border-t border-toasted-brown/30 pt-5"><ProvisionalNotice /><Link href={backHref} className="font-semibold text-carmine hover:text-toasted-brown">Volver</Link></div></div></div></>; }
