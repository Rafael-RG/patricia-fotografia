type ServiceIconProps = { index: number };

export function ServiceIcon({ index }: ServiceIconProps) {
  if (index === 1) return <svg className="service-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><circle cx="25" cy="24" r="13" /><circle cx="39" cy="24" r="13" /><path d="M20 10c2-4 6-6 10-6s8 2 10 6" /></svg>;
  if (index === 2) return <svg className="service-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><path d="M32 42c-10-7-18-14-18-23 0-6 4-10 9-10 4 0 7 2 9 6 2-4 5-6 9-6 5 0 9 4 9 10 0 9-8 16-18 23Z" /><path d="M25 22c1.5-2 3.5-3 7-3s5.5 1 7 3M27 27h.01M37 27h.01M29 31c2 2 4 2 6 0" /></svg>;
  if (index === 3) return <svg className="service-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><rect x="8" y="12" width="28" height="25" /><rect x="28" y="7" width="28" height="25" /><circle cx="22" cy="24" r="5" /><path d="m36 32 7-8 7 8" /></svg>;
  return <svg className="service-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><rect x="10" y="13" width="44" height="25" /><circle cx="32" cy="25.5" r="8" /><path d="M18 13 21 8h10l3 5M16 31h.01M48 31h.01" /></svg>;
}
