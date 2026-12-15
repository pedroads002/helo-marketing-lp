import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-helo-green-dark px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center gap-4 text-center text-[13px] text-[#dcf0d4] sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <LogoMark size={28} variant="lime" />
          <span className="font-display text-[15px] font-bold text-helo-cream">
            Helô - Herval AI©
          </span>
        </div>
        <div className="text-[#dcf0d4]/70">
          © 2026 Helô. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
