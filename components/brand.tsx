export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg className={"brand-symbol " + className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <g transform="rotate(-30 20 20)">
        <path d="M1.5 20a18.5 6.5 0 0 1 37 0" stroke="var(--orange)" strokeWidth="3" />
        <circle cx="20" cy="20" r="12" fill="#7948f3" />
        <path d="M8 20a12 12 0 0 0 24 0v-2q-7 8-24 2" fill="#5024ba" />
        <path d="M15 14q2-2 5-2" stroke="#cebaff" strokeWidth="2" strokeLinecap="round" />
        <path d="M1.5 20a18.5 6.5 0 0 0 37 0" stroke="var(--orange)" strokeWidth="3" />
        <circle cx="31" cy="25" r="3" fill="var(--gold)" />
      </g>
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
