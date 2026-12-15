import Image, { type StaticImageData } from "next/image";

type ProvisionalImageProps = { src: string | StaticImageData; alt: string; className?: string; priority?: boolean; provisional?: boolean };

export function ProvisionalImage({ src, alt, className = "", priority = false, provisional = true }: ProvisionalImageProps) {
  return <div className={`provisional-image ${className}`}><Image src={src} alt={provisional ? `Imagen provisional: ${alt}` : alt} fill sizes="(max-width: 768px) 100vw, 50vw" priority={priority} />{provisional && <span className="provisional-badge">Imagen provisional</span>}</div>;
}
