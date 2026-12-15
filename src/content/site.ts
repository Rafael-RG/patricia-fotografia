export const siteConfig = {
  name: "Patricia Idiartegaray",
  shortName: "Patricia Idiartegaray",
  description: "Fotografía de XV años, bodas y etapas de la vida, con sensibilidad y cercanía.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "es_UY",
  contact: { phone: "+598 94522559", phoneHref: "tel:+59894522559", email: "fotografiaidiartegaray@gmail.com", instagram: "https://www.instagram.com/fotografia.idiartegaray/" },
  navigation: [{ label: "Inicio", href: "/" }, { label: "Sobre mí", href: "/sobre-mi" }, { label: "Portfolio", href: "/portfolio" }, { label: "Servicios", href: "/servicios" }, { label: "Contacto", href: "/contacto" }],
  portfolioCategories: [{ slug: "xv", label: "XV", description: "Retratos, preparativos, celebración y emoción." }, { slug: "bodas", label: "Bodas", description: "Parejas, ceremonia, vínculos y momentos espontáneos." }, { slug: "etapas-de-la-vida", label: "Etapas de la vida", description: "Bebés, primer añito, bautismos y embarazo." }],
  home: {
    heroTitle: "Los momentos que atesoramos, para conservarlos en el tiempo.",
    heroDescription: "XV años, bodas y etapas de la vida fotografiadas con sensibilidad, cercanía y compromiso.",
    introTitle: "Cada historia merece ser recordada.",
    introDescription: "Me inicié con niños en el 2006 y con el correr de los años fui tomando más experiencia y seguridad para estar en una de XV y Boda. Hoy tengo un equipo de profesionales que me acompaña en cada evento.",
    immersiveQuote: "La emoción también vive en lo que sucede alrededor.",
    trajectoryTitle: "Una mirada que creció acompañando familias.",
    trajectoryDescription: "Patricia ha fotografiado a niñas en su primer cumpleaños y luego en sus fiestas de XV años. Esa continuidad es una forma de conocer, cuidar y contar cada historia con cercanía.",
  },
} as const;
