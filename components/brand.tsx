export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg className={"brand-symbol " + className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="10.5" stroke="currentColor" strokeWidth="4" />
      <ellipse cx="20" cy="20" rx="19" ry="7" transform="rotate(-38 20 20)" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="33.6" cy="9.4" r="3" fill="var(--orange)" />
    </svg>
  );
}

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={"brand" + (light ? " brand-light" : "")} href="#inicio" aria-label="Orbit Labs, inicio">
      <BrandMark />
      <span>orbit<span className="brand-separator">/</span><strong>labs</strong></span>
    </a>
  );
}
