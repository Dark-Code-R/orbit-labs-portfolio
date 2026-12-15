"use client";

import type { ComponentPropsWithoutRef } from "react";

type QuoteLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & { idea: string };

export function QuoteLink({ idea, children, onClick, ...props }: QuoteLinkProps) {
  return (
    <a {...props} href="#contacto" onClick={(event) => {
      onClick?.(event);
      if (!event.defaultPrevented) window.dispatchEvent(new CustomEvent<string>("orbit:quote", { detail: idea }));
    }}>{children}</a>
  );
}
