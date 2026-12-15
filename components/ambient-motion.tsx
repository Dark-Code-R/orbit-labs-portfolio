"use client";

import { useEffect, useRef } from "react";

export function AmbientMotion() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        ref.current?.style.setProperty("--glow-x", event.clientX + "px");
        ref.current?.style.setProperty("--glow-y", event.clientY + "px");
        frame = 0;
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); window.cancelAnimationFrame(frame); };
  }, []);
  return <div className="ambient-glow" ref={ref} aria-hidden="true" />;
}
