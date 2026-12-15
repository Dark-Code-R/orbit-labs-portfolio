"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./brand";

const links = [
  ["Proyectos", "#proyectos"],
  ["Servicios", "#servicios"],
  ["Proceso", "#proceso"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus({ preventScroll: true });
      }
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    };
    const desktop = window.matchMedia("(min-width: 761px)");
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", escape);
    window.addEventListener("pointerdown", outside);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header"
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onClick={(event) => { if (event.target instanceof Element && event.target.closest("a")) setOpen(false); }}
    >
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Principal">
          {links.map(([title, href]) => <a key={href} href={href}>{title}</a>)}
        </nav>
        <a className="header-cta" href="#contacto">Cotizar <ArrowUpRight size={16} /></a>
        <button ref={toggle} type="button" className="menu-toggle icon-button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <nav className={"mobile-nav" + (open ? " is-open" : "")} id="mobile-nav" aria-label="Principal móvil" inert={!open}>
        {links.map(([title, href]) => <a key={href} href={href}>{title}<ArrowUpRight size={18} /></a>)}
        <a href="#contacto">Cotizar mi idea<ArrowUpRight size={18} /></a>
      </nav>
    </header>
  );
}
