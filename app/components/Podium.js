/** A white 3D cylinder podium drawn with outlines (no gradients). */
export default function Podium({ className = "relative", accent = "amber" }) {
  const ring = accent === "brand" ? "border-brand/60" : "border-amber/70";
  return (
    <div className={`h-14 ${className}`} aria-hidden="true">
      {/* floor shadow */}
      <div className="absolute -bottom-3 left-[6%] right-[6%] h-6 rounded-[50%] bg-black/15 blur-md" />
      {/* bottom rim */}
      <div className="absolute inset-x-0 bottom-0 h-8 rounded-[50%] border border-line bg-white" />
      {/* body */}
      <div className="absolute inset-x-0 bottom-4 top-4 border-x border-line bg-white" />
      {/* accent band */}
      <div className={`absolute inset-x-0 bottom-2 h-8 rounded-[50%] border-b-2 ${ring}`} />
      {/* top face */}
      <div className="absolute inset-x-0 top-0 h-8 rounded-[50%] border border-line bg-white" />
    </div>
  );
}
