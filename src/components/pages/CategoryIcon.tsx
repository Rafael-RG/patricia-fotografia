type CategoryIconProps = { slug: string };

export function CategoryIcon({ slug }: CategoryIconProps) {
  if (slug === "bodas") {
    return <svg className="category-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><circle cx="25" cy="24" r="13" /><circle cx="39" cy="24" r="13" /><path d="M20 10c2-4 6-6 10-6s8 2 10 6" /></svg>;
  }

  if (slug === "etapas-de-la-vida") {
    return <svg className="category-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><path d="M32 42c-10-7-18-14-18-23 0-6 4-10 9-10 4 0 7 2 9 6 2-4 5-6 9-6 5 0 9 4 9 10 0 9-8 16-18 23Z" /><path d="M25 22c1.5-2 3.5-3 7-3s5.5 1 7 3M27 27h.01M37 27h.01" /><path d="M29 31c2 2 4 2 6 0" /></svg>;
  }

  return <svg className="category-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><path d="M25 8h14l-2 10 10 23H17l10-23-2-10Z" /><path d="M25 8h14M22 18h20M27 28h10" /><path d="M23 41 16 46M41 41l7 5" /></svg>;
}
