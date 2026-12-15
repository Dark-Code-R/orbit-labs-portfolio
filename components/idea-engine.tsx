"use client";

import { useState } from "react";
import {
  Backpack, BellRing, CalendarCheck2, CheckCheck, ClipboardCheck, Headphones,
  Package, ReceiptText, Shirt, ShoppingCart, Truck, Wallet, type LucideIcon,
} from "lucide-react";
import styles from "./idea-engine.module.css";

type Sample = {
  choice: string;
  icon: LucideIcon;
  title: string;
  detail: string;
  progress?: number;
};

const demos = {
  agenda: {
    prompt: "Elige una hora para el viernes",
    samples: ["10:00", "15:30", "17:00"].map(time => ({
      choice: time, icon: CalendarCheck2,
      title: `Cita confirmada · ${time}`,
      detail: "El turno queda ocupado. El jueves se enviará el recordatorio.",
    })),
  },
  whatsapp: {
    prompt: "¿Cuánto quiere gastar en un regalo?",
    samples: [
      { choice: "Bs 80", icon: Shirt, title: "Polera de algodón · Bs 75", detail: "Te recomiendo esta polera. ¿Te muestro los colores disponibles?" },
      { choice: "Bs 100", icon: Headphones, title: "Audífonos · Bs 95", detail: "Estos audífonos vienen con estuche de regalo. ¿Te los reservo?" },
      { choice: "Bs 150", icon: Backpack, title: "Mochila urbana · Bs 140", detail: "Esta mochila tiene espacio para una laptop. ¿La prefieres en azul o negro?" },
    ],
  },
  cobros: {
    prompt: "Venta de Bs 350. ¿Cuánto pagó el cliente?",
    samples: [100, 200, 350].map(paid => ({
      choice: `Bs ${paid}`, icon: paid === 350 ? CheckCheck : Wallet,
      title: paid === 350 ? "Cuenta saldada" : `Quedan Bs ${350 - paid} por cobrar`,
      detail: paid === 350 ? "Recibo listo. El aviso de cobro se canceló." : "El viernes recibirás un aviso para cobrar el saldo.",
      progress: paid / 350,
    })),
  },
  pedidos: {
    prompt: "Sigue un pedido de dos lámparas",
    samples: [
      { choice: "Tienda", icon: ShoppingCart, title: "Pedido #1048 recibido", detail: "El cliente elige dos lámparas y deja su dirección. Caja recibe el total." },
      { choice: "Caja", icon: ReceiptText, title: "Pago confirmado", detail: "Se genera el recibo y se avisa al equipo que prepara el paquete." },
      { choice: "Envíos", icon: Truck, title: "Pedido #1048 en camino", detail: "El repartidor recibe la dirección y el cliente recibe el aviso de envío." },
    ],
  },
  stock: {
    prompt: "Tienes 6 cajas de café. ¿Cuántas vendiste?",
    samples: [1, 4, 5].map(sold => ({
      choice: `${sold}`, icon: sold < 4 ? Package : BellRing,
      title: sold === 5 ? "Queda 1 caja" : `Quedan ${6 - sold} cajas`,
      detail: sold < 4 ? "Venta registrada. Aún tienes más de 2 cajas." : "Quedan 2 cajas o menos. Es hora de pedir más café.",
      progress: (6 - sold) / 6,
    })),
  },
};

export function IdeaEngine({ topic }: { topic: keyof typeof demos }) {
  const [choice, setChoice] = useState(topic === "pedidos" ? 0 : 1);
  const { prompt, samples } = demos[topic];
  const { title, detail, icon: Icon, progress }: Sample = samples[choice];

  return (
    <div className={styles.example}>
      <p><span className={styles.demoLabel}>Ejemplo</span>{prompt}</p>
      <div className={styles.choices} role="group" aria-label={prompt}>
        {samples.map((sample, index) => (
          <button key={sample.choice} type="button" aria-pressed={choice === index} onClick={() => setChoice(index)}>
            {sample.choice}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className={styles.result} key={choice}>
          <span className={styles.symbol}><Icon size={21} aria-hidden="true" /></span>
          <div>
            <strong>{title}</strong>
            <p>{detail}</p>
            {progress !== undefined && (
              <div className={styles.meter} aria-hidden="true"><span style={{ width: progress * 100 + "%" }} /></div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
