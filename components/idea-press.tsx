"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, CalendarDays, MessageCircle, Printer, ShoppingBag } from "lucide-react";
import { PanelTabs } from "./panel-tabs";
import { QuoteLink } from "./quote-link";
import styles from "./idea-press.module.css";

const ideas = [
  {
    label: "Vender", icon: ShoppingBag, sticker: "bag",
    examples: [
      {
        channel: "Tienda en línea", title: "Pedido recibido",
        detail: "Vendiste dos camisetas. Tu tienda ya actualizó el stock.",
        cta: "Quiero mi tienda", quote: "Quiero una tienda en línea que descuente del inventario cada producto vendido.",
      },
      {
        channel: "Menú digital", title: "Pedido en cocina",
        detail: "La mesa 5 pidió por QR. La comanda ya está en cocina.",
        cta: "Quiero mi menú QR", quote: "Quiero un menú QR que envíe los pedidos de cada mesa a cocina.",
      },
      {
        channel: "Ventas a crédito", title: "Cuota pagada",
        detail: "Cobraste la cuota. Tu cliente ya recibió el nuevo saldo.",
        cta: "Quiero controlar cobros", quote: "Quiero controlar las ventas a crédito y enviar el saldo a cada cliente después de un pago.",
      },
    ],
  },
  {
    label: "Reservar", icon: CalendarDays, sticker: "calendar",
    examples: [
      {
        channel: "Agenda de citas", title: "Cita confirmada",
        detail: "Corte de pelo el viernes a las 15:30. Recordatorio programado.",
        cta: "Quiero mi agenda", quote: "Quiero una agenda donde mis clientes puedan reservar un turno y recibir un recordatorio.",
      },
      {
        channel: "Restaurante", title: "Mesa reservada",
        detail: "Mesa para cuatro a las 20:00. Tu equipo ya ve la reserva.",
        cta: "Quiero recibir reservas", quote: "Quiero mostrar la disponibilidad de las mesas de mi restaurante y recibir reservas en línea.",
      },
      {
        channel: "Eventos", title: "Entradas listas",
        detail: "Pago confirmado. Tu cliente recibió dos entradas con QR.",
        cta: "Quiero vender entradas", quote: "Quiero vender entradas para eventos y enviar los accesos QR al confirmar el pago.",
      },
    ],
  },
  {
    label: "Atender", icon: MessageCircle, sticker: "chat",
    examples: [
      {
        channel: "IA en WhatsApp", title: "Duda resuelta",
        detail: "«Sí, queda una mochila azul. ¿Te la guardo para hoy?»",
        cta: "Quiero mi asistente", quote: "Quiero un asistente de IA en WhatsApp que conozca mi catálogo y consulte el stock.",
      },
      {
        channel: "Seguimiento", title: "Envío localizado",
        detail: "«Tu pedido llega de 14:00 a 16:00. Sigue la ruta aquí».",
        cta: "Quiero dar seguimiento", quote: "Quiero que mis clientes puedan consultar el estado de su envío por WhatsApp.",
      },
      {
        channel: "Asistente de IA", title: "Consulta atendida",
        detail: "La IA pidió las medidas del sofá. Ya puedes cotizarlo.",
        cta: "Quiero recibir consultas", quote: "Quiero que un asistente de IA reúna los datos que necesito para preparar una cotización.",
      },
    ],
  },
] as const;

export function IdeaPress() {
  const [active, setActive] = useState(0);
  const [sample, setSample] = useState(0);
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
    if (index !== active) {
      setActive(index);
      setSample(0);
    }
  }

  function nextExample() {
    setRevealed(true);
    setSample(previous => (previous + 1) % ideas[active].examples.length);
  }

  return (
    <section className={styles.press} aria-labelledby={`${id}-heading`} data-revealed={revealed}>
      <div className={styles.controls}>
        <h2 id={`${id}-heading`}>Imprime tu idea</h2>
        <PanelTabs id={id} label="¿Qué te gustaría hacer?" items={ideas} active={active} onChange={chooseIdea} className={styles.tabs} />
      </div>
      <div className={styles.scene}>
        <div className={styles.machine}>
          <div className={styles.mark} aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="3">
              <circle cx="20" cy="20" r="12" />
              <ellipse cx="20" cy="20" rx="19" ry="6" transform="rotate(-30 20 20)" />
            </svg>
            <span>orbit/<strong>labs</strong></span>
          </div>
          <div className={styles.indicator} key={`${active}-${sample}`} aria-hidden="true">
            <i /><i /><i /><i /><i />
          </div>
          <button type="button" className={styles.printButton} onClick={nextExample}
            aria-label={`Otra idea para ${ideas[active].label.toLowerCase()}`} aria-controls={`${id}-panel-${active}`}>
            <Printer aria-hidden="true" /> Otra idea
          </button>
        </div>
        <div className={styles.outlet} ref={outlet}>
          {ideas.map((idea, index) => {
            const example = idea.examples[index === active ? sample : 0];
            return (
              <div
                key={idea.label}
                className={styles.panel}
                role="tabpanel"
                id={`${id}-panel-${index}`}
                aria-labelledby={`${id}-tab-${index}`}
                aria-hidden={active !== index}
                inert={active !== index}
                aria-live="polite"
                aria-atomic="true"
              >
                <div key={example.title} className={styles.ticket}>
                  <div className={styles.channel}>{example.channel}<span className={styles.barcode} aria-hidden="true" /></div>
                  <h3>{example.title}</h3>
                  <p>{example.detail}</p>
                  <QuoteLink className={styles.quote} idea={example.quote}>
                    {example.cta}<ArrowUpRight size={17} aria-hidden="true" />
                  </QuoteLink>
                  <span className={styles.sticker} data-sticker={idea.sticker} aria-hidden="true" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
