import Link from "next/link";
import { aboutContent } from "@/content/about";
import { ProvisionalImage } from "@/components/home/ProvisionalImage";
import { ContinuityDiptych } from "@/components/pages/ContinuityDiptych";

const studioImage = "/photos/provisional/about-studio-light.png";
const teamImage = "/photos/provisional/about-team-behind-scenes.png";
const philosophyImage = "/photos/provisional/category-wedding-kiss.png";
const patriciaImage = "/photos/patricia.jpg";

export function AboutPage() {
  return <main className="about-page">
    <section className="about-personal section-space"><div className="page-container about-personal-grid"><div className="about-copy about-personal-copy"><p className="eyebrow">{aboutContent.personal.eyebrow}</p><h1 className="editorial-title">{aboutContent.personal.title}</h1>{aboutContent.personal.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="about-personal-image"><ProvisionalImage src={patriciaImage} alt="Patricia Idiartegaray con su cámara fotográfica" provisional={false} /></div></div></section>

    <section className="about-trajectory section-space"><div className="page-container about-trajectory-grid"><div className="about-year" aria-hidden="true">2006</div><div className="about-copy"><p className="eyebrow">{aboutContent.trajectory.eyebrow}</p><h2 className="section-title">{aboutContent.trajectory.title}</h2>{aboutContent.trajectory.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div></section>

    <section className="about-continuity section-space"><div className="page-container"><div className="about-copy about-continuity-copy"><p className="eyebrow">{aboutContent.continuity.eyebrow}</p><h2 className="section-title">{aboutContent.continuity.title}</h2>{aboutContent.continuity.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><ContinuityDiptych pending /></div></section>

    <section className="about-philosophy"><div className="about-philosophy-image reveal-on-scroll"><ProvisionalImage src={philosophyImage} alt="Pareja compartiendo un momento de celebración, imagen provisional" /></div><div className="about-philosophy-overlay" /><div className="page-container about-philosophy-content reveal-on-scroll"><p className="eyebrow">{aboutContent.philosophy.eyebrow}</p><h2>{aboutContent.philosophy.title}</h2><p>{aboutContent.philosophy.text}</p></div></section>

    <section className="about-formation section-space"><div className="page-container about-formation-grid"><div className="about-copy"><p className="eyebrow">{aboutContent.formation.eyebrow}</p><h2 className="section-title">{aboutContent.formation.title}</h2><p>{aboutContent.formation.text}</p><ul>{aboutContent.formation.courses.map((course) => <li key={course}>{course}</li>)}</ul></div><div className="about-formation-image"><ProvisionalImage src={studioImage} alt="Preparación de una sesión fotográfica en estudio, imagen provisional" /></div></div></section>

    <section className="about-team section-space"><div className="page-container about-team-grid"><div className="about-team-image"><ProvisionalImage src={teamImage} alt="Fotógrafos trabajando en una celebración, imagen provisional" /></div><div className="about-copy"><p className="eyebrow">{aboutContent.team.eyebrow}</p><h2 className="section-title">{aboutContent.team.title}</h2><p>{aboutContent.team.text}</p>{aboutContent.team.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div></section>

    <section className="about-closing section-space"><div className="page-container about-closing-inner"><p className="eyebrow">{aboutContent.closing.eyebrow}</p><h2 className="section-title">{aboutContent.closing.title}</h2><div><Link className="editorial-link" href="/contacto">Hablemos <span aria-hidden="true">↗</span></Link><Link className="editorial-link about-closing-secondary" href="/portfolio">Conocé mi trabajo <span aria-hidden="true">↗</span></Link></div></div></section>
  </main>;
}
