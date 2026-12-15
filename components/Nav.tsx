import { SmileyIcon } from "./SmileyIcon";
import { WHATSAPP_LINK } from "@/lib/constants";

export function Nav() {
  return (
    <nav className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
      <div className="flex items-center gap-2">
        <SmileyIcon size={26} />
        <span className="font-display text-xl font-bold text-helo-green-mid sm:text-2xl">
          helo
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-7 text-sm font-medium">
        <a href="#como-funciona" className="hidden md:inline">
          Como funciona
        </a>
        <a href="#duvidas" className="hidden md:inline">
          Dúvidas
        </a>
        <a
          href={WHATSAPP_LINK}
          className="rounded-full bg-helo-green-mid px-4 py-2 text-[13px] font-semibold text-helo-cream sm:px-5 sm:py-2.5 sm:text-sm"
        >
          Falar com a Helô
        </a>
      </div>
    </nav>
  );
}
