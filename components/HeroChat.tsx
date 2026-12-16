"use client";

import { useEffect, useRef, useState } from "react";
import { LogoAvatar } from "./Logo";

const MESSAGES = [
  { from: "patient", text: "Olá, gostaria de mais informações sobre a Blefaro, por favor." },
  { from: "helo", text: "Oi! Tudo bem? Muito prazer, aqui é a Helô. Antes de seguir com seu atendimento, como você se chama?" },
  { from: "patient", text: "Jaqueline" },
  { from: "helo", text: "Perfeito, Jaqueline. Me diga: o que mais te incomoda hoje?" },
  { from: "patient", text: "Tenho bastante pele acima das pálpebras" },
  { from: "helo", text: "Entendo, Jaqueline. Esse excesso costuma pesar no olhar e incomodar bastante no dia a dia. Há quanto tempo você sente isso?" },
  { from: "patient", text: "Desde adolescente... mas com 42 anos, e em processo de perda de peso, ficou mais evidente" },
  { from: "helo", text: "Faz todo sentido, Jaqueline. Com a perda de peso, esse excesso costuma mesmo ficar mais evidente." },
  { from: "helo", text: "Casos como o seu são mais comuns do que imagina! O que mais te incomoda hoje quando você se olha?" },
] as const;

// O HTML do servidor já traz as duas primeiras mensagens; o resto entra ao vivo.
const INITIAL_VISIBLE = 2;

// O paciente leva 10 s para ler e responder; a Helô responde em ~3 s (lê, "digita", envia).
const PATIENT_GAP_MS = 10_000;
const HELO_READ_MS = 600;
const HELO_TYPING_MS = 2_400;
const END_HOLD_MS = 10_000;

export function HeroChat() {
  const [count, setCount] = useState(INITIAL_VISIBLE);
  const [typing, setTyping] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(MESSAGES.length);
      return;
    }

    let cancelled = false;
    let inView = true;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.25 },
    );
    if (rootRef.current) io.observe(rootRef.current);

    (async () => {
      while (!cancelled) {
        for (let i = INITIAL_VISIBLE; i < MESSAGES.length; i++) {
          while (!inView && !cancelled) await wait(300);
          if (cancelled) return;
          if (MESSAGES[i].from === "helo") {
            await wait(HELO_READ_MS);
            if (cancelled) return;
            setTyping(true);
            await wait(HELO_TYPING_MS);
            if (cancelled) return;
            setTyping(false);
          } else {
            await wait(PATIENT_GAP_MS);
            if (cancelled) return;
          }
          setCount(i + 1);
        }
        await wait(END_HOLD_MS);
        if (cancelled) return;
        setCount(INITIAL_VISIBLE);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(window.clearTimeout);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const atStart = count <= INITIAL_VISIBLE && !typing;
    el.scrollTo({
      top: atStart ? 0 : el.scrollHeight,
      behavior: atStart ? "auto" : "smooth",
    });
  }, [count, typing]);

  return (
    <div ref={rootRef} className="relative">
      <div
        ref={listRef}
        role="region"
        aria-label="Exemplo de conversa entre a Helô e um paciente"
        tabIndex={0}
        onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 4)}
        className="flex max-h-[320px] flex-col gap-3 overflow-y-auto pr-1 [scrollbar-width:thin] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-helo-lilac sm:max-h-[360px]"
      >
        {MESSAGES.slice(0, count).map((m, i) =>
          m.from === "helo" ? (
            <div
              key={i}
              className="flex max-w-[92%] animate-msg-in items-end gap-1.5 self-start motion-reduce:animate-none"
            >
              <LogoAvatar size={20} />
              <div className="rounded-[14px] rounded-bl-[2px] bg-[#f1f7ea] px-3.5 py-2.5 text-[13px] sm:text-[13.5px]">
                {m.text}
              </div>
            </div>
          ) : (
            <div
              key={i}
              className="max-w-[88%] animate-msg-in self-end rounded-[14px] rounded-br-[2px] bg-helo-green-mid px-3.5 py-2.5 text-[13px] text-helo-cream motion-reduce:animate-none sm:text-[13.5px]"
            >
              {m.text}
            </div>
          ),
        )}
        {typing && (
          <div
            aria-hidden="true"
            className="flex max-w-[92%] animate-msg-in items-end gap-1.5 self-start motion-reduce:animate-none"
          >
            <LogoAvatar size={20} />
            <div className="flex items-center gap-1 rounded-[14px] rounded-bl-[2px] bg-[#f1f7ea] px-3.5 py-3.5">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="h-1.5 w-1.5 animate-typing-dot rounded-full bg-helo-green"
                  style={{ animationDelay: `${d * 160}ms` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-white to-transparent transition-opacity duration-200 ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
