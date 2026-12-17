import {
  MoonStar,
  Clock,
  CalendarX,
  BarChart3,
  RefreshCw,
  Stethoscope,
} from "lucide-react";
import { IconBadge } from "./IconBadge";
import { Reveal } from "./Reveal";
import { ri } from "@/lib/reveal";

const CARDS = [
  {
    icon: MoonStar,
    quote: "O paciente chamou de madrugada e só vimos de manhã.",
    body: "Paciente de rede social não espera. Se não responde em minutos, ele já escreveu pra outra clínica.",
  },
  {
    icon: Clock,
    quote: "A recepção responde quando dá, não quando o paciente precisa.",
    body: "Sem processo, o atendimento depende de quem está livre no momento — e isso varia.",
  },
  {
    icon: CalendarX,
    quote: "Marcamos consulta com quem nem tinha perfil pro tratamento.",
    body: "Sem qualificação, a agenda enche de casos que não convertem em venda.",
  },
  {
    icon: BarChart3,
    quote: "Invisto em anúncio mas não sei o que está funcionando.",
    body: "Sem registro de conversa, é impossível saber onde o funil realmente vaza.",
  },
  {
    icon: RefreshCw,
    quote: "O paciente esfriou e ninguém fez o follow-up.",
    body: "Paciente que só precisava de mais um contato vira prejuízo por falta de cadência.",
  },
  {
    icon: Stethoscope,
    quote: "Quero vender mais sem contratar mais gente pro WhatsApp.",
    body: "Escalar atendimento manualmente custa salário. Escalar com a Helô, não.",
  },
];

export function RecognitionCards() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
        <div style={ri(0)} className="reveal-item text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-helo-green sm:text-[13px] sm:tracking-[0.18em]">
          Para quem é a Helô
        </div>
        <h2 style={ri(1)} className="reveal-item mx-auto mt-4 mb-8 max-w-[680px] text-center font-display text-[26px] font-bold leading-[1.3] sm:mb-14 sm:text-[32px] lg:text-[36px] lg:leading-[1.25]">
          Reconhece alguma dessas situações?
        </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[22px] lg:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal key={c.quote} className="h-full">
            <div
              style={ri(i % 3)}
              className="reveal-item h-full rounded-[22px] border border-[#e7f3d6] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(65,117,74,0.1)] sm:p-[26px]"
            >
              <IconBadge icon={c.icon} size={44} />
              <div className="mb-2 mt-3 font-semibold italic">
                &ldquo;{c.quote}&rdquo;
              </div>
              <div className="text-sm leading-relaxed text-[#5a6b5e]">
                {c.body}
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
