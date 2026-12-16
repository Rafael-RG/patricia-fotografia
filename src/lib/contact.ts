export const contactEventTypes = ["Fiesta de XV", "Boda", "Book de bebés", "Primer añito", "Bautismo", "Book de embarazo", "Colaboración profesional", "Otra consulta"] as const;
export const contactSources = ["Instagram", "Google", "TuFiesta", "Recomendación", "Salón de fiestas", "Otro"] as const;

export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
  guestCount: string;
  duration: string;
  company: string;
  source: string;
  sessionType: string;
  message: string;
  website: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: Partial<ContactFormData>) {
  const errors: Record<string, string> = {};
  const name = data.name?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  const phone = data.phone?.trim() ?? "";
  const eventType = data.eventType?.trim() ?? "";
  const message = data.message?.trim() ?? "";

  if (name.length < 2 || name.length > 120) errors.name = "Ingresá tu nombre.";
  if (!emailPattern.test(email) || email.length > 254) errors.email = "Ingresá un email válido.";
  if (phone.length < 6 || phone.length > 40) errors.phone = "Ingresá un teléfono válido.";
  if (!contactEventTypes.includes(eventType as (typeof contactEventTypes)[number])) errors.eventType = "Seleccioná el tipo de evento.";
  if (message.length < 10 || message.length > 3000) errors.message = "Contanos un poco más sobre tu consulta.";
  if ((data.location?.trim().length ?? 0) > 160) errors.location = "Revisá la ubicación ingresada.";
  if ((data.guestCount?.trim().length ?? 0) > 80) errors.guestCount = "Revisá la cantidad de invitados.";
  if ((data.duration?.trim().length ?? 0) > 120) errors.duration = "Revisá la duración estimada.";
  if ((data.company?.trim().length ?? 0) > 160) errors.company = "Revisá el nombre de la empresa.";
  if ((data.source?.trim().length ?? 0) > 80) errors.source = "Revisá cómo llegaste.";
  if ((data.sessionType?.trim().length ?? 0) > 80) errors.sessionType = "Revisá el tipo de sesión.";

  return { valid: Object.keys(errors).length === 0, errors, values: { name, email, eventType, message, phone, eventDate: data.eventDate?.trim() ?? "", location: data.location?.trim() ?? "", guestCount: data.guestCount?.trim() ?? "", duration: data.duration?.trim() ?? "", company: data.company?.trim() ?? "", source: data.source?.trim() ?? "", sessionType: data.sessionType?.trim() ?? "" } };
}
