import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-helo-green-dark px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center gap-4 text-center text-[13px] text-[#dcf0d4] sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div className="flex items-center gap-3">
          <LogoMark size={34} variant="lime" />
          <span className="font-display text-[18px] font-bold leading-none text-helo-cream">
            Helô - Herval AI
          </span>
        </div>
        <div className="flex flex-col items-center gap-1 sm:items-end">
          <div className="flex flex-wrap items-center justify-center gap-x-6 sm:justify-end">
            <a
              href="/sobre"
              className="inline-flex min-h-[44px] items-center font-medium text-helo-cream underline decoration-helo-lime/60 decoration-2 underline-offset-4 transition-colors hover:decoration-helo-lime"
            >
              Sobre a Helô
            </a>
            <a
              href="/privacidade"
              className="inline-flex min-h-[44px] items-center font-medium text-helo-cream underline decoration-helo-lime/60 decoration-2 underline-offset-4 transition-colors hover:decoration-helo-lime"
            >
              Política de Privacidade
            </a>
          </div>
          <div className="text-[#dcf0d4]/70">
            © 2026 Helô. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}
