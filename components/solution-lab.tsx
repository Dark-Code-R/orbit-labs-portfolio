"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BoxesIcon, CalendarDaysIcon, MessageCircleMoreIcon, ShoppingBagIcon, WalletIcon } from "@animateicons/react/lucide";
import { IdeaEngine } from "./idea-engine";
import { ServicesCarousel } from "./services-carousel";
import { QuoteLink } from "./quote-link";
import styles from "./idea-engine.module.css";

const examples = [
  {
    id: "agenda", label: "Anoto mis citas en papel", short: "Agenda", icon: CalendarDaysIcon,
    title: "Tu agenda en el celular",
    solution: "Creamos una web o app donde tus clientes eligen un horario libre. Cada cita se guarda en tu agenda y el cliente recibe un recordatorio.",
    action: "Quiero mi agenda digital",
    quote: "Quiero pasar mi agenda de papel a una web o app donde mis clientes puedan reservar horarios y recibir recordatorios.",
  },
  {
    id: "whatsapp", label: "Respondo lo mismo por WhatsApp", short: "WhatsApp", icon: MessageCircleMoreIcon,
    title: "Un chatbot que vende por WhatsApp",
    solution: "Lo conectamos a tu catálogo. La IA recomienda productos, muestra tus precios y toma pedidos a cualquier hora.",
    action: "Quiero un chatbot para mi tienda",
    quote: "Quiero un chatbot de WhatsApp con IA que recomiende productos de mi catálogo, informe precios y tome pedidos.",
  },
  {
    id: "cobros", label: "No sé cuánto me debe cada cliente", short: "Cobros", icon: WalletIcon,
    title: "Tus cobros al día",
    solution: "Te creamos una app para tus ventas a crédito. Con cada pago, actualiza el saldo y te avisa cuándo cobrar la próxima cuota.",
    action: "Quiero organizar mis cobros",
    quote: "Quiero una app para registrar ventas a crédito, consultar cuánto debe cada cliente y recibir avisos de vencimiento.",
  },
  {
    id: "pedidos", label: "Paso los pedidos del chat a Excel", short: "Pedidos", icon: ShoppingBagIcon,
    title: "Una tienda que organiza tus pedidos",
    solution: "Creamos una tienda web que envía el total a caja y la lista de productos con la dirección al equipo de reparto.",
    action: "Quiero automatizar mis pedidos",
    quote: "Quiero una tienda web que envíe los datos de cada pedido a caja y al equipo de envíos sin copiarlos a mano.",
  },
  {
    id: "stock", label: "Me quedo sin stock sin darme cuenta", short: "Stock", icon: BoxesIcon,
    title: "Un inventario que te avisa a tiempo",
    solution: "Conectamos tu caja con una app que descuenta cada venta del inventario y te avisa cuándo reponer.",
    action: "Quiero controlar mi inventario",
    quote: "Quiero conectar mis ventas con el inventario y recibir un aviso antes de que se agoten mis productos.",
  },
] as const;

export function SolutionLab() {
  const id = useId();
  const [active, setActive] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    function showExample() {
      const index = examples.findIndex(item => window.location.hash === "#ejemplo-" + item.id);
      if (index < 0) return;
      setActive(index);
      document.getElementById("servicios")?.scrollIntoView({ behavior: "instant" });
    }
    showExample();
    window.addEventListener("hashchange", showExample);
    return () => window.removeEventListener("hashchange", showExample);
  }, []);

  return (
    <section id="servicios" className={styles.section} aria-labelledby="services-title">
      <div className={`wrap section-space ${styles.layout}`} id="laboratorio">
        <div data-reveal>
          <h2 id="services-title">¿Te pasa <em>esto?</em></h2>
          <ServicesCarousel items={examples} id={id} active={active} onChange={setActive} />
        </div>
        <div className={styles.stage} data-reveal
          onTouchStart={event => {
            const touch = event.touches[0];
            start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchCancel={() => { start.current = null; }}
          onTouchEnd={event => {
            if (start.current === null) return;
            const dx = event.changedTouches[0].clientX - start.current.x;
            const dy = event.changedTouches[0].clientY - start.current.y;
            if (Math.abs(dx) > Math.max(60, Math.abs(dy) * 1.3)) {
              setActive((active + (dx < 0 ? 1 : -1) + examples.length) % examples.length);
            }
            start.current = null;
          }}>
          {examples.map((example, index) => (
            <div key={example.id} role="tabpanel" hidden={active !== index}
              id={id + "-panel-" + index} aria-labelledby={id + "-tab-" + index}>
              {active === index && (
                <>
                  <p className={styles.problem}>«{example.label}»</p>
                  <h3>{example.title}</h3>
                  <p className={styles.solution}>{example.solution}</p>
                  <IdeaEngine topic={example.id} />
                  <QuoteLink className={styles.quote} idea={example.quote}>
                    {example.action} <ArrowUpRight size={17} aria-hidden="true" />
                  </QuoteLink>
                </>
              )}
            </div>
          ))}
        </div>
        <QuoteLink idea="" className={styles.other}>Tengo otra idea <ArrowUpRight size={16} aria-hidden="true" /></QuoteLink>
      </div>
    </section>
  );
}
