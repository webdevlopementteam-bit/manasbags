/** A real CSS 3D cube in the logo's colours, slowly rotating. */
const M = (
  <svg viewBox="0 0 100 100" className="h-1/2 w-1/2" aria-hidden="true">
    <circle cx="50" cy="22" r="9" fill="#fff" />
    <path d="M18 88 V42 L50 70 L82 42 V88" fill="none" stroke="#fff" strokeWidth="13" strokeLinejoin="round" />
  </svg>
);

export default function Cube3D({ size = 120 }) {
  const half = size / 2;
  const face = "absolute inset-0 flex items-center justify-center border border-white/40";
  return (
    <div className="[perspective:800px]" style={{ width: size, height: size }} aria-hidden="true">
      <div className="relative h-full w-full animate-cube preserve-3d" style={{ transform: "rotateX(-22deg) rotateY(-35deg)" }}>
        <div className={`${face} bg-brand`} style={{ transform: `translateZ(${half}px)` }}>{M}</div>
        <div className={`${face} bg-brand`} style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}>{M}</div>
        <div className={`${face} bg-amber`} style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}>{M}</div>
        <div className={`${face} bg-amber`} style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}>{M}</div>
        <div className={`${face} bg-[#f0bd5e]`} style={{ transform: `rotateX(90deg) translateZ(${half}px)` }} />
        <div className={`${face} bg-amber-deep`} style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }} />
      </div>
    </div>
  );
}
