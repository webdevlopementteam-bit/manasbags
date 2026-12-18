export function LogoMark({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points="50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5" fill="#E3A33B" />
      <polygon points="50,3 91,26.5 50,50 9,26.5" fill="#F0BD5E" />
      <polygon points="91,26.5 91,73.5 50,97 50,50" fill="#C4861F" />
      <polygon points="50,22 74,36 74,64 50,78 26,64 26,36" fill="#B3202A" />
      <circle cx="50" cy="37" r="5" fill="#fff" />
      <path d="M34 66 V44 L50 58 L66 44 V66" fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark />
      <span className="leading-none">
        <span className={`block text-lg font-extrabold uppercase tracking-[0.14em] ${light ? "text-white" : "text-ink"}`}>
          Manas <span className={light ? "text-amber" : "text-brand"}>Bags</span>
        </span>
        <span className="mt-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-amber-deep">
          Bags &amp; Corporate Gifts
        </span>
      </span>
    </span>
  );
}
