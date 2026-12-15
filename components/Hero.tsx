import { LogoAvatar } from "./Logo";
import { WHATSAPP_LINK } from "@/lib/constants";

const STATS = [
  { value: "24h", label: "Atendimento ativo, 7 dias por semana" },
  { value: "Segundos", label: "Tempo de resposta ao lead" },
  { value: "0", label: "Leads esquecidos sem resposta" },
  { value: "100%", label: "Conversas registradas e rastreáveis" },
];

const MESSAGES = [
  { from: "lead", text: "Olá, gostaria de mais informações sobre a Blefaro, por favor." },
  { from: "helo", text: "Oi! Tudo bem? Muito prazer, aqui é a Helô. Antes de seguir com seu atendimento, como você se chama?" },
  { from: "lead", text: "Jaqueline" },
  { from: "helo", text: "Perfeito, Jaqueline. Me diga: o que mais te incomoda hoje?" },
  { from: "lead", text: "Tenho bastante pele acima das pálpebras" },
  { from: "helo", text: "Entendo, Jaqueline. Esse excesso costuma pesar no olhar e incomodar bastante no dia a dia. Há quanto tempo você sente isso?" },
  { from: "lead", text: "Desde adolescente... mas com 42 anos, e em processo de perda de peso, ficou mais evidente" },
  { from: "helo", text: "Faz todo sentido, Jaqueline. Com a perda de peso, esse excesso costuma mesmo ficar mais evidente." },
  { from: "helo", text: "Casos como o seu são mais comuns do que imagina! O que mais te incomoda hoje quando você se olha?" },
] as const;

export function Hero() {
  return (
    <section
      className="relative overflow-hidden px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-14"
      style={{
        backgroundImage:
          "radial-gradient(rgba(65,117,74,0.14) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        backgroundPosition: "-12px -12px",
      }}
    >
      <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-10 lg:flex-row lg:items-center lg:gap-14">
        <div className="min-w-0 w-full lg:flex-1 lg:basis-[520px]">
          <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-helo-green sm:mb-[18px] sm:text-[13px] sm:tracking-[0.18em]">
            Assistente de IA para clínicas de saúde e estética
          </div>
          <h1 className="mb-4 font-display text-[32px] font-bold leading-[1.15] sm:mb-5 sm:text-[42px] lg:mb-[22px] lg:text-[52px] lg:leading-[1.12]">
            Seu lead chama no WhatsApp.
            <br />
            <span className="text-gradient">A Helô já responde.</span>
          </h1>
          <p className="mb-6 max-w-[520px] text-[15px] leading-relaxed text-[#3a5543] sm:mb-8 sm:text-lg">
            Enquanto sua equipe está ocupada, a Helô atende, conduz a
            conversa e já deixa o lead pronto para fechar — 24 horas por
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
              Veja a Helô atendendo um lead de verdade
            </span>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-[420px] rounded-[24px] bg-gradient-to-br from-[#dff6c6] to-[#e7ddfb] p-5 sm:rounded-[28px] sm:p-7 lg:flex-1 lg:basis-[380px]">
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
            <div className="relative">
              <div className="flex max-h-[320px] flex-col gap-3 overflow-y-auto pr-1 [scrollbar-width:thin] sm:max-h-[360px]">
                {MESSAGES.map((m, i) =>
                  m.from === "helo" ? (
                    <div key={i} className="flex max-w-[92%] items-end gap-1.5 self-start">
                      <LogoAvatar size={20} />
                      <div className="rounded-[14px] rounded-bl-[2px] bg-[#f1f7ea] px-3.5 py-2.5 text-[13px] sm:text-[13.5px]">
                        {m.text}
                      </div>
                    </div>
                  ) : (
                    <div
                      key={i}
                      className="max-w-[88%] self-end rounded-[14px] rounded-br-[2px] bg-helo-green-mid px-3.5 py-2.5 text-[13px] text-helo-cream sm:text-[13.5px]"
                    >
                      {m.text}
                    </div>
                  )
                )}
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-white/70 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 grid max-w-[1180px] grid-cols-2 gap-3 sm:mt-[52px] sm:flex sm:flex-wrap sm:gap-5">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-[#e7f3d6] bg-white px-4 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-helo-lime hover:shadow-[0_12px_24px_rgba(65,117,74,0.12)] sm:min-w-[150px] sm:flex-1 sm:rounded-[22px] sm:px-6 sm:py-6"
          >
            <div className="font-display text-[22px] font-bold text-helo-green-mid sm:text-[30px]">
              {s.value}
            </div>
            <div className="mt-1 text-[11.5px] text-helo-green sm:text-[13px]">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
