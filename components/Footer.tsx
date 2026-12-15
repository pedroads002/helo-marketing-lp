import { SmileyIcon } from "./SmileyIcon";

export function Footer() {
  return (
    <footer className="bg-helo-green-dark px-8 py-10">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 text-[13px] text-[#dcf0d4]">
        <div className="flex items-center gap-2">
          <SmileyIcon bg="#c9fd8b" fg="#1f3b27" size={20} />
          <span className="font-display text-[17px] font-bold text-helo-cream">
            Helô
          </span>
          <span className="opacity-70">— Helô · Herval AI</span>
        </div>
        <div>© 2026 Helô. Todos os direitos reservados.</div>
      </div>
    </footer>
  );
}
