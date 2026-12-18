"use client";

import { useEffect, useRef } from "react";

/** Aparición al hacer scroll. Sin JavaScript el contenido se ve siempre. */
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.anim = "oculto";
    const observador = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.dataset.anim = "visible";
      observador.disconnect();
    });
    observador.observe(el);
    return () => {
      observador.disconnect();
      delete el.dataset.anim;
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
