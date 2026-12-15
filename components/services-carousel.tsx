"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { CalendarDaysIcon } from "@animateicons/react/lucide";
import styles from "./idea-engine.module.css";

type ServicesProps = {
  id: string;
  items: readonly { label: string; short: string; icon: typeof CalendarDaysIcon }[];
  active: number;
  onChange: (index: number) => void;
};

export function ServicesCarousel({ id, items, active, onChange }: ServicesProps) {
  const [mobile, setMobile] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 760px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setMobile(narrow.matches); setReduced(motion.matches); };
    update();
    narrow.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      narrow.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <div role="tablist" aria-label="Servicios" aria-orientation={mobile ? "horizontal" : "vertical"} className={styles.tabs}
      onKeyDown={event => {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        const actions: Record<string, number> = {
          [mobile ? "ArrowLeft" : "ArrowUp"]: (active + items.length - 1) % items.length,
          [mobile ? "ArrowRight" : "ArrowDown"]: (active + 1) % items.length,
          Home: 0, End: items.length - 1,
        };
        if (!Object.hasOwn(actions, event.key)) return;
        event.preventDefault();
        event.currentTarget.querySelectorAll("button")[actions[event.key]].focus();
      }}>
      {items.map(({ label, short, icon: Icon }, index) => {
        return (
          <button key={label} id={id + "-tab-" + index} role="tab" type="button"
            aria-label={mobile ? short + ". " + label : label} aria-controls={id + "-panel-" + index} aria-selected={active === index}
            tabIndex={active === index ? 0 : -1} onClick={() => onChange(index)} onFocus={() => onChange(index)}>
            <Icon aria-hidden="true" size={21} isAnimated={!reduced && active === index} duration={0.65} />
            <span className={styles.longLabel}>{label}</span><span className={styles.shortLabel}>{short}</span><ArrowRight aria-hidden="true" size={18} />
          </button>
        );
      })}
    </div>
  );
}
