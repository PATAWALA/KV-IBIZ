"use client";

import { useEffect, useState } from "react";

/** Bouton fixe sur mobile, masqué quand le formulaire est visible. */
export function StickyCta() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("reserver");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;
  return (
    <a
      href="#reserver"
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-ink bg-signal p-4 text-center font-mono text-sm font-semibold uppercase sm:hidden"
    >
      Réserver mon accompagnement
    </a>
  );
}
