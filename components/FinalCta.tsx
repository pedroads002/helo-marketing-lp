import { WHATSAPP_LINK } from "@/lib/constants";

export function FinalCta() {
  return (
    <section className="bg-gradient-to-br from-[#dff6c6] to-[#e7ddfb] px-8 py-[110px]">
      <div className="mx-auto max-w-[640px] text-center">
        <h2 className="mb-[18px] font-display text-[38px] font-bold leading-[1.25]">
          Pare de perder lead por demora.
        </h2>
        <p className="mb-8 text-base leading-relaxed text-[#3a5543]">
          Fale com a Helô agora mesmo e veja, na prática, como ela atenderia
          o seu próximo lead.
        </p>
        <a
          href={WHATSAPP_LINK}
          className="inline-flex items-center gap-2.5 rounded-full bg-helo-green-mid px-9 py-[18px] text-[17px] font-semibold text-helo-cream shadow-[0_10px_24px_rgba(47,107,63,0.25)]"
        >
          Falar com a Helô no WhatsApp →
        </a>
      </div>
    </section>
  );
}
