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
    <section id="duvidas" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[820px]">
        <div className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-helo-green sm:text-[13px] sm:tracking-[0.18em]">
          Dúvidas frequentes
        </div>
        <h2 className="my-3 mb-8 text-center font-display text-[26px] font-bold sm:my-4 sm:mb-12 sm:text-[30px] lg:text-[34px]">
          O que a gente sempre ouve.
        </h2>
        <div className="flex flex-col gap-3">
          {ITEMS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-[#e7f3d6] bg-white px-5 py-4 transition-colors duration-200 hover:border-helo-lilac sm:rounded-[22px] sm:px-[26px] sm:py-[22px]"
            >
              <div className="mb-2 text-[15px] font-semibold sm:text-base">{item.q}</div>
              <div className="text-[14px] leading-relaxed text-[#3a5543] sm:text-[14.5px]">
                {item.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
