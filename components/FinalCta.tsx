import { WHATSAPP_LINK } from "@/lib/constants";
import { Reveal } from "./Reveal";
import { ri } from "@/lib/reveal";

export function FinalCta({
  title = "Pare de perder pacientes por demora.",
  text = "Fale com a Helô agora mesmo e veja, na prática, como ela atenderia o seu próximo paciente.",
  label = "Falar com a Helô no WhatsApp",
}: {
  title?: string;
  text?: string;
  label?: string;
}) {
  return (
    <section
      className="px-5 py-16 sm:px-8 sm:py-20 lg:py-[110px]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(65,117,74,0.12) 1px, transparent 1px), linear-gradient(to bottom right, #dff6c6, #e7ddfb)",
        backgroundSize: "24px 24px, 100% 100%",
      }}
    >
      <Reveal className="mx-auto max-w-[640px] text-center">
        <h2 style={ri(0)} className="reveal-item mb-3 font-display text-[26px] font-bold leading-[1.3] sm:mb-[18px] sm:text-[30px] lg:text-[38px] lg:leading-[1.25]">
          {title}
        </h2>
        <p style={ri(1)} className="reveal-item mb-7 text-[15px] leading-relaxed text-[#3a5543] sm:mb-8 sm:text-base">
          {text}
        </p>
        <a
          href={WHATSAPP_LINK}
          style={ri(2)}
          className="reveal-item inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-helo-green-mid px-7 py-4 text-[15px] font-semibold text-helo-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_10px_24px_rgba(47,107,63,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-helo-green-dark hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_14px_28px_rgba(47,107,63,0.32)] active:translate-y-0 active:shadow-[0_3px_8px_rgba(47,107,63,0.25)] sm:w-auto sm:px-9 sm:py-[18px] sm:text-[17px]"
        >
          {label}
          <span aria-hidden="true">→</span>
        </a>
      </Reveal>
    </section>
  );
}
