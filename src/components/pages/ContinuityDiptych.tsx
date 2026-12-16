import { ProvisionalImage } from "@/components/home/ProvisionalImage";

type ContinuityImage = { src: string; alt: string; caption?: string };
type ContinuityDiptychProps = { images?: [ContinuityImage, ContinuityImage]; pending?: boolean };

export function ContinuityDiptych({ images, pending = false }: ContinuityDiptychProps) {
  if (pending || !images) return <div className="continuity-diptych continuity-diptych-pending" aria-label="Componente de continuidad pendiente de fotografías reales"><div><span>Primer cumpleaños</span><p>Fotografía real pendiente</p></div><div><span>Fiesta de XV</span><p>Fotografía real pendiente</p></div></div>;
  return <div className="continuity-diptych">{images.map((image) => <figure key={image.src}><ProvisionalImage src={image.src} alt={image.alt} /><figcaption>{image.caption}</figcaption></figure>)}</div>;
}
