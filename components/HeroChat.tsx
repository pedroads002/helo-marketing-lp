"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Check,
  CheckCheck,
  ChevronLeft,
  EllipsisVertical,
  Mic,
  Paperclip,
  SendHorizontal,
  Smile,
  User,
} from "lucide-react";
import { LogoAvatar } from "./Logo";

type Sender = "patient" | "helo";
type Tick = "sent" | "delivered" | "read";

// Visto do WhatsApp da Helô: as mensagens dela saem (à direita) e a paciente chega (à esquerda).
const MESSAGES: { from: Sender; text: string; time: string }[] = [
  { from: "patient", time: "14:31", text: "Olá, gostaria de mais informações sobre a Blefaro, por favor." },
  { from: "helo", time: "14:31", text: "Oi! Tudo bem? Muito prazer, aqui é a Helô. Antes de seguir com seu atendimento, como você se chama?" },
  { from: "patient", time: "14:32", text: "Jaqueline" },
  { from: "helo", time: "14:32", text: "Perfeito, Jaqueline. Me diga: o que mais te incomoda hoje?" },
  { from: "patient", time: "14:33", text: "Tenho bastante pele acima das pálpebras" },
  { from: "helo", time: "14:33", text: "Compreendo perfeitamente. Esse excesso costuma pesar no olhar e incomodar bastante no dia a dia. Há quanto tempo você sente isso?" },
  { from: "patient", time: "14:34", text: "Desde adolescente... mas com 42 anos, e em processo de perda de peso, ficou mais evidente" },
  { from: "helo", time: "14:34", text: "Muitas pessoas chegam com essa queixa. Somos especializados em estética facial avançada, principalmente em blefaroplastia." },
  { from: "helo", time: "14:35", text: "O procedimento remove o excesso de pele das pálpebras superiores e inferiores, buscando um resultado natural e harmonioso, que respeite sua identidade." },
  { from: "helo", time: "14:35", text: "Cada caso é único, por isso a avaliação é indispensável. Pelo que te expliquei, faz sentido com o que você procura?" },
];

// O HTML do servidor já traz as duas primeiras mensagens; o resto acontece ao vivo.
const INITIAL_VISIBLE = 2;
const END_HOLD_MS = 9_000;
const NAME_REVEALED_AT = 3; // a paciente diz o nome na 3ª mensagem

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const initialTicks = (): Record<number, Tick> => ({ 1: "read" });

function Ticks({ state }: { state: Tick }) {
  const Icon = state === "sent" ? Check : CheckCheck;
  return (
    <Icon
      size={14}
      strokeWidth={2.5}
      aria-hidden="true"
      className={state === "read" ? "text-[#8b5cf6]" : "text-[#6f9473]"}
    />
  );
}

export function HeroChat() {
  const [count, setCount] = useState(INITIAL_VISIBLE);
  const [patientTyping, setPatientTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [ticks, setTicks] = useState<Record<number, Tick>>(initialTicks);
  const [fading, setFading] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(MESSAGES.length);
      const all: Record<number, Tick> = {};
      MESSAGES.forEach((m, i) => {
        if (m.from === "helo") all[i] = "read";
      });
      setTicks(all);
      return;
    }

    let cancelled = false;
    let inView = true;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.25 },
    );
    if (rootRef.current) io.observe(rootRef.current);

    const setTick = (i: number, t: Tick) => setTicks((prev) => ({ ...prev, [i]: t }));

    // A Helô digita no campo de mensagem, com pausa curta na pontuação.
    const typeDraft = async (text: string) => {
      const perChar = clamp(text.length * 20, 1300, 2800) / text.length;
      for (let k = 1; k <= text.length && !cancelled; k++) {
        setDraft(text.slice(0, k));
        const punctuation = /[,.!?]/.test(text[k - 1]) ? 90 : 0;
        await wait(perChar * (0.6 + Math.random() * 0.8) + punctuation);
      }
    };

    (async () => {
      while (!cancelled) {
        for (let i = INITIAL_VISIBLE; i < MESSAGES.length; i++) {
          while (!inView && !cancelled) await wait(300);
          if (cancelled) return;
          const m = MESSAGES[i];
          const prev = MESSAGES[i - 1];

          if (m.from === "patient") {
            // A paciente lê a Helô, pensa e digita ("digitando..." aparece no topo).
            await wait(clamp(prev.text.length * 30, 2500, 4000));
            if (cancelled) return;
            setPatientTyping(true);
            await wait(clamp(m.text.length * 38, 900, 3800));
            if (cancelled) return;
            setPatientTyping(false);
            setCount(i + 1);
          } else {
            // A Helô lê, digita no campo e envia, em segundos.
            await wait(prev.from === "patient" ? 700 : 600);
            if (cancelled) return;
            await typeDraft(m.text);
            if (cancelled) return;
            await wait(260); // toque no botão de enviar
            if (cancelled) return;
            setDraft("");
            setTick(i, "sent");
            setCount(i + 1);
            later(() => setTick(i, "delivered"), 350);
            later(() => setTick(i, "read"), 1300);
          }
        }

        await wait(END_HOLD_MS);
        if (cancelled) return;
        setFading(true);
        await wait(350);
        if (cancelled) return;
        setCount(INITIAL_VISIBLE);
        setTicks(initialTicks());
        setFading(false);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(window.clearTimeout);
      io.disconnect();
    };
  }, []);

  // Como no WhatsApp, a conversa começa no topo e só rola quando passa da altura da janela.
  const draftLines = Math.ceil(draft.length / 36);
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const atStart = count <= INITIAL_VISIBLE && !patientTyping && !draft;
    el.scrollTo({
      top: atStart ? 0 : el.scrollHeight,
      behavior: atStart || draft ? "auto" : "smooth",
    });
  }, [count, patientTyping, draftLines, draft]);

  const contactName = count >= NAME_REVEALED_AT ? "Jaqueline" : "Novo paciente";

  return (
    <div
      ref={rootRef}
      className="flex h-[450px] flex-col overflow-hidden rounded-[18px] bg-white shadow-[0_20px_40px_rgba(47,107,63,0.18)] sm:h-[480px]"
    >
      <div className="flex shrink-0 items-center gap-2 bg-helo-green-mid px-2.5 py-2.5 text-helo-cream">
        <ChevronLeft size={22} strokeWidth={2.25} aria-hidden="true" className="-mr-1 shrink-0 opacity-90" />
        <div
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-helo-cream/25"
        >
          <User size={20} strokeWidth={2} />
        </div>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="truncate text-[15px] font-semibold">{contactName}</div>
          <div className="h-4 text-[12px] text-helo-cream/85">
            {patientTyping ? "digitando..." : "online"}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-1.5 rounded-full bg-helo-cream/15 py-1 pl-1 pr-2.5 text-[12px] font-semibold"
        >
          <LogoAvatar size={20} />
          Helô
        </div>
        <EllipsisVertical size={20} strokeWidth={2} aria-hidden="true" className="shrink-0 opacity-90" />
      </div>

      <div
        ref={listRef}
        role="region"
        aria-label="Exemplo de conversa entre a Helô e um paciente"
        tabIndex={0}
        className="wa-wallpaper flex min-h-0 flex-1 flex-col overflow-y-auto px-3 py-2.5 [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-helo-lilac"
      >
        <div
          className={`flex flex-col transition-opacity duration-300 ${fading ? "opacity-0" : "opacity-100"}`}
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-2 rounded-lg bg-white/85 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-[#5f7f64] shadow-[0_1px_0.5px_rgba(31,59,39,0.1)]"
          >
            Hoje
          </div>
          {MESSAGES.slice(0, count).map((m, i) => {
            const isHelo = m.from === "helo";
            const tail = i === 0 || MESSAGES[i - 1].from !== m.from;
            const gap = i === 0 ? "" : tail ? "mt-2" : "mt-0.5";
            return (
              <div
                key={i}
                className={`wa-bubble ${isHelo ? "wa-out self-end" : "wa-in self-start"} ${tail ? "wa-tail" : ""} ${gap} max-w-[84%] animate-msg-in px-2.5 pb-1 pt-1.5 text-[13.5px] leading-[1.4] text-helo-green-dark motion-reduce:animate-none`}
              >
                {m.text}
                <span className="float-right ml-3 mt-2 inline-flex items-center gap-0.5 text-[10.5px] leading-none text-[#5f7f64]">
                  {m.time}
                  {isHelo && ticks[i] && <Ticks state={ticks[i]} />}
                </span>
                <span className="clear-both block" />
              </div>
            );
          })}
          {patientTyping && (
            <div
              aria-hidden="true"
              className="wa-bubble wa-in wa-tail mt-2 flex animate-msg-in items-center gap-1 self-start px-3.5 py-3 motion-reduce:animate-none"
            >
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="h-1.5 w-1.5 animate-typing-dot rounded-full bg-[#6f9473]"
                  style={{ animationDelay: `${d * 160}ms` }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div aria-hidden="true" className="flex shrink-0 items-end gap-2 bg-[#e9f2dc] px-2 py-2">
        <div className="flex min-h-[40px] min-w-0 flex-1 items-end gap-2 rounded-[22px] bg-white px-3 py-2.5 text-[#5f7f64]">
          <Smile size={20} strokeWidth={1.75} className="shrink-0" />
          <div className="min-w-0 flex-1 break-words text-[13.5px] leading-[1.35] text-helo-green-dark">
            {draft ? (
              <>
                {draft}
                <span className="ml-px inline-block h-[14px] w-px translate-y-[2px] animate-pulse bg-helo-green-dark motion-reduce:animate-none" />
              </>
            ) : (
              <span className="text-[#8aa08d]">Mensagem</span>
            )}
          </div>
          {!draft && (
            <>
              <Paperclip size={19} strokeWidth={1.75} className="shrink-0" />
              <Camera size={19} strokeWidth={1.75} className="shrink-0" />
            </>
          )}
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-helo-green-mid text-helo-cream">
          {draft ? (
            <SendHorizontal size={18} strokeWidth={2.25} />
          ) : (
            <Mic size={19} strokeWidth={2} />
          )}
        </div>
      </div>
    </div>
  );
}
