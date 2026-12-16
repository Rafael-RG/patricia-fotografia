import nodemailer from "nodemailer";
import { validateContactForm, type ContactFormData } from "@/lib/contact";

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const windowMs = 10 * 60 * 1000;
const maxRequests = 5;

function getClientKey(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(key: string) {
  const now = Date.now();
  const current = rateLimit.get(key);
  if (!current || current.resetAt <= now) {
    rateLimit.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  current.count += 1;
  return current.count > maxRequests;
}

export async function POST(request: Request) {
  if (isRateLimited(getClientKey(request))) return Response.json({ ok: false, message: "Demasiados intentos. Esperá unos minutos y probá nuevamente." }, { status: 429 });

  let payload: Partial<ContactFormData>;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, message: "No pudimos leer el formulario." }, { status: 400 });
  }

  if (payload.website?.trim()) return Response.json({ ok: false, message: "No pudimos procesar la consulta." }, { status: 400 });
  const validation = validateContactForm(payload);
  if (!validation.valid) return Response.json({ ok: false, errors: validation.errors, message: "Revisá los campos marcados." }, { status: 400 });

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "fotografiaidiartegaray@gmail.com";

  if (!host || !user || !password || !from || !to) return Response.json({ ok: false, code: "NOT_CONFIGURED", message: "El formulario todavía no está habilitado. Podés escribir directamente al correo de contacto." }, { status: 503 });

  try {
    const transporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass: password }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000 });
    await transporter.sendMail({ from, to, replyTo: validation.values.email, subject: `Nueva consulta · ${validation.values.eventType}`, text: [`Nombre: ${validation.values.name}`, `Email: ${validation.values.email}`, `Teléfono: ${validation.values.phone}`, `Tipo de evento: ${validation.values.eventType}`, `Fecha: ${validation.values.eventDate || "No informada"}`, `Lugar: ${validation.values.location || "No informado"}`, `Invitados: ${validation.values.guestCount || "No informado"}`, `Duración: ${validation.values.duration || "No informada"}`, `Empresa: ${validation.values.company || "No corresponde"}`, `Origen: ${validation.values.source || "No informado"}`, `Modalidad: ${validation.values.sessionType || "No corresponde"}`, "", validation.values.message].join("\n") });
    return Response.json({ ok: true, message: "¡Gracias por escribirme! Me encantará conocer más sobre lo que estás planificando. Pronto me pondré en contacto contigo." });
  } catch {
    return Response.json({ ok: false, message: "No pudimos enviar tu consulta. Volvé a intentarlo o escribime directamente por WhatsApp." }, { status: 502 });
  }
}
