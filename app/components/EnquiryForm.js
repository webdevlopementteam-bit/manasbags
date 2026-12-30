"use client";

import { useState } from "react";
import { WEB3FORMS_ACCESS_KEY, whatsappLink } from "../lib/contact";

const categories = [
  "Laptop Bags",
  "Travel Bags",
  "Backpacks",
  "Gym Bags",
  "Corporate Gift Sets",
  "Diaries & Planners",
  "Drinkware Sets",
  "Something else",
];

const field =
  "w-full border-0 border-b border-line bg-transparent px-0 py-3 text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-0 transition-colors";
const label = "text-xs font-semibold uppercase tracking-[0.2em] text-muted";

/**
 * Enquiry form that sends to Web3Forms (lands in the Manas Bags inbox).
 * `compact` drops the optional fields for the popup; `source` says where it was sent from.
 */
export default function EnquiryForm({ compact = false, source = "Contact section", onSent }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    if (d.botcheck) return; // honeypot filled → bot

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New bulk enquiry from ${d.name}${d.category ? ` (${d.category})` : ""}`,
          from_name: "Manas Bags Website",
          Name: d.name,
          Company: d.company || "",
          Phone: d.phone,
          Email: d.email || "",
          Product: d.category,
          Quantity: d.quantity || "",
          "Custom branding": d.branding === "on" ? "Yes" : "No",
          Requirement: d.message || "",
          Page: `${source} · ${window.location.pathname}`,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || "Failed");
      form.reset();
      setStatus("sent");
      onSent?.();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-4 py-6" role="status">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-[4px_4px_0_var(--color-amber)]">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className="font-display text-2xl font-bold text-ink">Thank you! Enquiry received.</p>
        <p className="text-muted">Our team will call you back shortly with designs and pricing.</p>
        {!compact && (
          <button type="button" onClick={() => setStatus("idle")} className="text-sm font-bold text-brand hover:underline">
            Send another enquiry
          </button>
        )}
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} className={`grid sm:grid-cols-2 ${compact ? "gap-x-5 gap-y-4" : "gap-6"}`}>
      {/* honeypot */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <label className="block">
        <span className={label}>Name *</span>
        <input name="name" required autoComplete="name" placeholder="Your full name" className={field} />
      </label>
      <label className="block">
        <span className={label}>Phone *</span>
        <input name="phone" required type="tel" autoComplete="tel" placeholder="+91" pattern="[0-9+\-\s()]{8,}" className={field} />
      </label>

      {!compact && (
        <>
          <label className="block">
            <span className={label}>Company</span>
            <input name="company" autoComplete="organization" placeholder="Company / store name" className={field} />
          </label>
          <label className="block">
            <span className={label}>Email</span>
            <input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} />
          </label>
        </>
      )}

      <label className="block">
        <span className={label}>Interested in *</span>
        <select name="category" required defaultValue="" className={`${field} cursor-pointer`}>
          <option value="" disabled>
            Choose a category
          </option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className={label}>Quantity</span>
        <input name="quantity" inputMode="numeric" placeholder="Min. 100 pieces" className={field} />
      </label>

      {!compact && (
        <>
          <label className="block sm:col-span-2">
            <span className={label}>Requirement</span>
            <textarea name="message" rows={3} placeholder="Colours, budget per piece, delivery date…" className={`${field} resize-none`} />
          </label>
          <label className="flex cursor-pointer items-center gap-3 sm:col-span-2">
            <input type="checkbox" name="branding" className="h-4 w-4 accent-brand" />
            <span className="text-sm text-ink/80">I need my logo / custom branding on the products</span>
          </label>
        </>
      )}

      <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={sending}
          className="btn-3d group inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-2xl bg-brand px-8 py-4 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? "Sending…" : compact ? "Get My Free Quote" : "Send Enquiry"}
          {!sending && (
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          )}
        </button>
        <p className="text-sm text-muted" aria-live="polite">
          {status === "error" ? (
            <span className="text-brand">
              Couldn&apos;t send right now.{" "}
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                WhatsApp us instead
              </a>
            </span>
          ) : (
            "We reply within a few hours."
          )}
        </p>
      </div>
    </form>
  );
}
