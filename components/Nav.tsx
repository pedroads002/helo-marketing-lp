import { SmileyIcon } from "./SmileyIcon";
import { WHATSAPP_LINK } from "@/lib/constants";

export function Nav() {
  return (
    <nav className="mx-auto flex max-w-[1180px] items-center justify-between px-8 py-5">
      <div className="flex items-center gap-2">
        <SmileyIcon />
        <span className="font-display text-2xl font-bold text-helo-green-mid">
          helo
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-7 text-sm font-medium">
        <a href="#como-funciona">Como funciona</a>
        <a href="#duvidas">Dúvidas</a>
        <a
          href={WHATSAPP_LINK}
          className="rounded-full bg-helo-green-mid px-5 py-2.5 font-semibold text-helo-cream"
        >
          Falar com a Helô
        </a>
      </div>
    </nav>
  );
}
