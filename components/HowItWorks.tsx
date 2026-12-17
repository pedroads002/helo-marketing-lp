import { Reveal } from "./Reveal";
import { ri } from "@/lib/reveal";

const STEPS = [
  {
    n: "01",
    title: "Responde na hora",
    body: "A Helô recebe a mensagem e já acolhe o paciente, 24h, todo santo dia — sem depender de ninguém estar disponível.",
  },
  {
    n: "02",
    title: "Conduz a conversa",
    body: "Pergunta o nome do paciente, o que mais o incomoda e há quanto tempo — sempre em um tom humano, formal e acolhedor.",
  },
  {
    n: "03",
    title: "Entrega pronto pro fechamento",
    body: "Quando o paciente está qualificado, seu time recebe um resumo organizado — nome, contexto, prioridades — pra fechar.",
  },
  {
    n: "04",
    title: "Sai de cena com um humano",
    body: "No instante em que alguém do seu time assume a conversa, a Helô pausa sozinha. Sem sobreposição, sem robô atrapalhando.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative isolate overflow-hidden bg-helo-green-mid px-5 py-16 sm:px-8 sm:py-20 lg:py-[100px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,253,139,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(201,253,139,0.07) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse at 50% 40%, #000 30%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, #000 30%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[260px] w-[520px] max-w-full -translate-x-1/2 rounded-full bg-helo-lime/15 blur-3xl"
      />
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
        <div style={ri(0)} className="reveal-item text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-helo-lime sm:text-[13px] sm:tracking-[0.18em]">
          Como a Helô funciona
        </div>
        <h2 style={ri(1)} className="reveal-item mx-auto mt-4 mb-8 max-w-[720px] text-center font-display text-[26px] font-bold leading-[1.3] text-helo-cream sm:mb-14 sm:text-[32px] lg:text-[36px] lg:leading-[1.25]">
          Do primeiro &ldquo;oi&rdquo; ao paciente qualificado — sem você operar.
        </h2>
        </Reveal>
        <Reveal className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-[22px] lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              style={ri(i)}
              className="reveal-item rounded-2xl transition-transform duration-200 hover:-translate-y-1 sm:p-2"
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-[32px] font-bold text-helo-lime opacity-60 sm:text-[40px]">
                  {s.n}
                </span>
                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    style={ri(i)}
                    className="reveal-line hidden h-px flex-1 bg-gradient-to-r from-helo-lime/50 to-transparent lg:block"
                  />
                )}
              </div>
              <div className="my-2 text-[16px] font-semibold text-helo-cream sm:my-2.5 sm:text-[17px]">
                {s.title}
              </div>
              <div className="text-sm leading-relaxed text-[#dcf0d4]">
                {s.body}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
