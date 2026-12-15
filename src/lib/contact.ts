export const contactEventTypes = ["XV años", "Boda", "Etapa de la vida", "Otro"] as const;

export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
  message: string;
  website: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: Partial<ContactFormData>) {
  const errors: Record<string, string> = {};
  const name = data.name?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  const eventType = data.eventType?.trim() ?? "";
  const message = data.message?.trim() ?? "";

  if (name.length < 2 || name.length > 120) errors.name = "Ingresá tu nombre.";
  if (!emailPattern.test(email) || email.length > 254) errors.email = "Ingresá un email válido.";
  if (!contactEventTypes.includes(eventType as (typeof contactEventTypes)[number])) errors.eventType = "Seleccioná el tipo de evento.";
  if (message.length < 10 || message.length > 3000) errors.message = "Contanos un poco más sobre tu consulta.";
  if ((data.phone?.trim().length ?? 0) > 40) errors.phone = "Revisá el teléfono ingresado.";
  if ((data.location?.trim().length ?? 0) > 160) errors.location = "Revisá la ubicación ingresada.";

  return { valid: Object.keys(errors).length === 0, errors, values: { name, email, eventType, message, phone: data.phone?.trim() ?? "", eventDate: data.eventDate?.trim() ?? "", location: data.location?.trim() ?? "" } };
}
