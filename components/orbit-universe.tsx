"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, MousePointerClick, Pause, Play } from "lucide-react";
import { OrbitPlanet } from "./orbit-planet";
import { ideas } from "./orbit-demos";
import { QuoteLink } from "./quote-link";
import styles from "./orbit-universe.module.css";

export function OrbitUniverse() {
  const id = useId();
  const region = useRef<HTMLElement>(null);
  const origin = useRef<HTMLButtonElement | null>(null);
  const back = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const exploring = selected === null;
  const active = ideas[selected ?? 0];

  useEffect(() => {
    const screen = region.current!;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(screen);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!exploring) back.current?.focus({ preventScroll: true });
    else origin.current?.focus({ preventScroll: true });
  }, [exploring]);

  function changeDemo(step: number) {
    setSelected(current => ((current ?? 0) + step + ideas.length) % ideas.length);
  }

  return (
    <section ref={region} className={styles.universe} aria-label="Universo de soluciones"
      data-open={!exploring} data-paused={paused || !visible}
      onKeyDown={event => {
        if (event.key === "Escape" && !exploring) {
          event.preventDefault();
          setSelected(null);
        }
      }}>
      <div className={styles.sky} aria-hidden="true" />
      <div className={styles.map} inert={!exploring} aria-hidden={!exploring}>
        <div className={styles.heading}>
          <h2>Un universo de <em>posibilidades</em></h2>
          <button type="button" className={styles.round} onClick={() => setPaused(!paused)}
            aria-label={paused ? "Reanudar órbita" : "Pausar órbita"}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </div>
        <div className={styles.space}>
          <div className={styles.planet}>
            <OrbitPlanet running={visible && !paused} entering={!exploring} />
          </div>
          <div className={styles.wheel} role="group" aria-label="Elige una solución">
            {ideas.map(({ label, sprite }, index) => (
              <div key={label} className={styles.satellite} style={{ "--angle": (index * 60 - 120) + "deg" } as CSSProperties}>
                <button type="button" className={styles.object}
                  aria-controls={id} aria-label={`Explorar ${label}`}
                  onClick={event => {
                    origin.current = event.currentTarget;
                    setSelected(index);
                  }}>
                  <span className={styles.icon} data-icon={sprite} aria-hidden="true" />
                  <span className={styles.label}>{label}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
        <p className={styles.hint}><MousePointerClick size={17} aria-hidden="true" />Elige un objeto y prueba una idea</p>
      </div>

      <div id={id} className={styles.demo} hidden={exploring}>
        {!exploring && (
          <>
            <div className={styles.navigation}>
              <button ref={back} type="button" className={styles.back} onClick={() => setSelected(null)}>
                <ArrowLeft size={17} aria-hidden="true" /> Ver universo
              </button>
              <button type="button" className={styles.round} aria-label="Ejemplo anterior" onClick={() => changeDemo(-1)}>
                <ChevronLeft size={19} />
              </button>
              <button type="button" className={styles.round} aria-label="Ejemplo siguiente" onClick={() => changeDemo(1)}>
                <ChevronRight size={19} />
              </button>
            </div>
            <div className={styles.example} key={active.label}>
              <div className={styles.intro}>
                <span className={styles.icon} data-icon={active.sprite} aria-hidden="true" />
                <div>
                  <p>Ejemplo {selected + 1} de {ideas.length}</p>
                  <h2 aria-live="polite">{active.title}</h2>
                </div>
              </div>
              <active.Demo />
              <QuoteLink className={styles.quote} idea={active.quote}>
                {active.cta} <ArrowUpRight size={18} aria-hidden="true" />
              </QuoteLink>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
