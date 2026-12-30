"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import EnquiryForm from "./EnquiryForm";
import { PHONE_DISPLAY, PHONE_TEL } from "../lib/contact";

const FIRST_DELAY = 7000; // first appearance after the visitor arrives
const REPEAT_DELAY = 15000; // re-appears this long after each close
const MAX_SHOWS = 2; // never more than this many times per browser session
const DONE_KEY = "mb-enquiry-sent"; // once sent, stop showing for this browser session
const COUNT_KEY = "mb-popup-shows";

const shows = () => Number(sessionStorage.getItem(COUNT_KEY) || 0);
const blocked = () => sessionStorage.getItem(DONE_KEY) || shows() >= MAX_SHOWS;

export default function EnquiryPopup({ source = "Popup" }) {
  const ref = useRef(null);
  const timer = useRef(null);
  const [mounted, setMounted] = useState(false);

  const schedule = useCallback((ms) => {
    clearTimeout(timer.current);
    if (blocked()) return;
    timer.current = setTimeout(() => {
      const d = ref.current;
      if (!d || d.open || blocked()) return;
      sessionStorage.setItem(COUNT_KEY, String(shows() + 1));
      setMounted(true);
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    }, ms);
  }, []);

  useEffect(() => {
    schedule(FIRST_DELAY);
    return () => clearTimeout(timer.current);
  }, [schedule]);

  // fires for the close button, Esc and backdrop clicks alike
  const handleClose = () => {
    document.documentElement.style.overflow = "";
    schedule(REPEAT_DELAY);
  };

  const close = () => ref.current?.close();

  const handleSent = () => {
    sessionStorage.setItem(DONE_KEY, "1");
    clearTimeout(timer.current);
  };

  return (
    <dialog
      ref={ref}
      onClose={handleClose}
      onClick={(e) => e.target === ref.current && close()}
      aria-labelledby="popup-title"
      className="m-auto w-[calc(100%-2rem)] max-w-3xl overflow-visible bg-transparent p-0 backdrop:bg-ink/55 backdrop:backdrop-blur-sm open:animate-[popup-in_0.35s_ease-out]"
    >
      <div className="extrude extrude-red relative grid overflow-hidden rounded-[1.75rem] border-2 border-ink bg-white md:grid-cols-5">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-white text-ink transition hover:border-brand hover:bg-brand hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* visual side */}
        <div className="relative hidden flex-col justify-between border-r-2 border-ink bg-white p-7 md:col-span-2 md:flex">
          <div className="flex h-1.5 overflow-hidden rounded-full" aria-hidden="true">
            <span className="flex-[3] bg-brand" />
            <span className="flex-1 bg-amber" />
          </div>
          <div className="relative my-6 flex h-52 items-end justify-center">
            <span className="absolute bottom-1 h-6 w-[80%] rounded-[50%] bg-black/15 blur-md" aria-hidden="true" />
            <span className="absolute bottom-0 h-10 w-[88%] rounded-[50%] border-2 border-amber/70" aria-hidden="true" />
            {mounted && (
              <Image src="/bags/laptop-1.png" alt="" width={352} height={326} sizes="220px" className="relative mb-3 h-auto max-h-48 w-auto animate-float" />
            )}
          </div>
          <ul className="space-y-2.5 text-sm font-semibold text-ink">
            {["Minimum 100 pieces", "Your logo, mock-up first", "Delivered to your city"].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-amber" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* form side */}
        <div className="p-6 pt-8 sm:p-8 md:col-span-3">
          <p className="eyebrow">Free bulk quote</p>
          <h2 id="popup-title" className="mt-3 pr-12 font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
            Get pricing in a <span className="text-brand">few hours.</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Tell us what you need. Prefer to talk?{" "}
            <a href={`tel:${PHONE_TEL}`} className="font-bold text-ink hover:text-brand">{PHONE_DISPLAY}</a>
          </p>
          <div className="mt-5">
            <EnquiryForm compact source={source} onSent={handleSent} />
          </div>
        </div>
      </div>
    </dialog>
  );
}
