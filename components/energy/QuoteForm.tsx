"use client";

import { FormEvent, useState } from "react";
import { MessageCircle, ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "526182225975";

const PROJECT_TYPES = [
  "Instalación en mi hogar",
  "Instalación en mi negocio",
  "Instalación industrial",
  "Reparación de sistema solar",
  "Mantenimiento / limpieza",
  "Aún no lo sé, necesito asesoría",
];

const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-energy-lime/60 focus:outline-none focus:ring-2 focus:ring-energy-lime/20";

export function QuoteForm() {
  const [form, setForm] = useState({ name: "", phone: "", type: PROJECT_TYPES[0], city: "", message: "" });
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const name = form.name.trim();
    const digits = form.phone.replace(/\D/g, "");
    if (name.length < 2) return setError("Escribe tu nombre.");
    if (digits.length < 10) return setError("Escribe un teléfono válido de 10 dígitos.");
    setError("");

    const text = [
      "Hola, quiero una cotización con Axionix Energy.",
      `Nombre: ${name}`,
      `Teléfono: ${form.phone.trim()}`,
      `Proyecto: ${form.type}`,
      form.city.trim() && `Ciudad: ${form.city.trim()}`,
      form.message.trim() && `Detalles: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={field} placeholder="Nombre" value={form.name} onChange={set("name")} autoComplete="name" maxLength={80} />
        <input className={field} placeholder="Teléfono / WhatsApp" value={form.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" maxLength={20} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <select className={`${field} bg-energy-surface`} value={form.type} onChange={set("type")} aria-label="Tipo de proyecto">
          {PROJECT_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <input className={field} placeholder="Ciudad (ej. Durango)" value={form.city} onChange={set("city")} maxLength={60} />
      </div>
      <textarea
        className={`${field} resize-none`}
        rows={4}
        placeholder="Cuéntanos tu consumo aproximado o lo que necesitas (opcional)"
        value={form.message}
        onChange={set("message")}
        maxLength={600}
      />
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-energy-lime px-6 py-3.5 text-sm font-bold text-energy-bg shadow-[0_0_28px_rgba(99,255,53,0.3)] transition hover:brightness-110"
      >
        <MessageCircle className="h-4 w-4" />
        Cotizar por WhatsApp
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="text-center text-xs text-slate-500">Se abrirá WhatsApp con tu solicitud lista para enviar.</p>
    </form>
  );
}
