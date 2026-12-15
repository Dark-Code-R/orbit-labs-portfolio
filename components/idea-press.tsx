"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, CalendarDays, MessageCircle, ShoppingBag } from "lucide-react";
import { PanelTabs } from "./panel-tabs";
import { QuoteLink } from "./quote-link";
import styles from "./idea-press.module.css";

const ideas = [
  {
    label: "Vender", icon: ShoppingBag, channel: "Tienda en línea",
    title: "Pedido recibido", detail: "Una lámpara de mesa, lista para retirar.",
    cta: "Quiero mi tienda", quote: "Quiero una tienda donde mis clientes puedan elegir y hacer pedidos desde su celular.",
  },
  {
    label: "Reservar", icon: CalendarDays, channel: "Agenda de citas",
    title: "Cita confirmada", detail: "Corte de pelo. Viernes a las 15:30.",
    cta: "Quiero mi agenda", quote: "Quiero que mis clientes puedan elegir un horario y reservar desde su celular.",
  },
  {
    label: "Atender", icon: MessageCircle, channel: "Asistente con IA",
    title: "Duda resuelta", detail: "«Sí, esa mochila también viene en azul».",
    cta: "Quiero mi asistente", quote: "Quiero un asistente de IA que conozca mi catálogo y responda a mis clientes.",
  },
] as const;

export function IdeaPress() {
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const outlet = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!outlet.current || !("IntersectionObserver" in window)) {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(outlet.current);
    return () => observer.disconnect();
  }, []);

  function chooseIdea(index: number) {
    setRevealed(true);
    setActive(index);
  }

  return (
    <section className={styles.press} aria-labelledby={`${id}-heading`} data-revealed={revealed}>
      <div className={styles.controls}>
        <h2 id={`${id}-heading`}>Imprime tu idea</h2>
        <PanelTabs id={id} label="¿Qué te gustaría hacer?" items={ideas} active={active} onChange={chooseIdea} className={styles.tabs} />
      </div>
      <div className={styles.scene}>
        <Image src="/estudio/imprenta-orbit.webp" alt="" width={1080} height={832} priority unoptimized className={styles.machine} />
        <div className={styles.outlet} ref={outlet}>
          {ideas.map((idea, index) => (
            <div
              key={idea.label}
              className={styles.panel}
              role="tabpanel"
              id={`${id}-panel-${index}`}
              aria-labelledby={`${id}-tab-${index}`}
              aria-hidden={active !== index}
              inert={active !== index}
            >
              <div className={styles.ticket}>
                <span className={styles.channel}>{idea.channel}</span>
                <h3>{idea.title}</h3>
                <p>{idea.detail}</p>
                <QuoteLink className={styles.quote} idea={idea.quote}>{idea.cta}<ArrowUpRight size={15} aria-hidden="true" /></QuoteLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
