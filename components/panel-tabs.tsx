import type { KeyboardEvent } from "react";
import type { LucideIcon } from "lucide-react";

type PanelTabsProps = {
  id: string;
  label: string;
  className: string;
  items: readonly { label: string; icon: LucideIcon }[];
  active: number;
  onChange: (index: number) => void;
};

export function PanelTabs({ id, label, className, items, active, onChange }: PanelTabsProps) {
  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (active + 1) % items.length; break;
      case "ArrowLeft": next = (active + items.length - 1) % items.length; break;
      case "Home": next = 0; break;
      case "End": next = items.length - 1; break;
      default: return;
    }
    event.preventDefault();
    event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }

  return (
    <div className={className} role="tablist" aria-label={label} onKeyDown={navigate}>
      {items.map(({ label: title, icon: Icon }, index) => (
        <button
          key={title}
          id={`${id}-tab-${index}`}
          type="button"
          role="tab"
          aria-controls={`${id}-panel-${index}`}
          aria-selected={index === active}
          tabIndex={index === active ? 0 : -1}
          onFocus={() => onChange(index)}
          onClick={() => onChange(index)}
        >
          <Icon size={16} aria-hidden="true" />
          {title}
        </button>
      ))}
    </div>
  );
}
