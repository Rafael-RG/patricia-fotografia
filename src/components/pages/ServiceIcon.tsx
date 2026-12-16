type ServiceIconProps = { index: number };

export function ServiceIcon({ index }: ServiceIconProps) {
  if (index === 1) return <svg className="service-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><circle cx="22" cy="14" r="7" /><circle cx="42" cy="14" r="7" /><rect x="11" y="23" width="42" height="19" /><path d="m29 28 10 5-10 5Z" /></svg>;
  if (index === 2) return <svg className="service-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><rect x="9" y="8" width="46" height="31" /><path d="M18 33h28M25 18l6 6 7-9 8 10" /><circle cx="19" cy="16" r="2" /></svg>;
  if (index === 3) return <svg className="service-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><rect x="8" y="12" width="28" height="25" /><rect x="28" y="7" width="28" height="25" /><circle cx="22" cy="24" r="5" /><path d="m36 32 7-8 7 8" /></svg>;
  return <svg className="service-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><rect x="10" y="13" width="44" height="25" /><circle cx="32" cy="25.5" r="8" /><path d="M18 13 21 8h10l3 5M16 31h.01M48 31h.01" /></svg>;
}
