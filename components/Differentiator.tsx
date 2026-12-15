import { WHATSAPP_LINK } from "@/lib/constants";

const TILES = [
  { title: "Instantâneo", sub: "Primeira resposta ao lead" },
  { title: "Estruturado", sub: "Roteiro de qualificação completo" },
  { title: "Automático", sub: "Aviso ao time já pronto pra fechar" },
  { title: "Sem conflito", sub: "Pausa sozinha com humano na conversa" },
];

export function Differentiator() {
  return (
    <section className="px-8 py-[100px]">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-16">
        <div className="min-w-0 flex-1 basis-[440px]">
          <div className="text-[13px] font-semibold uppercase tracking-[0.18em] text-helo-green">
            Por que a Helô
          </div>
          <h2 className="my-4 font-display text-[34px] font-bold leading-[1.3]">
            Não é só um chatbot.
            <br />
            <span className="text-gradient">É operação comercial.</span>
          </h2>
          <p className="mb-7 text-base leading-relaxed text-[#3a5543]">
            A maioria dos sistemas entrega a ferramenta e deixa você operar
            sozinho. A Helô conduz a conversa inteira — e sabe exatamente a
            hora de passar o bastão pro seu time.
          </p>
          <a
            href={WHATSAPP_LINK}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-helo-green-mid px-6 py-3.5 text-[15px] font-semibold text-helo-green-mid"
          >
            Ver a Helô em ação →
          </a>
        </div>
        <div className="grid min-w-[280px] flex-1 basis-[380px] grid-cols-2 gap-[18px]">
          {TILES.map((t) => (
            <div
              key={t.title}
              className="rounded-[22px] border border-[#e7f3d6] bg-white px-6 py-6 text-center"
            >
              <div className="font-display text-[26px] font-bold text-helo-green-mid">
                {t.title}
              </div>
              <div className="mt-1.5 text-[13px] text-helo-green">
                {t.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
