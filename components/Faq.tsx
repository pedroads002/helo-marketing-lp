"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";
import { ri } from "@/lib/reveal";

const ITEMS: { q: string; a: React.ReactNode }[] = [
  {
    q: "A Helô é só um bot de respostas prontas?",
    a: "Não. A Helô conduz um processo real de qualificação, entende contexto e sabe exatamente como conduzir um atendimento do início ao fim, realiza agendamento, dispara lembrete de confirmação e garante o comparecimento do paciente — não fica repetindo script depois disso.",
  },
  {
    q: "Preciso trocar o número de WhatsApp da clínica?",
    a: "No sistema interno da Helô existe uma opção de conectar o WhatsApp que já utiliza na sua operação, pode ser o mesmo número ou um número novo — você faz essa escolha.",
  },
  {
    q: "E se o paciente sair do roteiro, fizer outra pergunta?",
    a: (
      <>
        A Helô conta com milhares de casos registrados, possui uma série de
        contornos de objeções e tem uma inteligência extremamente nutrida
        para conduzir toda a conversa com um tom <strong>humanizado</strong>,{" "}
        <strong>formal</strong> e <strong>acolhedor</strong>. Caso prefira,
        você mesmo escolhe até onde ela pode ir e, depois disso, transfere o
        atendimento para um humano assumir.
      </>
    ),
  },
  {
    q: "Quanto tempo leva pra colocar no ar?",
    a: "Seguindo todo o protocolo passado pela equipe interna, em até 2 dias você já pode ter a Helô no ar, trabalhando 24 horas e 7 dias por semana para você.",
  },
  {
    q: "A Helô só atende o primeiro contato ou continua mandando mensagem pra quem não respondeu?",
    a: "O sistema conta com um funil de conversão com processos de follow-up muito bem otimizados e validados — é comum que 60% de quem entra em contato não responda ou não converta no primeiro contato. A Helô cuida de todo esse processo, sempre mantendo contato e fazendo suas taxas de comparecimento e vendas fechadas aumentarem.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="duvidas" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[820px]">
        <Reveal>
        <div style={ri(0)} className="reveal-item text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-helo-green sm:text-[13px] sm:tracking-[0.18em]">
          Dúvidas frequentes
        </div>
        <h2 style={ri(1)} className="reveal-item my-3 mb-8 text-center font-display text-[26px] font-bold sm:my-4 sm:mb-12 sm:text-[30px] lg:text-[34px]">
          O que a gente sempre ouve.
        </h2>
        </Reveal>
        <Reveal className="flex flex-col gap-3">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                style={ri(i)}
                className="reveal-item rounded-2xl border border-[#e7f3d6] bg-white transition-colors duration-200 hover:border-helo-lilac sm:rounded-[22px]"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-[26px] sm:py-[22px]"
                >
                  <span className="text-[15px] font-semibold sm:text-base">{item.q}</span>
                  <ChevronDown
                    size={20}
                    strokeWidth={2.25}
                    className={`shrink-0 text-helo-green-mid transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-4 text-[14px] leading-relaxed text-[#3a5543] sm:px-[26px] sm:pb-[22px] sm:text-[14.5px]">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
