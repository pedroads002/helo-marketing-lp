"use client";

import { useEffect } from "react";

/**
 * Inclinação 3D sutil que segue o mouse, para elementos marcados com `data-tilt="<graus>"`.
 *
 * - Um único ouvinte no documento (delegação), sem JS por cartão.
 * - Só liga em desktop com mouse (hover + ponteiro fino) e sem "reduzir movimento".
 *   No celular não carrega nada: o 3D ali é só a profundidade parada do CSS.
 * - Em repouso o elemento não tem transform nenhum (texto nítido); a inclinação só existe
 *   enquanto o mouse está em cima.
 */
export function PointerTilt() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    let current: HTMLElement | null = null;
    let raf = 0;
    let lastEvent: PointerEvent | null = null;

    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.transform = "";
      el.removeAttribute("data-tilting");
    };

    const apply = () => {
      raf = 0;
      const e = lastEvent;
      if (!e) return;
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (target !== current) {
        reset(current);
        current = target;
      }
      if (!current) return;
      const max = parseFloat(current.dataset.tilt || "4") || 4;
      const rect = current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const lift = current.dataset.tiltLift === "none" ? 0 : -2;
      current.setAttribute("data-tilting", "");
      current.style.transform = `perspective(900px) rotateX(${(-ny * max).toFixed(2)}deg) rotateY(${(nx * max).toFixed(2)}deg) translate3d(0, ${lift}px, 0)`;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      lastEvent = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      lastEvent = null;
      reset(current);
      current = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onLeave, { passive: true });
    window.addEventListener("blur", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onLeave);
      window.removeEventListener("blur", onLeave);
      if (raf) cancelAnimationFrame(raf);
      reset(current);
    };
  }, []);

  return null;
}
