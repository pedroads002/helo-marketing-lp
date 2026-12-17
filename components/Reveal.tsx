"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type State = "idle" | "hidden" | "shown";

/**
 * Grupo que "surge" ao rolar: os filhos com a classe `reveal-item` (ou `reveal-tilt`,
 * `reveal-line`) entram em cascata quando o grupo aparece na tela. Acontece uma vez só.
 * Sem JS, com movimento reduzido ou já visível no carregamento: tudo fica visível.
 */
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      data-reveal={state === "idle" ? undefined : state}
    >
      {children}
    </div>
  );
}
