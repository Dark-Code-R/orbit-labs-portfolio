import { useEffect, useState } from "react";
import { CalendarDays, Check, CircleCheck, Coffee, Gift, Minus, Plus, RotateCcw, ShoppingCart, Sparkles } from "lucide-react";
import styles from "./orbit-demos.module.css";

export const ideas = [
  {
    label: "Tiendas", sprite: "bag", title: "Tienda en línea", Demo: Store,
    cta: "Quiero mi tienda", quote: "Quiero una tienda en línea donde mis clientes puedan elegir productos y hacer pedidos desde su celular.",
  },
  {
    label: "Asistente IA", sprite: "bot", title: "IA en WhatsApp", Demo: Assistant,
    cta: "Quiero mi asistente", quote: "Quiero un asistente de IA en WhatsApp que conozca mis productos y responda a mis clientes.",
  },
  {
    label: "Apps", sprite: "phone", title: "App para reservar", Demo: Schedule,
    cta: "Quiero mi app", quote: "Quiero una app donde mis clientes puedan elegir un horario y reservar una cita.",
  },
  {
    label: "Automatizar", sprite: "bolt", title: "Cobros automáticos", Demo: Payments,
    cta: "Quiero automatizar mis cobros", quote: "Quiero que al recibir un pago por QR se actualice el saldo del cliente y se envíe un comprobante.",
  },
  {
    label: "Sistemas", sprite: "screen", title: "Ventas e inventario", Demo: Inventory,
    cta: "Quiero mi sistema", quote: "Quiero un sistema que registre mis ventas, actualice el inventario y me avise cuando haya que reponer productos.",
  },
  {
    label: "A medida", sprite: "pad", title: "Un juego para tu marca", Demo: Gifts,
    cta: "Tengo una idea a medida", quote: "Quiero cotizar una experiencia interactiva a medida para mis clientes.",
  },
] as const;

function Store() {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  return (
    <div className={styles.card}>
      <div className={styles.product}>
        <span className={styles.bag} aria-hidden="true" />
        <div><strong>Bolso Solar</strong><p>Bs 120 por unidad</p></div>
      </div>
      <div className={styles.row}>
        <div className={styles.stepper}>
          <button aria-label="Quitar una unidad" disabled={quantity === 1} onClick={() => { setAdded(false); setQuantity(quantity - 1); }}><Minus size={16} /></button>
          <span>{quantity}</span>
          <button aria-label="Añadir una unidad" disabled={quantity === 9} onClick={() => { setAdded(false); setQuantity(quantity + 1); }}><Plus size={16} /></button>
        </div>
        <strong aria-live="polite">Bs {120 * quantity}</strong>
      </div>
      <button className={styles.action} onClick={() => setAdded(!added)} aria-pressed={added}>
        {added ? <><Check size={18} /> En el carrito · Quitar</> : <><ShoppingCart size={17} /> Agregar al carrito</>}
      </button>
    </div>
  );
}

const questions = [
  ["¿Queda en azul?", "¡Sí! Quedan dos mochilas azules. ¿Te guardo una?"],
  ["¿Hacen envíos?", "Sí, a domicilio. ¿En qué zona te encuentras?"],
  ["¿Puedo pagar por QR?", "¡Claro! Elige tu mochila y te paso el QR para pagar."],
];

function Assistant() {
  const [current, setCurrent] = useState(0);
  return (
    <div className={styles.card}>
      <strong>Pregunta en la tienda de mochilas</strong>
      <div className={styles.choices}>
        {questions.map(([question], i) => (
          <button key={question} aria-pressed={i === current} onClick={() => setCurrent(i)}>{question}</button>
        ))}
      </div>
      <div className={styles.answer} aria-live="polite">
        <Sparkles size={18} /><span key={current}>{questions[current][1]}</span>
      </div>
    </div>
  );
}

function Schedule() {
  const [time, setTime] = useState("15:30");
  const [booked, setBooked] = useState(false);
  return (
    <div className={styles.card}>
      <div className={styles.product}>
        <CalendarDays size={29} /><div><strong>Corte de pelo</strong><p>Viernes · 30 minutos</p></div>
      </div>
      <div className={styles.choices}>
        {["10:00", "15:30", "18:00"].map(slot => (
          <button key={slot} aria-pressed={time === slot} onClick={() => { setTime(slot); setBooked(false); }}>{slot}</button>
        ))}
      </div>
      <button className={styles.action} aria-pressed={booked} onClick={() => setBooked(!booked)}>
        {booked ? <><Check size={17} /> Cita guardada · Cancelar</> : `Reservar a las ${time}`}
      </button>
    </div>
  );
}

const steps = ["Pago por QR recibido", "Saldo del cliente actualizado", "Comprobante enviado"];

function Payments() {
  const [step, setStep] = useState(0);
  const running = step > 0 && step < steps.length;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(step + 1), 550);
    return () => window.clearTimeout(timer);
  }, [step, running]);
  return (
    <div className={styles.card}>
      <ol className={styles.steps} aria-live="polite">
        {steps.map((label, index) => (
          <li key={label} data-done={step > index}>
            {step > index ? <CircleCheck size={20} aria-label="Completado" /> : <span>{index + 1}</span>}
            {label}
          </li>
        ))}
      </ol>
      <button className={styles.action} disabled={running}
        onClick={() => setStep(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? steps.length : 1)}>
        {running ? "Procesando…" : step ? <><RotateCcw size={16} /> Repetir ejemplo</> : "Simular un pago"}
      </button>
    </div>
  );
}

function Inventory() {
  const [sold, setSold] = useState(0);
  const remaining = 5 - sold;
  return (
    <div className={styles.card}>
      <div className={styles.product}><Coffee size={26} /><strong>Café en grano · 250 g</strong></div>
      <div aria-live="polite">
        <div className={styles.row}><span>{remaining ? `Stock ${remaining} de 5` : "Agotado"}</span><strong>Bs {sold * 45} en ventas</strong></div>
        <div className={styles.meter}><span style={{ width: remaining * 20 + "%" }} /></div>
        <p>{remaining <= 2 ? "Es hora de reponer café." : "Cada venta descuenta una bolsa."}</p>
      </div>
      <button className={styles.action} onClick={() => setSold(remaining ? sold + 1 : 0)}>
        {remaining ? "Registrar venta de Bs 45" : "Reiniciar inventario"}
      </button>
    </div>
  );
}

const rewards = ["¡10 % de descuento!", "¡Envío gratis!", "¡Un café de regalo!"];

function Gifts() {
  const [opened, setOpened] = useState<number | null>(null);
  return (
    <div className={styles.card}>
      <strong>Premia a tus clientes por volver</strong>
      <div className={styles.gifts}>
        {rewards.map((reward, index) => (
          <button key={reward} onClick={() => setOpened(index)} aria-pressed={opened === index} aria-label={`Abrir regalo ${index + 1}`}>
            {opened === index ? <Sparkles size={32} /> : <Gift size={32} />}
          </button>
        ))}
      </div>
      <p aria-live="polite">{opened === null ? "Elige un regalo y descubre tu premio." : rewards[opened]}</p>
    </div>
  );
}
