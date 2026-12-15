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
    <section id="como-funciona" className="bg-helo-green-mid px-8 py-[100px]">
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center text-[13px] font-semibold uppercase tracking-[0.18em] text-helo-lime">
          Como a Helô funciona
        </div>
        <h2 className="mx-auto mt-4 mb-14 max-w-[720px] text-center font-display text-[36px] font-bold leading-[1.25] text-helo-cream">
          Do primeiro &ldquo;oi&rdquo; ao lead qualificado — sem você operar.
        </h2>
        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n} className="p-2">
              <div className="font-display text-[40px] font-bold text-helo-lime opacity-60">
                {s.n}
              </div>
              <div className="my-2.5 text-[17px] font-semibold text-helo-cream">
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
