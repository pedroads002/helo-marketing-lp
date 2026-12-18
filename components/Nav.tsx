import { Logo } from "./Logo";
import { WHATSAPP_LINK } from "@/lib/constants";

export function Nav() {
  return (
    <nav className="sticky top-0 z-20 border-b border-[#e7f3d6]/0 bg-helo-cream/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-3 sm:px-8 sm:py-4">
        <Logo size={38} />
        <div className="flex flex-wrap items-center gap-7 text-sm font-medium">
          <a href="/#como-funciona" className="hidden md:inline">
            Como funciona
          </a>
          <a href="/#duvidas" className="hidden md:inline">
            Dúvidas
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
