import { Inbox, MessageCircle, Timer, CheckCircle2, CalendarCheck } from "lucide-react";
import { IconBadge } from "./IconBadge";
import { Reveal } from "./Reveal";
import { ri } from "@/lib/reveal";

const STEPS = [
  { icon: Inbox, label: "Novo paciente" },
  { icon: MessageCircle, label: "Mensagem recebida" },
  { icon: Timer, label: "Resposta a tempo", warn: "[maior ponto de perda]" },
  { icon: CheckCircle2, label: "Qualificado" },
  { icon: CalendarCheck, label: "Agendado" },
];

export function ProblemFunnel() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
        <div style={ri(0)} className="reveal-item text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-helo-green sm:text-[13px] sm:tracking-[0.18em]">
          O problema que ninguém conta
        </div>
        <h2 style={ri(1)} className="reveal-item mx-auto mt-4 mb-4 max-w-[720px] text-center font-display text-[26px] font-bold leading-[1.3] sm:mb-5 sm:text-[32px] lg:text-[38px] lg:leading-[1.25]">
          O dinheiro não some no anúncio.
          <br />
          <span className="text-gradient">Ele some no silêncio.</span>
        </h2>
        <p style={ri(2)} className="reveal-item mx-auto mb-8 max-w-[560px] text-center text-[15px] leading-relaxed text-[#3a5543] sm:mb-14 sm:text-base">
          Entre o paciente clicar no anúncio e sentar na cadeira existe uma
          janela de minutos. Fora dela, ele já escreveu pra
          clínica do lado.
        </p>
        </Reveal>
        <Reveal>
        <div style={ri(0)} className="reveal-tilt flex flex-col items-stretch gap-4 rounded-3xl bg-helo-cream p-6 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-y-6 sm:p-9">
          {STEPS.map((s, i) => (
            <div key={s.label} className="contents">
              <div style={ri(1 + i * 2)} className="reveal-item flex items-center gap-4 text-left sm:flex-1 sm:flex-col sm:px-2 sm:text-center">
                <span className="relative inline-flex">
                  <IconBadge icon={s.icon} size={44} />
                  {s.warn && (
                    <span
                      aria-hidden="true"
                      style={ri(1 + i * 2)}
                      className="reveal-ring pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#c0586a] opacity-0"
                    />
                  )}
                </span>
                <div>
                  <div className="font-semibold sm:mt-2">{s.label}</div>
                  {s.warn && (
                    <div className="text-xs font-semibold text-[#c0586a] sm:mt-1">
                      {s.warn}
                    </div>
                  )}
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div style={ri(2 + i * 2)} className="reveal-item pl-1 text-xl text-[#9db79e] sm:self-center sm:pl-0">
                  <span className="sm:hidden">↓</span>
                  <span className="hidden sm:inline">→</span>
                </div>
              )}
            </div>
          ))}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
