import { WHATSAPP_LINK } from "@/lib/constants";

const TILES = [
  { title: "Instantâneo", sub: "Primeira resposta ao paciente" },
  { title: "Estruturado", sub: "Roteiro de qualificação completo" },
  { title: "Automático", sub: "Aviso ao time já pronto pra fechar" },
  { title: "Sem conflito", sub: "Pausa sozinha com humano na conversa" },
];

export function Differentiator() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20 lg:py-[100px]">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-10 lg:flex-row lg:flex-wrap lg:items-center lg:gap-16">
        <div className="min-w-0 lg:flex-1 lg:basis-[440px]">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-helo-green sm:text-[13px] sm:tracking-[0.18em]">
            Por que a Helô
          </div>
          <h2 className="my-3 font-display text-[26px] font-bold leading-[1.3] sm:my-4 sm:text-[30px] lg:text-[34px]">
            Não é só um chatbot.
            <br />
            <span className="text-gradient">É operação comercial.</span>
          </h2>
          <p className="mb-6 text-[15px] leading-relaxed text-[#3a5543] sm:mb-7 sm:text-base">
            A maioria dos sistemas entrega a ferramenta e deixa você operar
            sozinho. A Helô conduz a conversa inteira — e sabe exatamente a
            hora de passar o bastão pro seu time.
          </p>
          <a
            href={WHATSAPP_LINK}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-helo-green-mid px-6 py-3.5 text-[15px] font-semibold text-helo-green-mid transition-all duration-200 hover:bg-helo-green-mid hover:text-helo-cream"
          >
            Ver a Helô em ação →
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-[18px] lg:min-w-[280px] lg:flex-1 lg:basis-[380px]">
          {TILES.map((t) => (
            <div
              key={t.title}
              className="rounded-2xl border border-[#e7f3d6] bg-white px-3 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-helo-lime hover:shadow-[0_12px_24px_rgba(65,117,74,0.12)] sm:rounded-[22px] sm:px-6 sm:py-6"
            >
              <div className="font-display text-[19px] font-bold text-helo-green-mid sm:text-[26px]">
                {t.title}
              </div>
              <div className="mt-1 text-[11.5px] text-helo-green sm:mt-1.5 sm:text-[13px]">
                {t.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
