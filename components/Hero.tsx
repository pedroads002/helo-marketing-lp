import { Sparkles } from "lucide-react";
import { LogoAvatar } from "./Logo";
import { HeroChat } from "./HeroChat";
import { Reveal } from "./Reveal";
import { CountUp } from "./CountUp";
import { ri } from "@/lib/reveal";
import { WHATSAPP_LINK } from "@/lib/constants";

const STATS: {
  value: string;
  count?: { to: number; suffix: string };
  label: string;
}[] = [
  { value: "24h", count: { to: 24, suffix: "h" }, label: "Atendimento ativo, 7 dias por semana" },
  { value: "Segundos", label: "Tempo de resposta ao paciente" },
  { value: "0", label: "Pacientes esquecidos sem resposta" },
  { value: "100%", count: { to: 100, suffix: "%" }, label: "Conversas registradas e rastreáveis" },
];

export function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-14"
      style={{
        backgroundImage:
          "radial-gradient(rgba(65,117,74,0.14) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        backgroundPosition: "-12px -12px",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-4 -z-10 h-[260px] w-[260px] animate-aurora-a rounded-full bg-helo-lime/50 blur-3xl will-change-transform motion-reduce:animate-none sm:h-[380px] sm:w-[380px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-32 -z-10 h-[280px] w-[280px] animate-aurora-b rounded-full bg-helo-lilac/30 blur-3xl will-change-transform motion-reduce:animate-none sm:h-[440px] sm:w-[440px]"
      />
      <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-10 lg:flex-row lg:items-center lg:gap-14">
        <div className="min-w-0 w-full lg:flex-1 lg:basis-[520px]">
          <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-2xl border border-helo-green/15 bg-white/70 px-3 py-1.5 text-[11px] font-semibold uppercase leading-snug tracking-[0.12em] text-helo-green backdrop-blur-sm sm:mb-5 sm:rounded-full sm:px-4 sm:py-2 sm:text-[12px] sm:tracking-[0.16em]">
            <Sparkles
              size={15}
              strokeWidth={2.25}
              aria-hidden="true"
              className="shrink-0 text-helo-lilac"
            />
            Assistente de IA para clínicas de saúde e estética
          </div>
          <h1 className="mb-4 text-balance font-display text-[32px] font-bold leading-[1.15] sm:mb-5 sm:text-[42px] lg:mb-[22px] lg:text-[52px] lg:leading-[1.12]">
            Seu paciente chama no WhatsApp.
            <br />
            <span className="text-gradient">A Helô já responde.</span>
          </h1>
          <p className="mb-6 max-w-[520px] text-[15px] leading-relaxed text-[#3a5543] sm:mb-8 sm:text-lg">
            Enquanto sua equipe está ocupada, a Helô atende, conduz a
            conversa e já deixa o paciente pronto para fechar — 24 horas por
            dia, direto no WhatsApp.
          </p>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-[18px]">
            <a
              href={WHATSAPP_LINK}
              className="inline-flex items-center gap-2.5 rounded-full bg-helo-green-mid px-6 py-3.5 text-[15px] font-semibold text-helo-cream shadow-[0_10px_24px_rgba(47,107,63,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-helo-green-dark hover:shadow-[0_14px_28px_rgba(47,107,63,0.32)] sm:px-[30px] sm:py-4 sm:text-base"
            >
              Falar com a Helô agora →
            </a>
            <span className="text-sm font-medium text-helo-green">
              Veja a Helô atendendo um paciente de verdade
            </span>
          </div>
        </div>

        <div className="hero-tilt relative z-10 w-full max-w-[420px] rounded-[24px] bg-gradient-to-br from-[#dff6c6] to-[#e7ddfb] p-5 sm:rounded-[28px] sm:p-7 lg:flex-1 lg:basis-[380px]">
          <div className="flex flex-col gap-3 rounded-[18px] bg-white/95 p-4 shadow-[0_20px_40px_rgba(47,107,63,0.14)] backdrop-blur-sm sm:p-[18px]">
            <div className="flex items-center gap-2.5 border-b border-[#eef3e6] pb-2.5">
              <LogoAvatar size={28} />
              <span className="text-sm font-semibold">Helô · agora</span>
              <span className="ml-auto flex items-center gap-1.5 text-[11px] font-medium text-helo-green">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-helo-green-mid opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-helo-green-mid" />
                </span>
                online
              </span>
            </div>
            <HeroChat />
          </div>
        </div>
      </div>

      <Reveal className="mx-auto mt-8 grid max-w-[1180px] grid-cols-2 gap-3 sm:mt-[52px] sm:flex sm:flex-wrap sm:gap-5">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            style={ri(i)}
            className="reveal-item rounded-2xl border border-[#e7f3d6] bg-white px-4 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-helo-lime hover:shadow-[0_12px_24px_rgba(65,117,74,0.12)] sm:min-w-[150px] sm:flex-1 sm:rounded-[22px] sm:px-6 sm:py-6"
          >
            <div className="font-display text-[22px] font-bold text-helo-green-mid sm:text-[30px]">
              {s.count ? (
                <CountUp to={s.count.to} suffix={s.count.suffix} />
              ) : (
                s.value
              )}
            </div>
            <div className="mt-1 text-[11.5px] text-helo-green sm:text-[13px]">{s.label}</div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
