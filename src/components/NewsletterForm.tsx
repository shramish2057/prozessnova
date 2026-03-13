"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="text-sm text-ink-muted">
        Vielen Dank! Sie erhalten in Kürze eine Bestätigung.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-[420px] mx-auto">
      <input
        type="email"
        required
        placeholder="Ihre E-Mail-Adresse"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 px-4 py-3 text-sm border border-border rounded bg-white placeholder:text-ink-faint transition-colors"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="text-sm font-medium bg-ink text-white px-6 py-3 rounded hover:bg-ink/90 transition-colors disabled:opacity-50"
      >
        {status === "loading" ? "Senden..." : "Eintragen"}
      </button>
      {status === "error" && (
        <p className="text-xs text-red-600 sm:absolute sm:mt-14">
          Fehler beim Senden. Bitte versuchen Sie es erneut.
        </p>
      )}
    </form>
  );
}
