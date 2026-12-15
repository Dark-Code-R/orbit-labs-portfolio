"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const services = ["Apps a medida", "Ventas y reservas", "Tareas automáticas", "Atención con IA"];
const sequence = [...services, ...services, ...services, ...services];

export function ServiceMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee">
      <div className="marquee-window" aria-hidden="true">
        <div className="marquee-track" data-paused={paused}>
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {sequence.map((service, index) => <span key={index}>{service}<i>✦</i></span>)}
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="marquee-toggle" aria-label={paused ? "Reanudar la franja de servicios" : "Pausar la franja de servicios"} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
