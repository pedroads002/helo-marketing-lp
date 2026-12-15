const ITEMS = [
  {
    q: "A Helô é só um bot de respostas prontas?",
    a: "Não. A Helô conduz um roteiro real de qualificação, entende contexto e sabe exatamente a hora de pausar pra um humano assumir — não fica repetindo script depois disso.",
  },
  {
    q: "Preciso trocar o número de WhatsApp da clínica?",
    a: "Não. A Helô entra no número que você já usa — o mesmo que está na bio do Instagram hoje.",
  },
  {
    q: "E se o lead sair do roteiro, fizer outra pergunta?",
    a: "[preencher: como a Helô lida com desvios do roteiro / perguntas fora do fluxo de qualificação]",
  },
  {
    q: "Quanto tempo leva pra colocar no ar?",
    a: "[preencher: prazo real de implementação pra um novo cliente]",
  },
];

export function Faq() {
  return (
    <section id="duvidas" className="bg-white px-8 py-[100px]">
      <div className="mx-auto max-w-[820px]">
        <div className="text-center text-[13px] font-semibold uppercase tracking-[0.18em] text-helo-green">
          Dúvidas frequentes
        </div>
        <h2 className="my-4 mb-12 text-center font-display text-[34px] font-bold">
          O que a gente sempre ouve.
        </h2>
        <div className="flex flex-col gap-3.5">
          {ITEMS.map((item) => (
            <div
              key={item.q}
              className="rounded-[22px] border border-[#e7f3d6] bg-white px-[26px] py-[22px]"
            >
              <div className="mb-2 text-base font-semibold">{item.q}</div>
              <div className="text-[14.5px] leading-relaxed text-[#3a5543]">
                {item.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
