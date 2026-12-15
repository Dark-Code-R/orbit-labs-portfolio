"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { whatsappLink, whatsappUrl } from "@/lib/contact";
import { WhatsAppButton } from "./whatsapp-button";

const goals = [
  { label: "Web o tienda", text: "Crear una web o tienda en línea" },
  { label: "Reservas", text: "Recibir reservas por internet" },
  { label: "Ventas y cobros", text: "Controlar mis ventas y cobros" },
  { label: "IA a medida", text: "Atender consultas con un asistente de IA" },
  { label: "Automatización", text: "Automatizar una tarea repetitiva" },
  { label: "Otra idea", text: "Explorar una idea y recibir orientación" },
];

export function ContactForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [inView, setInView] = useState(false);
  const form = useRef<HTMLDivElement>(null);
  const [edited, setEdited] = useState(false);
  const [suggestion, setSuggestion] = useState("");

  useEffect(() => {
    if (!form.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(form.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function chooseExample(event: Event) {
      const idea = (event as CustomEvent<string>).detail;
      if (typeof idea !== "string") return;
      // Keep the visitor's draft when they return from a different project.
      if (edited && message.trim()) {
        setSuggestion(idea === message ? "" : idea);
      } else {
        setMessage(idea);
        setSuggestion("");
        setEdited(false);
      }
    }
    window.addEventListener("orbit:quote", chooseExample);
    return () => window.removeEventListener("orbit:quote", chooseExample);
  }, [edited, message]);

  const details = [selected.map(goal => "• " + goal).join("\n"), message.trim()].filter(Boolean).join("\n\n");
  const url = details
    ? whatsappLink("Hola, Orbit Labs. Me gustaría cotizar un proyecto.\n\n" + details)
    : whatsappUrl;

  return (
    <>
      <div ref={form} className="contact-form" data-visible={inView} data-reveal>
        <label>
          ¿Qué te gustaría hacer?
          <textarea name="message" value={message} rows={3} maxLength={1200}
            onChange={event => { setMessage(event.target.value); setEdited(true); }}
            placeholder="Por ejemplo, quiero que mis clientes reserven una mesa y paguen por QR."
            aria-describedby="contact-hint" />
        </label>
        <details className="quote-options" open>
          <summary>{selected.length ? "Servicios elegidos (" + selected.length + ")" : "Añadir servicios"} <Plus size={16} aria-hidden="true" /></summary>
          <fieldset className="quote-goals">
            <legend>¿Qué te gustaría hacer?</legend>
            <div>
              {goals.map(({ label, text }) => {
                const active = selected.includes(text);
                const Icon = active ? Check : Plus;
                return (
                  <button key={text} type="button" aria-pressed={active}
                    onClick={() => setSelected(current => active ? current.filter(item => item !== text) : [...current, text])}>
                    <Icon size={15} aria-hidden="true" />{label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </details>
        {suggestion && (
          <div className="quote-suggestion" role="status">
            <p>{suggestion}</p>
            <button type="button" onClick={() => {
              setMessage([message.trim(), suggestion].filter(Boolean).join("\n"));
              setSuggestion("");
            }}>Añadir a mi mensaje <Plus size={15} aria-hidden="true" /></button>
            <button type="button" onClick={() => setSuggestion("")}>Descartar</button>
          </div>
        )}
        <a className="button button-accent form-whatsapp" href={url} target="_blank" rel="noopener noreferrer">
          Cotizar por WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <p className="form-hint" id="contact-hint">Puedes revisar el mensaje en WhatsApp antes de enviarlo.</p>
      </div>
      <WhatsAppButton href={url} />
    </>
  );
}
