import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Header() {
  return <header className="border-b border-toasted-brown/20 bg-ivory-warm"><div className="page-container flex min-h-20 items-center justify-between gap-6"><Link href="/" className="font-serif text-2xl text-toasted-brown" aria-label="Ir al inicio">{siteConfig.shortName}</Link><nav aria-label="Navegación principal"><ul className="flex flex-wrap justify-end gap-x-5 gap-y-2 text-sm font-semibold text-toasted-brown">{siteConfig.navigation.slice(1).map((item) => <li key={item.href}><Link href={item.href} className="transition-colors hover:text-toasted-brown/65">{item.label}</Link></li>)}</ul></nav></div></header>;
}
