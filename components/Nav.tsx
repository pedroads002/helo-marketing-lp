import { Logo } from "./Logo";
import { WHATSAPP_LINK } from "@/lib/constants";

export function Nav({ current }: { current?: "sobre" }) {
  return (
    <nav className="sticky top-0 z-20 border-b border-[#e7f3d6]/0 bg-helo-cream/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-3 sm:px-8 sm:py-4">
        <Logo size={38} />
        <div className="flex flex-wrap items-center gap-5 text-sm font-medium md:gap-7">
          <a href="/#como-funciona" className="hidden md:inline">
            Como funciona
          </a>
          <a href="/#duvidas" className="hidden md:inline">
            Dúvidas
          </a>
          <a
            href="/sobre"
            aria-current={current === "sobre" ? "page" : undefined}
            className={`inline-flex min-h-[44px] items-center ${current === "sobre" ? "font-semibold text-helo-green-mid underline decoration-helo-lime decoration-2 underline-offset-[6px]" : ""}`}
          >
            Sobre
          </a>
          <a
            href={WHATSAPP_LINK}
            className="rounded-full bg-helo-green-mid px-4 py-2 text-[13px] font-semibold text-helo-cream transition-all duration-200 hover:bg-helo-green-dark active:translate-y-px sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Falar com a Helô
          </a>
        </div>
      </div>
    </nav>
  );
}
