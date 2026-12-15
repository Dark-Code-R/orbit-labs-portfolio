"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createFlight } from "./orbi-flight";
import { OrbiIllustration } from "./orbi-illustration";
import styles from "./orbi.module.css";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

const introductions = [
  "¡Hola! Soy Orbi, la mascota de Orbit Labs. ¿Qué tarea te gustaría simplificar?",
  "¿Anotas pedidos a mano? Podemos convertirlos en un sistema fácil de usar.",
  "Una idea pequeña también puede ahorrarte horas. Empecemos por lo más urgente.",
  "¿Te preguntan lo mismo por WhatsApp? Un asistente puede responder y mostrar tus productos.",
  "Puedes empezar con lo esencial. Ajustamos el proyecto a tu presupuesto y prioridades.",
];

export function Orbi() {
  const perch = useRef<HTMLDivElement>(null);
  const pet = useRef<HTMLButtonElement>(null);
  const message = useRef<HTMLDivElement>(null);
  const messageText = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const rail = perch.current!;
    const button = pet.current!;
    const bubble = message.current!;
    const bubbleCopy = messageText.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 760px), (pointer: coarse)");
    let position = 0.12;
    let facing = 1;
    let frame = 0;
    let timer = 0;
    let greeted = false;
    let moved = false;
    let drag: { id: number; x: number; y: number } | null = null;
    let bubbleTimer = 0;
    let bubbleFrame = 0;
    let nextIntroduction = 0;

    function hideMessage() {
      if (bubble.hidden) return;
      window.clearTimeout(bubbleTimer);
      window.cancelAnimationFrame(bubbleFrame);
      bubble.hidden = true;
      delete bubble.dataset.placement;
      button.setAttribute("aria-expanded", "false");
    }

    function positionMessage() {
      if (bubble.hidden || drag) return;
      const petRect = button.getBoundingClientRect();
      const strip = document.querySelector(".marquee")?.getBoundingClientRect();
      const minTop = strip && strip.top <= petRect.top ? strip.bottom + 12 : 76;
      const halfWidth = bubble.offsetWidth / 2;
      const centerX = clamp(petRect.left + petRect.width / 2, halfWidth + 12, window.innerWidth - halfWidth - 12);
      // Leave room for the idle bob without measuring the page every frame.
      const gap = flight.away ? 16 : 0;
      const above = petRect.top - gap - bubble.offsetHeight - 14;
      const below = petRect.bottom + gap + 14;
      const useTop = above >= minTop || below + bubble.offsetHeight > window.innerHeight - 12;
      bubble.dataset.placement = useTop ? "above" : "below";
      bubble.style.left = centerX + "px";
      bubble.style.top = (useTop ? petRect.top - gap : petRect.bottom + gap) + "px";
    }

    function showMessage(index: number, duration = 6200) {
      bubbleCopy.textContent = introductions[index % introductions.length];
      bubble.hidden = false;
      button.setAttribute("aria-expanded", "true");
      window.cancelAnimationFrame(bubbleFrame);
      bubbleFrame = requestAnimationFrame(positionMessage);
      window.clearTimeout(bubbleTimer);
      bubbleTimer = window.setTimeout(hideMessage, duration);
    }

    function place(fraction: number) {
      position = clamp(fraction, 0, 1);
      flight.placeHome();
    }

    function stop() {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      button.dataset.mode = "idle";
    }

    function walkTo(target: number) {
      stop();
      const start = position;
      const distance = (target - start) * rail.clientWidth;
      if (!distance) return;
      facing = Math.sign(distance);
      button.style.setProperty("--facing", String(facing));
      if (motion.matches) return place(target);
      button.dataset.mode = "walk";
      const duration = Math.abs(distance) / button.offsetWidth * (mobile.matches ? 760 : 1120);
      const started = performance.now();
      function step(now: number) {
        const elapsed = clamp((now - started) / duration, 0, 1);
        place(start + (target - start) * elapsed);
        if (elapsed < 1) frame = requestAnimationFrame(step);
        else stop();
      }
      frame = requestAnimationFrame(step);
    }

    const flight = createFlight(button, rail, motion, () => position, () => {
      greeted = true;
      stop();
      resetEyes();
    });

    // The entrance walk belongs to the original ledge, not the floating position.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.75) {
        if (!drag && !flight.away) stop();
        return;
      }
      if (greeted || motion.matches) return;
      timer = window.setTimeout(() => {
        greeted = true;
        if (button.matches(":hover, :focus") || drag) return;
        walkTo(Math.min(0.9, position + 2.3 * button.offsetWidth / rail.clientWidth));
      }, mobile.matches ? 1350 : 1800);
    }, { threshold: 0.75 });
    observer.observe(rail);

    function look(event: PointerEvent) {
      if (motion.matches || drag || event.pointerType !== "mouse" || button.dataset.flight === "moving") return;
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height * 0.44;
      const radius = Math.max(72, Math.hypot(x, y));
      button.style.setProperty("--look-x", (2.6 * facing * x / radius) + "px");
      button.style.setProperty("--look-y", (2.5 * y / radius) + "px");
    }

    function resetEyes() {
      button.style.removeProperty("--look-x");
      button.style.removeProperty("--look-y");
    }

    function catchUp() {
      greeted = true;
      if (button.dataset.mode !== "happy" && !drag) stop();
    }

    function pickUp(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0 || drag) return;
      hideMessage();
      greeted = true;
      stop();
      flight.grab(event.timeStamp);
      moved = false;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      button.setPointerCapture(event.pointerId);
    }

    function carry(event: PointerEvent) {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!moved && Math.hypot(dx, dy) < 5) return;
      if (!moved) {
        moved = true;
        button.dataset.mode = "held";
      }
      flight.carry(dx, dy, event.timeStamp);
    }

    function drop(event: PointerEvent) {
      if (event.pointerId !== drag?.id) return;
      if (event.type === "pointerup") carry(event);
      drag = null;
      stop();
      flight.release(moved, event.timeStamp, event.type === "pointerup");
    }

    function play(event: MouseEvent) {
      if (moved && event.detail !== 0) return;
      greeted = true;
      stop();
      button.dataset.mode = "happy";
      showMessage(nextIntroduction++);
      timer = window.setTimeout(stop, 880);
    }

    function dismissMessage() { hideMessage(); }

    function navigate(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      if (drag) return;
      hideMessage();
      if (flight.away) flight.moveTo(event.key === "ArrowLeft" ? "left" : "right");
      else walkTo(clamp(position + (event.key === "ArrowLeft" ? -0.25 : 0.25), 0, 1));
    }

    function quiet() {
      if (!drag) stop();
      resetEyes();
    }

    const controller = new AbortController();
    const options = { signal: controller.signal };
    bubble.addEventListener("click", dismissMessage, options);
    window.addEventListener("pointermove", look, options);
    document.documentElement.addEventListener("pointerleave", resetEyes, options);
    button.addEventListener("focus", catchUp, options);
    button.addEventListener("pointerenter", catchUp, options);
    button.addEventListener("pointerdown", pickUp, options);
    button.addEventListener("pointermove", carry, options);
    button.addEventListener("pointerup", drop, options);
    button.addEventListener("pointercancel", drop, options);
    button.addEventListener("lostpointercapture", drop, options);
    button.addEventListener("click", play, options);
    button.addEventListener("keydown", navigate, options);
    motion.addEventListener("change", quiet, options);
    document.addEventListener("visibilitychange", quiet, options);
    window.addEventListener("scroll", hideMessage, { passive: true, signal: controller.signal });
    window.addEventListener("resize", hideMessage, { passive: true, signal: controller.signal });
    return () => {
      controller.abort();
      hideMessage();
      flight.dispose();
      observer.disconnect();
      stop();
    };
  }, []);

  return (
    <div className={styles.perch}>
      <div className={styles.rail} ref={perch}>
        <button type="button" className={styles.pet} ref={pet} data-mode="idle"
          aria-label="Ver el mensaje de Orbi, la mascota de Orbit Labs"
          aria-describedby="orbi-help" aria-expanded="false" aria-controls="orbi-message" title="Tócame para presentarme o arrástrame para volar.">
          <OrbiIllustration />
        </button>
        <div className={styles.message} id="orbi-message" ref={message} aria-live="polite" hidden>
          <button type="button" className={styles.messageClose} aria-label="Cerrar mensaje de Orbi"><X size={15} /></button>
          <p className={styles.messageText} ref={messageText} />
          <a className={styles.messageLink} href="#contacto">Cotizar mi idea <ArrowUpRight size={15} /></a>
        </div>
        <span hidden id="orbi-help">Pulsa para leer un mensaje de Orbi. También puedes arrastrarlo y soltarlo en movimiento para lanzarlo, o usar las flechas izquierda y derecha.</span>
      </div>
    </div>
  );
}
