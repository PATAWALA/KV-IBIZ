"use client";

import type { ServiceName } from "@/lib/content";

export const PREFILL_EVENT = "reserve:prefill";

/** Lien vers le formulaire qui pré-remplit le service choisi. */
export function ReserveLink({ service, className, children }: { service: ServiceName; className?: string; children: React.ReactNode }) {
  return (
    <a
      href="#reserver"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent<ServiceName>(PREFILL_EVENT, { detail: service }))}
    >
      {children}
    </a>
  );
}
