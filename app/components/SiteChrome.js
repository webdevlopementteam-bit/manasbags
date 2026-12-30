import Logo from "./Logo";
import { Icon, icons } from "./Icons";
import { ADDRESS_LINES, EMAIL, MAP_LINK, PHONE_DISPLAY, PHONE_TEL, TEAM, whatsappLink } from "../lib/contact";
import { cityLinks } from "../lib/cities";

export function TopBar() {
  return (
    <div className="border-b border-line">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2.5 text-xs sm:px-8">
        <p className="flex items-center gap-2 font-medium text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          Ready stock · Bulk orders from 100 pieces · Custom branding available
        </p>
        <a href={`tel:${PHONE_TEL}`} className="hidden shrink-0 font-bold text-ink hover:text-brand sm:block">
          {PHONE_DISPLAY}
        </a>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      {/* brand stripe: red + amber, echoing the logo */}
      <div className="flex h-1.5" aria-hidden="true">
        <span className="flex-[3] bg-brand" />
        <span className="flex-1 bg-amber" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
            Premium bags and corporate gifts for businesses, retailers and teams. Ready stock, bulk supply and
            custom branding — all under one roof.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d mt-8 inline-flex items-center gap-3 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white"
          >
            Chat on WhatsApp <Icon d={icons.arrow} className="h-4 w-4" />
          </a>
        </div>
        <div className="lg:col-span-2">
          <p className="eyebrow !text-amber">Collections</p>
          <ul className="mt-5 space-y-3 text-sm text-white/65">
            {["Laptop Bags", "Travel Bags", "Backpacks", "Gym Bags", "Corporate Gifts"].map((l) => (
              <li key={l}>
                <a href={l === "Corporate Gifts" ? "/#corporate" : "/#collections"} className="transition hover:text-amber">{l}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow !text-amber">Head Office</p>
          <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="group mt-5 flex items-start gap-3 text-sm text-white/65 transition hover:text-amber">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-amber transition group-hover:border-amber">
              <Icon d={icons.pin} className="h-4 w-4" />
            </span>
            <address className="not-italic leading-relaxed">
              <span className="block font-semibold text-white">Manas Bags</span>
              {ADDRESS_LINES.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
              <span className="mt-2 block text-xs font-bold uppercase tracking-[0.18em] text-amber">Get directions →</span>
            </address>
          </a>
          <a href={`mailto:${EMAIL}`} className="group mt-4 flex items-center gap-3 text-sm text-white/65 transition hover:text-amber">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-amber transition group-hover:border-amber">
              <Icon d={icons.mail} className="h-4 w-4" />
            </span>
            <span className="break-all">{EMAIL}</span>
          </a>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow !text-amber">Call Us</p>
          <ul className="mt-5 space-y-4 text-sm">
            {TEAM.map((t) => (
              <li key={t.name}>
                <a href={`tel:${t.tel}`} className="group flex items-center gap-3 text-white/65 transition hover:text-amber">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-amber transition group-hover:border-amber">
                    <Icon d={icons.phone} className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{t.name}</span>
                    <span className="block">{t.display}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* cities we supply */}
      <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:gap-8">
          <p className="eyebrow shrink-0 !text-amber">Cities we supply</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/65">
            {cityLinks.map((c) => (
              <li key={c.slug}>
                <a href={`/${c.slug}/`} className="transition hover:text-amber">Bag supplier in {c.city}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-white/45 sm:flex-row sm:justify-between sm:px-8">
          <p>© Manas Bags. All rights reserved.</p>
          <p>Ready stock · Bulk orders from 100 pieces · Custom branding</p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Manas Bags on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_0_#128C4B] transition hover:-translate-y-0.5"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
      </svg>
    </a>
  );
}
