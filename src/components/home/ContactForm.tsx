"use client";

import { useState, type FormEvent } from "react";
import { contactEventTypes, contactSources, validateContactForm, type ContactFormData } from "@/lib/contact";

const initialValues: ContactFormData = { name: "", email: "", phone: "", eventType: "", eventDate: "", location: "", guestCount: "", duration: "", company: "", source: "", sessionType: "", message: "", website: "" };
type ContactFormProps = { detailed?: boolean; initialService?: string };
const serviceFromSlug: Record<string, string> = { xv: "Fiesta de XV", bodas: "Boda", "book-embarazo": "Book de embarazo" };

export function ContactForm({ detailed = false, initialService = "" }: ContactFormProps) {
  const [values, setValues] = useState({ ...initialValues, eventType: serviceFromSlug[initialService] ?? "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ type: "idle" | "loading" | "success" | "error"; message: string }>({ type: "idle", message: "" });
  const update = (field: keyof ContactFormData, value: string) => setValues((current) => ({ ...current, [field]: value }));
  const isWeddingOrXv = values.eventType === "Boda" || values.eventType === "Fiesta de XV";
  const isBaptism = values.eventType === "Bautismo";
  const isFirstBirthday = values.eventType === "Primer añito";
  const isCollaboration = values.eventType === "Colaboración profesional";
  const showEventDetails = isWeddingOrXv || isBaptism || isFirstBirthday;
  const submitValues = () => {
    const next = { ...values };
    if (!showEventDetails) { next.eventDate = ""; next.location = ""; next.guestCount = ""; next.duration = ""; }
    if (!isCollaboration) next.company = "";
    if (!isFirstBirthday) next.sessionType = "";
    return next;
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valuesToSend = submitValues();
    const validation = validateContactForm(valuesToSend);
    setErrors(validation.errors);
    if (!validation.valid) { setStatus({ type: "error", message: "Revisá los campos marcados." }); return; }
    setStatus({ type: "loading", message: "Enviando consulta…" });
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(valuesToSend) });
      const result = await response.json() as { ok: boolean; message?: string; errors?: Record<string, string> };
      if (!response.ok) { setErrors(result.errors ?? {}); setStatus({ type: "error", message: result.message ?? "No pudimos enviar la consulta." }); return; }
      setValues(initialValues); setErrors({}); setStatus({ type: "success", message: result.message ?? "Consulta enviada." });
    } catch { setStatus({ type: "error", message: "No pudimos conectar con el servicio. Probá nuevamente." }); }
  }

  return <form className={`contact-form ${detailed ? "contact-form-detailed" : ""}`} onSubmit={handleSubmit} noValidate>
    <fieldset><legend>Datos personales</legend><div className="contact-form-grid"><Field label="Nombre y apellido" name="name" value={values.name} update={update} error={errors.name} autoComplete="name" required /><Field label="Correo electrónico" name="email" type="email" value={values.email} update={update} error={errors.email} autoComplete="email" required /><Field label="Teléfono / WhatsApp" name="phone" type="tel" value={values.phone} update={update} error={errors.phone} autoComplete="tel" required /></div></fieldset>
    <fieldset><legend>Información sobre el servicio</legend><div className="contact-form-grid"><Field label="¿Qué te gustaría fotografiar?" name="eventType" value={values.eventType} update={update} error={errors.eventType} select options={contactEventTypes} required />{detailed && showEventDetails && <Field label="Fecha prevista" name="eventDate" type="date" value={values.eventDate} update={update} error={errors.eventDate} />}{detailed && showEventDetails && <Field label="Lugar del evento" name="location" value={values.location} update={update} error={errors.location} autoComplete="address-level2" />}{detailed && (isWeddingOrXv || isBaptism || isFirstBirthday) && <Field label="Cantidad aproximada de invitados" name="guestCount" value={values.guestCount} update={update} error={errors.guestCount} />}{detailed && (isWeddingOrXv || isFirstBirthday) && <Field label="Horario o duración estimada" name="duration" value={values.duration} update={update} error={errors.duration} />}{detailed && isFirstBirthday && <Field label="¿Sesión o celebración?" name="sessionType" value={values.sessionType} update={update} error={errors.sessionType} select options={["Sesión fotográfica", "Celebración"]} />}{detailed && isCollaboration && <Field label="Empresa o emprendimiento" name="company" value={values.company} update={update} error={errors.company} autoComplete="organization" />}{detailed && <Field label="¿Cómo llegaste a mí?" name="source" value={values.source} update={update} error={errors.source} select options={contactSources} />}</div></fieldset>
    <label className="contact-form-message-label">Contame un poco más<textarea name="message" value={values.message} onChange={(event) => update("message", event.target.value)} rows={detailed ? 7 : 5} required aria-invalid={Boolean(errors.message)} />{errors.message && <span className="contact-form-error">{errors.message}</span>}</label><label className="contact-form-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => update("website", event.target.value)} /></label><div className="contact-form-actions"><button type="submit" disabled={status.type === "loading"}>{status.type === "loading" ? "Enviando…" : "Enviar consulta"} <span aria-hidden="true">↗</span></button><p className={`contact-form-status contact-form-status-${status.type}`} aria-live="polite">{status.message}</p></div>{detailed && <p className="contact-form-privacy">Tus datos se utilizarán únicamente para responder esta consulta. No almacenamos tus datos en una base de datos.</p>}
  </form>;
}

type FieldProps = { label: string; name: keyof ContactFormData; value: string; update: (field: keyof ContactFormData, value: string) => void; error?: string; type?: string; autoComplete?: string; required?: boolean; select?: boolean; options?: readonly string[] };
function Field({ label, name, value, update, error, type = "text", autoComplete, required, select, options = [] }: FieldProps) {
  return <label>{label}{select ? <select name={name} value={value} onChange={(event) => update(name, event.target.value)} required={required} aria-invalid={Boolean(error)}><option value="">Seleccionar</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select> : <input name={name} type={type} value={value} onChange={(event) => update(name, event.target.value)} autoComplete={autoComplete} required={required} aria-invalid={Boolean(error)} />}{error && <span className="contact-form-error">{error}</span>}</label>;
}
