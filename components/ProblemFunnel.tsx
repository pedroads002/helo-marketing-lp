const STEPS = [
  { icon: "📥", label: "Lead gerado" },
  { icon: "💬", label: "Mensagem recebida" },
  { icon: "⏱️", label: "Resposta a tempo", warn: "[maior ponto de perda]" },
  { icon: "✅", label: "Qualificado" },
  { icon: "📅", label: "Agendado" },
];

export function ProblemFunnel() {
  return (
    <section className="bg-white px-8 py-[100px]">
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center text-[13px] font-semibold uppercase tracking-[0.18em] text-helo-green">
          O problema que ninguém conta
        </div>
        <h2 className="mx-auto mt-4 mb-5 max-w-[720px] text-center font-display text-[38px] font-bold leading-[1.25]">
          O dinheiro não some no anúncio.
          <br />
          <span className="text-gradient">Ele some no silêncio.</span>
        </h2>
        <p className="mx-auto mb-14 max-w-[560px] text-center text-base leading-relaxed text-[#3a5543]">
          Entre o lead clicar no anúncio e o paciente sentar na cadeira
          existe uma janela de minutos. Fora dela, ele já escreveu pra
          clínica do lado.
        </p>
        <div className="flex flex-wrap items-stretch justify-between gap-y-6 rounded-3xl bg-helo-cream p-9">
          {STEPS.map((s, i) => (
            <div key={s.label} className="contents">
              <div className="flex-1 px-2 text-center">
                <div className="text-[28px]">{s.icon}</div>
                <div className="mt-2 font-semibold">{s.label}</div>
                {s.warn && (
                  <div className="mt-1 text-xs font-semibold text-[#c0586a]">
                    {s.warn}
                  </div>
                )}
              </div>
              {i < STEPS.length - 1 && (
                <div className="self-center text-xl text-[#9db79e]">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
