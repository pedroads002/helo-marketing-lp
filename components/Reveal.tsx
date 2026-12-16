"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type State = "idle" | "hidden" | "shown";

/** Fade/slide de entrada ao rolar. Sem JS ou com movimento reduzido, o conteúdo fica sempre visível. */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls =
    state === "hidden"
      ? "translate-y-4 opacity-0"
      : state === "shown"
        ? "translate-y-0 opacity-100 transition-[opacity,transform] duration-500 ease-out"
        : "";

  return (
    <div ref={ref} className={cls}>
      {children}
    </div>
  );
}
