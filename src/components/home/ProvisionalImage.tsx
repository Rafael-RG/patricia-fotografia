import Image, { type StaticImageData } from "next/image";

type ProvisionalImageProps = { src: string | StaticImageData; alt: string; className?: string; priority?: boolean };

export function ProvisionalImage({ src, alt, className = "", priority = false }: ProvisionalImageProps) {
  return <div className={`provisional-image ${className}`}><Image src={src} alt={`Imagen provisional: ${alt}`} fill sizes="(max-width: 768px) 100vw, 50vw" priority={priority} /><span className="provisional-badge">Imagen provisional</span></div>;
}
