const CARDS = [
  {
    icon: "📲",
    quote: "O lead chamou de madrugada e só vimos de manhã.",
    body: "Lead de rede social não espera. Se não responde em minutos, ele já escreveu pra outra clínica.",
  },
  {
    icon: "💬",
    quote: "A recepção responde quando dá, não quando o paciente precisa.",
    body: "Sem processo, o atendimento depende de quem está livre no momento — e isso varia.",
  },
  {
    icon: "🗓️",
    quote: "Marcamos consulta com quem nem tinha perfil pro tratamento.",
    body: "Sem qualificação, a agenda enche de casos que não convertem em venda.",
  },
  {
    icon: "💸",
    quote: "Invisto em anúncio mas não sei o que está funcionando.",
    body: "Sem registro de conversa, é impossível saber onde o funil realmente vaza.",
  },
  {
    icon: "🔁",
    quote: "O lead esfriou e ninguém fez o follow-up.",
    body: "Lead que só precisava de mais um contato vira prejuízo por falta de cadência.",
  },
  {
    icon: "🧑‍⚕️",
    quote: "Quero vender mais sem contratar mais gente pro WhatsApp.",
    body: "Escalar atendimento manualmente custa salário. Escalar com a Helô, não.",
  },
];

export function RecognitionCards() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-helo-green sm:text-[13px] sm:tracking-[0.18em]">
          Para quem é a Helô
        </div>
        <h2 className="mx-auto mt-4 mb-8 max-w-[680px] text-center font-display text-[26px] font-bold leading-[1.3] sm:mb-14 sm:text-[32px] lg:text-[36px] lg:leading-[1.25]">
          Reconhece alguma dessas situações?
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[22px] lg:grid-cols-3">
          {CARDS.map((c) => (
            <div
              key={c.quote}
              className="rounded-[22px] border border-[#e7f3d6] bg-white p-5 sm:p-[26px]"
            >
              <div className="text-2xl">{c.icon}</div>
              <div className="mb-2 mt-3 font-semibold italic">
                &ldquo;{c.quote}&rdquo;
              </div>
              <div className="text-sm leading-relaxed text-[#5a6b5e]">
                {c.body}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
