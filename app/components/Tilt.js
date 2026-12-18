"use client";

import { useRef } from "react";

/** Card that tilts toward the pointer in 3D. Children using translateZ pop out. */
export default function Tilt({ className = "", max = 9, children }) {
  const ref = useRef(null);

  const move = (e) => {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${-py * max}deg) rotateY(${px * max * 1.2}deg)`;
  };
  const leave = () => {
    ref.current.style.transform = "perspective(1100px) rotateX(0) rotateY(0)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`preserve-3d transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
