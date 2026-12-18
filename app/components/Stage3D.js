"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * A 3D turntable: product cut-outs orbit an elliptical stage. Items in front
 * are larger, sharper and higher in z-order. Drag to spin; hover pauses.
 */
export default function Stage3D({ items }) {
  const wrap = useRef(null);
  const nodes = useRef([]);
  const angle = useRef(0);
  const drag = useRef(null);
  const paused = useRef(false);
  const [front, setFront] = useState(0);

  useEffect(() => {
    const n = items.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = wrap.current.offsetWidth;
    const ro = new ResizeObserver(([e]) => (width = e.contentRect.width));
    ro.observe(wrap.current);

    let raf;
    let last = performance.now();
    let lastFront = -1;

    const frame = (t) => {
      const dt = Math.min(64, t - last);
      last = t;
      if (!drag.current && !paused.current && !reduce) angle.current -= dt * 0.00022;

      const R = width * 0.36;
      let best = -2;
      let bestI = 0;
      for (let i = 0; i < n; i++) {
        const el = nodes.current[i];
        if (!el) continue;
        const th = angle.current + (i * Math.PI * 2) / n;
        const z = Math.cos(th); // -1 back … 1 front
        const depth = (z + 1) / 2;
        const x = Math.sin(th) * R;
        const y = -(1 - depth) * width * 0.13;
        const s = 0.42 + depth * 0.58;
        el.style.transform = `translate(-50%, 0) translate3d(${x}px, ${y}px, 0) scale(${s})`;
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.opacity = String(0.25 + depth * 0.75);
        el.style.filter = depth < 0.5 ? `blur(${(0.5 - depth) * 3}px)` : "none";
        if (z > best) {
          best = z;
          bestI = i;
        }
      }
      if (bestI !== lastFront) {
        lastFront = bestI;
        setFront(bestI);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [items.length]);

  const onDown = (e) => {
    drag.current = { x: e.clientX, a: angle.current };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (!drag.current) return;
    angle.current = drag.current.a + (e.clientX - drag.current.x) * 0.006;
  };
  const onUp = () => (drag.current = null);

  const active = items[front];

  return (
    <div className="relative select-none">
      <div
        ref={wrap}
        className="relative aspect-[1/0.92] w-full cursor-grab touch-pan-y active:cursor-grabbing"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={() => (paused.current = true)}
        onPointerLeave={() => {
          paused.current = false;
          onUp();
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Manas Bags product turntable. Drag to rotate."
      >
        {/* stage floor: concentric rings seen in perspective */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[6%] h-[46%] [perspective:900px]">
          <div className="absolute inset-0 [transform:rotateX(74deg)] preserve-3d">
            <div className="absolute inset-0 rounded-full border-2 border-amber/70" />
            <div className="absolute inset-[9%] animate-spin-slow rounded-full border border-dashed border-brand/40" />
            <div className="absolute inset-[22%] rounded-full border border-line" />
            <div className="absolute inset-[34%] rounded-full border-2 border-amber/40" />
          </div>
        </div>

        {items.map((it, i) => (
          <div
            key={it.src}
            ref={(el) => (nodes.current[i] = el)}
            className="absolute bottom-[22%] left-1/2 w-[46%] origin-bottom will-change-transform"
          >
            <div className="relative pb-3">
              <Image
                src={it.src}
                alt={it.alt}
                width={it.w}
                height={it.h}
                draggable={false}
                preload={i < 3}
                sizes="(min-width: 1024px) 300px, 45vw"
                className="relative z-10 mx-auto h-auto max-h-[240px] w-auto max-w-full origin-bottom object-contain"
                style={it.boost ? { transform: `scale(${it.boost})` } : undefined}
              />
              <span className="contact-shadow" />
            </div>
          </div>
        ))}
      </div>

      {/* caption for the product in front */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center" aria-live="polite">
        <div className="flex items-center gap-3 rounded-full border border-line bg-white px-5 py-2.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)]">
          <span className="h-2 w-2 rounded-full bg-brand" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">{active.category}</span>
          <span className="text-sm font-semibold text-ink">{active.name}</span>
        </div>
      </div>
    </div>
  );
}
