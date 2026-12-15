"use client";

import { useState, type FormEvent } from "react";
import { contactEventTypes, validateContactForm, type ContactFormData } from "@/lib/contact";

const initialValues: ContactFormData = { name: "", email: "", phone: "", eventType: "", eventDate: "", location: "", message: "", website: "" };

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ type: "idle" | "loading" | "success" | "error"; message: string }>({ type: "idle", message: "" });
  const update = (field: keyof ContactFormData, value: string) => setValues((current) => ({ ...current, [field]: value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateContactForm(values);
    setErrors(validation.errors);
    if (!validation.valid) { setStatus({ type: "error", message: "Revisá los campos marcados." }); return; }
    setStatus({ type: "loading", message: "Enviando consulta…" });
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const result = await response.json() as { ok: boolean; message?: string; errors?: Record<string, string> };
      if (!response.ok) { setErrors(result.errors ?? {}); setStatus({ type: "error", message: result.message ?? "No pudimos enviar la consulta." }); return; }
      setValues(initialValues); setErrors({}); setStatus({ type: "success", message: result.message ?? "Consulta enviada." });
    } catch { setStatus({ type: "error", message: "No pudimos conectar con el servicio. Probá nuevamente." }); }
  }

  return <form className="contact-form" onSubmit={handleSubmit} noValidate>
    <div className="contact-form-grid"><label>Nombre<input name="name" value={values.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" required aria-invalid={Boolean(errors.name)} />{errors.name && <span className="contact-form-error">{errors.name}</span>}</label><label>Email<input name="email" type="email" value={values.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" required aria-invalid={Boolean(errors.email)} />{errors.email && <span className="contact-form-error">{errors.email}</span>}</label><label>Teléfono <span>(opcional)</span><input name="phone" type="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} autoComplete="tel" aria-invalid={Boolean(errors.phone)} />{errors.phone && <span className="contact-form-error">{errors.phone}</span>}</label><label>Tipo de evento<select name="eventType" value={values.eventType} onChange={(event) => update("eventType", event.target.value)} required aria-invalid={Boolean(errors.eventType)}><option value="">Seleccionar</option>{contactEventTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select>{errors.eventType && <span className="contact-form-error">{errors.eventType}</span>}</label><label>Fecha <span>(opcional)</span><input name="eventDate" type="date" value={values.eventDate} onChange={(event) => update("eventDate", event.target.value)} /></label><label>Lugar <span>(opcional)</span><input name="location" value={values.location} onChange={(event) => update("location", event.target.value)} autoComplete="address-level2" aria-invalid={Boolean(errors.location)} />{errors.location && <span className="contact-form-error">{errors.location}</span>}</label></div><label>Contame sobre tu historia<textarea name="message" value={values.message} onChange={(event) => update("message", event.target.value)} rows={5} required aria-invalid={Boolean(errors.message)} />{errors.message && <span className="contact-form-error">{errors.message}</span>}</label><label className="contact-form-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => update("website", event.target.value)} /></label><div className="contact-form-actions"><button type="submit" disabled={status.type === "loading"}>{status.type === "loading" ? "Enviando…" : "Enviar consulta"} <span aria-hidden="true">↗</span></button><p className={`contact-form-status contact-form-status-${status.type}`} aria-live="polite">{status.message}</p></div>
  </form>;
}
