import { WHATSAPP_LINK } from "@/lib/constants";

export function FinalCta() {
  return (
    <section
      className="px-5 py-16 sm:px-8 sm:py-20 lg:py-[110px]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(65,117,74,0.12) 1px, transparent 1px), linear-gradient(to bottom right, #dff6c6, #e7ddfb)",
        backgroundSize: "24px 24px, 100% 100%",
      }}
    >
      <div className="mx-auto max-w-[640px] text-center">
        <h2 className="mb-3 font-display text-[26px] font-bold leading-[1.3] sm:mb-[18px] sm:text-[30px] lg:text-[38px] lg:leading-[1.25]">
          Pare de perder pacientes por demora.
        </h2>
        <p className="mb-7 text-[15px] leading-relaxed text-[#3a5543] sm:mb-8 sm:text-base">
          Fale com a Helô agora mesmo e veja, na prática, como ela atenderia
          o seu próximo paciente.
        </p>
        <a
          href={WHATSAPP_LINK}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-helo-green-mid px-7 py-4 text-[15px] font-semibold text-helo-cream shadow-[0_10px_24px_rgba(47,107,63,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-helo-green-dark hover:shadow-[0_14px_28px_rgba(47,107,63,0.32)] sm:w-auto sm:px-9 sm:py-[18px] sm:text-[17px]"
        >
          Falar com a Helô no WhatsApp →
        </a>
      </div>
    </section>
  );
}
