"use client";

import type { Place, ServiceName } from "@/lib/content";

export const PREFILL_EVENT = "reserve:prefill";
export type Prefill = { service: ServiceName; place?: Place };

/** Lien vers le formulaire qui pré-remplit le service choisi. */
export function ReserveLink({
  service,
  place,
  className,
  children,
}: Prefill & { className?: string; children: React.ReactNode }) {
  return (
    <a
      href="#reserver"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: { service, place } }))}
    >
      {children}
    </a>
  );
}
