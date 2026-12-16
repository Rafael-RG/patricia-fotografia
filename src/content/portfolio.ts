export type PortfolioCategory = {
  slug: "xv" | "bodas" | "etapas-de-la-vida";
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  quote: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  sections: string[];
};

export const portfolioCategories: PortfolioCategory[] = [
  { slug: "bodas", label: "Bodas", eyebrow: "Portfolio · Bodas", title: "Un día compartido, muchas miradas para recordarlo.", description: "Parejas, ceremonias, celebraciones y vínculos humanos. Fotografías que buscan la emoción real y todo lo que sucede alrededor.", quote: "Lo importante también ocurre entre una mirada y otra.", image: "/photos/provisional/category-wedding-kiss.png", imageAlt: "Pareja besándose durante una celebración de boda, imagen provisional", secondaryImage: "/photos/provisional/placeholder-couple.jpg", secondaryImageAlt: "Pareja en un momento íntimo provisional", sections: ["Preparativos y detalles", "La ceremonia y los vínculos", "Celebrar juntos"] },
  { slug: "xv", label: "XV", eyebrow: "Portfolio · XV años", title: "La emoción de celebrar quién estás empezando a ser.", description: "Retratos, preparativos, detalles, celebración y momentos espontáneos. Una mirada sensible para acompañar todo lo que hace único a ese día.", quote: "Hay días que marcan el comienzo de una nueva mirada.", image: "/photos/provisional/category-xv-dress.png", imageAlt: "Joven con vestido de princesa en una celebración de XV, imagen provisional", secondaryImage: "/photos/provisional/placeholder-details.jpg", secondaryImageAlt: "Detalles editoriales provisionales para XV años", sections: ["Retratos y preparativos", "Detalles que cuentan", "La celebración compartida"] },
  { slug: "etapas-de-la-vida", label: "Etapas de la vida", eyebrow: "Portfolio · Etapas de la vida", title: "Las pequeñas etapas también cuentan una historia.", description: "Books de bebés, primer añito, bautismos y embarazo. Una forma cercana de conservar los cambios, los gestos y las personas que acompañan cada etapa.", quote: "Crecer también es dejar pequeñas huellas en el tiempo.", image: "/photos/provisional/category-maternity.png", imageAlt: "Mujer embarazada en un entorno natural, imagen provisional", secondaryImage: "/photos/provisional/placeholder-details.jpg", secondaryImageAlt: "Detalle editorial provisional de una etapa de la vida", sections: ["Embarazo", "Books de bebés", "Primer añito y bautismos"] },
];

export const portfolioIntro = { eyebrow: "Portfolio", title: "Fotografías para volver a sentir.", description: "Tres universos para conservar los momentos que atesoramos y los vínculos humanos que les dan significado." };

export const portfolioProcess = { eyebrow: "Una forma de acompañar", title: "Mirar con atención lo que hace única a cada historia.", description: "Patricia trabaja con sensibilidad, cercanía y compromiso: acompaña cada etapa, observa los vínculos y busca registrar tanto los momentos importantes como aquello que sucede alrededor." };

export function getPortfolioCategory(slug: string) {
  return portfolioCategories.find((category) => category.slug === slug);
}
