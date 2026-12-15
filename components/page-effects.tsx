"use client";

import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./brand";

export function PageEffects() {
  const bar = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"loading" | "opening" | "done">("loading");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let frame = 0;
    const surfaces = document.querySelectorAll<HTMLElement>("main, .site-header, .site-footer, .whatsapp-float");
    surfaces.forEach((element) => { element.inert = true; });
    document.body.classList.add("page-is-loading");
    const finish = () => {
      setPhase("done");
      document.body.classList.remove("page-is-loading");
      surfaces.forEach((element) => { element.inert = false; });
    };
    if (reduced) {
      finish();
      document.body.classList.add("page-is-ready");
    } else {
      timers.push(window.setTimeout(() => {
        setPhase("opening");
        document.body.classList.add("page-is-ready");
        timers.push(window.setTimeout(finish, 750));
      }, 450));
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        } else {
          entry.target.classList.add("reveal-ready");
        }
      });
    }, { threshold: 0, rootMargin: "0px 0px -16px 0px" });
    if (!reduced) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        observer.observe(element);
      });
    }
    const progress = () => {
      const length = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = length > 0 ? Math.max(0, Math.min(1, window.scrollY / length)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${ratio})`;
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(progress); };
    // Let the browser drive the bar without a scroll handler where supported.
    if (!CSS.supports("animation-timeline: scroll(root block)")) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      progress();
    }
    return () => {
      timers.forEach(window.clearTimeout);
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
      document.body.classList.remove("page-is-loading", "page-is-ready");
      surfaces.forEach((element) => { element.inert = false; });
      document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.remove("reveal-ready", "is-visible"));
    };
  }, []);

  return (
    <>
      <div className="reading-progress" ref={bar} aria-hidden="true" />
      {phase !== "done" && (
        <div className={"page-loader" + (phase === "opening" ? " is-opening" : "")} aria-hidden="true">
          <div className="curtain curtain-left" /><div className="curtain curtain-right" />
          <div className="loader-inner"><BrandMark /><span className="loader-name">orbit<span>/</span>labs</span><div className="loader-line"><i /></div></div>
        </div>
      )}
    </>
  );
}
