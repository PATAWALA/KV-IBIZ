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
      className="fixed inset-x-3.5 bottom-3.5 z-30 rounded-full bg-brand p-4 text-center font-semibold text-white shadow-xl sm:hidden"
    >
      Réserver mon accompagnement
    </a>
  );
}
