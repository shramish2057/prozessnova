"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", company: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="py-12 text-center">
        <h3 className="text-xl font-bold text-ink mb-2">Nachricht gesendet</h3>
        <p className="text-sm text-ink-muted">
          Vielen Dank für Ihre Nachricht. Wir melden uns innerhalb von 24 Stunden bei Ihnen.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-widest text-ink-faint mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 text-sm border border-border rounded bg-white placeholder:text-ink-faint transition-colors"
            placeholder="Max Mustermann"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-xs font-semibold uppercase tracking-widest text-ink-faint mb-2">
            Unternehmen
          </label>
          <input
            type="text"
            id="company"
            name="company"
            required
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 text-sm border border-border rounded bg-white placeholder:text-ink-faint transition-colors"
            placeholder="Firma GmbH"
          />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-ink-faint mb-2">
          E-Mail
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 text-sm border border-border rounded bg-white placeholder:text-ink-faint transition-colors"
          placeholder="max@firma.de"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-widest text-ink-faint mb-2">
          Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 text-sm border border-border rounded bg-white placeholder:text-ink-faint transition-colors resize-none"
          placeholder="Beschreiben Sie kurz Ihr Anliegen..."
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Fehler beim Senden. Bitte versuchen Sie es erneut.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full text-sm font-medium bg-ink text-white px-8 py-3.5 rounded hover:bg-ink/90 transition-colors disabled:opacity-50"
      >
        {status === "loading" ? "Wird gesendet..." : "Nachricht senden"}
      </button>
    </form>
  );
}
