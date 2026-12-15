const STEPS = [
  {
    n: "01",
    title: "Responde na hora",
    body: "A Helô recebe a mensagem e já acolhe o lead, 24h, todo santo dia — sem depender de ninguém estar disponível.",
  },
  {
    n: "02",
    title: "Conduz a conversa",
    body: "Faz as perguntas certas: área de atuação, se já tem alguma solução, principal dificuldade, estrutura do negócio.",
  },
  {
    n: "03",
    title: "Entrega pronto pro fechamento",
    body: "Quando o lead está qualificado, seu time recebe um resumo organizado — nome, contexto, prioridades — pra fechar.",
  },
  {
    n: "04",
    title: "Sai de cena com um humano",
    body: "No instante em que alguém do seu time assume a conversa, a Helô pausa sozinha. Sem sobreposição, sem robô atrapalhando.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-helo-green-mid px-5 py-16 sm:px-8 sm:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-helo-lime sm:text-[13px] sm:tracking-[0.18em]">
          Como a Helô funciona
        </div>
        <h2 className="mx-auto mt-4 mb-8 max-w-[720px] text-center font-display text-[26px] font-bold leading-[1.3] text-helo-cream sm:mb-14 sm:text-[32px] lg:text-[36px] lg:leading-[1.25]">
          Do primeiro &ldquo;oi&rdquo; ao lead qualificado — sem você operar.
        </h2>
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-[22px] lg:grid-cols-4">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl transition-transform duration-200 hover:-translate-y-1 sm:p-2"
            >
              <div className="font-display text-[32px] font-bold text-helo-lime opacity-60 sm:text-[40px]">
                {s.n}
              </div>
              <div className="my-2 text-[16px] font-semibold text-helo-cream sm:my-2.5 sm:text-[17px]">
                {s.title}
              </div>
              <div className="text-sm leading-relaxed text-[#dcf0d4]">
                {s.body}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
