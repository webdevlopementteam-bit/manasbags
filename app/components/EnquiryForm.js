"use client";

import { useState } from "react";
import { WHATSAPP_NUMBER } from "../lib/contact";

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

export default function EnquiryForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const lines = [
      "Hello Manas Bags, I'd like a quote.",
      "",
      `Name: ${d.name}`,
      d.company && `Company: ${d.company}`,
      `Phone: ${d.phone}`,
      `Product: ${d.category}`,
      d.quantity && `Quantity: ${d.quantity}`,
      d.branding === "on" && "Custom branding: Yes",
      d.message && `Details: ${d.message}`,
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Name *</span>
        <input name="name" required autoComplete="name" placeholder="Your full name" className={field} />
      </label>
      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Company</span>
        <input name="company" autoComplete="organization" placeholder="Company / store name" className={field} />
      </label>
      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Phone *</span>
        <input
          name="phone"
          required
          type="tel"
          autoComplete="tel"
          placeholder="+91"
          className={field}
        />
      </label>
      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Quantity</span>
        <input name="quantity" inputMode="numeric" placeholder="e.g. 250 pieces" className={field} />
      </label>
      <label className="block sm:col-span-2">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Interested in *</span>
        <select name="category" required defaultValue="" className={`${field} cursor-pointer`}>
          <option value="" disabled>
            Choose a category
          </option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Requirement</span>
        <textarea
          name="message"
          rows={3}
          placeholder="Colours, budget per piece, delivery date…"
          className={`${field} resize-none`}
        />
      </label>
      <label className="flex cursor-pointer items-center gap-3 sm:col-span-2">
        <input type="checkbox" name="branding" className="h-4 w-4 accent-brand" />
        <span className="text-sm text-ink/80">I need my logo / custom branding on the products</span>
      </label>

      <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-brand px-8 py-4 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          Send Enquiry on WhatsApp
          <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        </button>
        <p className="text-sm text-muted" aria-live="polite">
          {sent ? "WhatsApp opened — just hit send. We'll reply shortly." : "We'll get back to you quickly."}
        </p>
      </div>
    </form>
  );
}
