"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { portfolioProjects } from "@/lib/portfolio-projects";
import { QuoteLink } from "./quote-link";
import styles from "./project-reel.module.css";

const chapters = [
  { time: 0, label: "TikTok en voz alta", project: "tiktok-live-reader" },
  { time: 10, label: "Reservas y pagos QR", project: "marbella-movil" },
  { time: 16, label: "Pedidos y cocina", project: "guajojo" },
  { time: 20, label: "Control de cobros", project: "sistema-md" },
  { time: 24, label: "Asistente con IA", project: "ia" },
];

export function ProjectReel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [error, setError] = useState(false);
  const chapter = chapters[active];
  const quote = portfolioProjects.find(project => project.id === chapter?.project)?.quote
    ?? "Quiero un asistente de IA que conozca mi catálogo y responda las preguntas de mis clientes.";

  function playFrom(index: number) {
    const video = player.current;
    if (!video) return;
    if (!video.src || video.error) {
      setError(false);
      video.src = "/videos/orbit-labs-confianza.mp4";
    }
    video.currentTime = chapters[index].time;
    setActive(index);
    // Native controls remain available if the browser requires a second tap.
    void video.play().catch(() => { if (video.error) setError(true); });
  }

  function close() {
    player.current?.pause();
    dialog.current?.close();
  }

  return (
    <>
      <div className="section-head" data-reveal>
        <div>
          <h2 id="work-title">Proyectos <em>por dentro</em></h2>
        </div>
        <button type="button" className={styles.launch} aria-haspopup="dialog" onClick={() => {
          dialog.current?.showModal();
          playFrom(0);
        }}>
          <span><Play size={15} fill="currentColor" aria-hidden="true" /></span>
          Ver video <small>40 s</small>
        </button>
      </div>
      <dialog ref={dialog} aria-labelledby="reel-title" className={styles.dialog}
        onClose={() => player.current?.pause()}
        onClick={event => { if (event.target === dialog.current) close(); }}>
        <div className={styles.layout}>
          <button className={styles.close} type="button" onClick={close} aria-label="Cerrar video" autoFocus><X size={20} /></button>
          <div className={styles.stage}>
            <video ref={player} controls playsInline preload="none" aria-label="Orbit Labs en 40 segundos, con subtítulos en español"
              onTimeUpdate={event => {
                const t = event.currentTarget.currentTime;
                setActive(t >= 31 ? -1 : chapters.reduce((current, item, index) => t >= item.time ? index : current, 0));
              }}
              onError={() => setError(true)}
            />
            {error && <p role="alert">No se pudo reproducir el video. Elige un ejemplo para reintentar.</p>}
          </div>
          <div className={styles.details}>
            <h3 id="reel-title">¿Qué te interesa?</h3>
            <div className={styles.chapters} role="group" aria-label="Ir a un ejemplo del video">
              {chapters.map(({ time, label }, index) => (
                <button type="button" key={time} aria-current={active === index ? "true" : undefined} onClick={() => playFrom(index)}>
                  <span>0:{String(time).padStart(2, "0")}</span>{label}
                </button>
              ))}
            </div>
            {chapter && !error
              ? <QuoteLink className="button button-accent" idea={quote} onClick={close}>Quiero algo así <ArrowUpRight size={17} /></QuoteLink>
              : <a className="button button-accent" href="#contacto" onClick={close}>Tengo una idea <ArrowUpRight size={17} /></a>}
          </div>
        </div>
      </dialog>
    </>
  );
}
