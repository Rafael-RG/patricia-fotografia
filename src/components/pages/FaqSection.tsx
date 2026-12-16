import { frequentlyAskedQuestions } from "@/content/faq";

export function FaqSection() {
  return <section className="faq-section section-space" aria-labelledby="faq-title"><div className="page-container faq-inner"><p className="eyebrow">Preguntas frecuentes</p><h2 id="faq-title" className="section-title">¿Todavía tenés dudas?</h2><p className="faq-intro">Acá respondo las más frecuentes. Si tenés otra, no dudes en consultarme.</p><div className="faq-list">{frequentlyAskedQuestions.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></div></section>;
}
