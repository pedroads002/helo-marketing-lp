import { SmileyIcon } from "./SmileyIcon";
import { WHATSAPP_LINK } from "@/lib/constants";

const STATS = [
  { value: "24h", label: "Atendimento ativo, todo santo dia" },
  { value: "Segundos", label: "Tempo de resposta ao lead" },
  { value: "0", label: "Leads esquecidos sem resposta" },
  { value: "100%", label: "Conversas registradas e rastreáveis" },
];

export function Hero() {
  return (
    <section className="px-8 pb-10 pt-14">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-14">
        <div className="min-w-0 flex-1 basis-[520px]">
          <div className="mb-[18px] text-[13px] font-semibold uppercase tracking-[0.18em] text-helo-green">
            Assistente de IA para clínicas de saúde e estética
          </div>
          <h1 className="mb-[22px] font-display text-[52px] font-bold leading-[1.12]">
            Seu lead chama no Instagram.
            <br />
            <span className="text-gradient">A Helô já responde.</span>
          </h1>
          <p className="mb-8 max-w-[520px] text-lg leading-relaxed text-[#3a5543]">
            Enquanto sua equipe está ocupada, a Helô atende, conduz a
            conversa e já deixa o lead pronto para fechar — 24 horas por
            dia, direto no WhatsApp.
          </p>
          <div className="flex flex-wrap items-center gap-[18px]">
            <a
              href={WHATSAPP_LINK}
              className="inline-flex items-center gap-2.5 rounded-full bg-helo-green-mid px-[30px] py-4 text-base font-semibold text-helo-cream shadow-[0_10px_24px_rgba(47,107,63,0.25)]"
            >
              Falar com a Helô agora →
            </a>
            <span className="text-sm font-medium text-helo-green">
              Veja a Helô funcionando de verdade, sem compromisso
            </span>
          </div>
        </div>

        <div className="min-w-[280px] max-w-[420px] flex-1 basis-[380px] rounded-[28px] bg-gradient-to-br from-[#dff6c6] to-[#e7ddfb] p-7">
          <div className="flex flex-col gap-3 rounded-[18px] bg-white p-[18px] shadow-[0_20px_40px_rgba(47,107,63,0.12)]">
            <div className="flex items-center gap-2 border-b border-[#eef3e6] pb-2.5">
              <SmileyIcon size={22} />
              <span className="text-sm font-semibold">Helô · agora</span>
            </div>
            <div className="max-w-[88%] self-start rounded-[14px] rounded-bl-[2px] bg-[#f1f7ea] px-3.5 py-2.5 text-[13.5px]">
              Oi! Recebemos sua mensagem — aqui é a equipe. Como você se
              chama?
            </div>
            <div className="max-w-[88%] self-end rounded-[14px] rounded-br-[2px] bg-[#dff6c6] px-3.5 py-2.5 text-[13.5px]">
              Juliana, sou dona de uma clínica odonto
            </div>
            <div className="max-w-[88%] self-start rounded-[14px] rounded-bl-[2px] bg-[#f1f7ea] px-3.5 py-2.5 text-[13.5px]">
              Juliana, qual sua área de atuação e qual tem sido sua maior
              dificuldade hoje?
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-[52px] flex max-w-[1180px] flex-wrap gap-5">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="flex-1 min-w-[150px] rounded-[22px] border border-[#e7f3d6] bg-white px-6 py-6 text-center"
          >
            <div className="font-display text-[30px] font-bold text-helo-green-mid">
              {s.value}
            </div>
            <div className="mt-1 text-[13px] text-helo-green">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
