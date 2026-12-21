import type { Metadata } from "next";
import { ArrowLeft, ChevronDown, ShieldCheck } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { IconBadge } from "@/components/IconBadge";
import {
  PRIVACY,
  type PrivacyBlock,
  type PrivacySection,
} from "@/lib/privacy-content";
import { shareMeta } from "@/lib/seo";

const TITLE = "Política de Privacidade | Helô";
const DESCRIPTION =
  "Como a Helô trata dados pessoais: quais dados, para quais finalidades, com quem são compartilhados e como exercer seus direitos (LGPD).";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...shareMeta({ title: TITLE, description: DESCRIPTION, path: "/privacidade" }),
};

const EMAIL = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

/** Texto com e-mails clicáveis; o conteúdo em si não é alterado. */
function Text({ children }: { children: string }) {
  return (
    <>
      {children.split(EMAIL).map((part, i) =>
        i % 2 === 1 ? (
          <a
            key={i}
            href={`mailto:${part}`}
            className="font-medium text-helo-green-mid underline decoration-helo-lime decoration-2 underline-offset-4 transition-colors hover:text-helo-green-dark"
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Blocks({ blocks }: { blocks: readonly PrivacyBlock[] }) {
  return (
    <div className="mt-4 space-y-4">
      {blocks.map((b, i) => {
        if (b.t === "p") {
          return (
            <p key={i} className="text-[15px] leading-[1.75] text-[#3a5543] sm:text-base sm:leading-[1.8]">
              <Text>{b.text}</Text>
            </p>
          );
        }
        if (b.t === "ul") {
          return (
            <ul key={i} className="space-y-2.5">
              {b.items.map((item) => (
                <li
                  key={item}
                  className="relative pl-6 text-[15px] leading-[1.7] text-[#3a5543] sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.62em] h-2 w-2 rounded-full bg-gradient-to-br from-helo-green-mid to-helo-lilac"
                  />
                  <Text>{item}</Text>
                </li>
              ))}
            </ul>
          );
        }
        if (b.t === "dl") {
          return (
            <dl
              key={i}
              className="space-y-3 rounded-2xl border border-[#e7f3d6] bg-white p-5 shadow-[0_8px_20px_-12px_rgba(47,107,63,0.25)] sm:p-6"
            >
              {b.rows.map(([label, value]) => (
                <div key={label} className="sm:grid sm:grid-cols-[170px_1fr] sm:gap-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-helo-green sm:pt-1">
                    {label}
                  </dt>
                  <dd className="break-words text-[15px] font-medium text-helo-green-dark">
                    <Text>{value}</Text>
                  </dd>
                </div>
              ))}
            </dl>
          );
        }
        return (
          <div
            key={i}
            className="rounded-2xl bg-gradient-to-br from-[#dff6c6] to-[#e7ddfb] p-5 sm:p-6"
          >
            <div className="font-display text-[20px] font-bold text-helo-green-dark">{b.name}</div>
            <div className="mt-1 text-[14px] text-[#3a5543]">{b.sub}</div>
          </div>
        );
      })}
    </div>
  );
}

function SectionView({ s }: { s: PrivacySection }) {
  return (
    <section
      id={`secao-${s.n}`}
      className="scroll-mt-24 border-t border-[#e7f3d6] pt-8 first:border-t-0 first:pt-0 sm:pt-10"
    >
      <h2 className="flex items-start gap-3 font-display text-[21px] font-bold leading-snug sm:text-[26px]">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-xl bg-helo-lime px-2 text-[15px] text-helo-green-dark sm:h-9 sm:min-w-9"
        >
          {s.n}
        </span>
        <span>
          <span className="sr-only">{s.n}. </span>
          {s.title}
        </span>
      </h2>
      <Blocks blocks={s.blocks} />
      {s.subs?.map((sub) => (
        <div key={sub.n} className="mt-8">
          <h3 className="border-l-4 border-helo-lime pl-3 font-display text-[18px] font-bold leading-snug sm:text-[20px]">
            {sub.n}. {sub.title}
          </h3>
          <Blocks blocks={sub.blocks} />
        </div>
      ))}
    </section>
  );
}

function TocLinks() {
  return (
    <ol className="space-y-0.5">
      {PRIVACY.sections.map((s) => (
        <li key={s.n}>
          <a
            href={`#secao-${s.n}`}
            className="flex gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] leading-snug text-[#3a5543] transition-colors hover:bg-white hover:text-helo-green-dark"
          >
            <span className="w-6 shrink-0 font-semibold text-helo-green">{s.n}.</span>
            <span>{s.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main>
        <header
          className="relative isolate overflow-hidden px-5 pb-10 pt-9 sm:px-8 sm:pb-14 sm:pt-14"
          style={{
            backgroundImage: "radial-gradient(rgba(65,117,74,0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            backgroundPosition: "-12px -12px",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
          >
            <div className="absolute -left-20 top-0 h-[240px] w-[240px] rounded-full bg-helo-lime/45 blur-3xl sm:h-[340px] sm:w-[340px]" />
            <div className="absolute -right-24 top-10 h-[240px] w-[240px] rounded-full bg-helo-lilac/25 blur-3xl sm:h-[360px] sm:w-[360px]" />
          </div>
          <div className="mx-auto max-w-[1180px]">
            <a
              href="/"
              className="mb-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-helo-green hover:text-helo-green-dark"
            >
              <ArrowLeft size={16} strokeWidth={2.25} aria-hidden="true" />
              Voltar ao início
            </a>
            <div className="flex items-start gap-4">
              <IconBadge icon={ShieldCheck} size={52} />
              <div className="min-w-0">
                <h1 className="text-balance font-display text-[32px] font-bold leading-[1.15] sm:text-[44px]">
                  Política de <span className="text-gradient">Privacidade</span>
                </h1>
                <p className="mt-2 text-[15px] font-semibold text-helo-green-mid sm:text-base">
                  {PRIVACY.product}
                </p>
                <p className="mt-1 text-sm text-helo-green">{PRIVACY.updated}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-[1180px] gap-8 px-5 pb-20 sm:px-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <details className="group rounded-2xl border border-[#e7f3d6] bg-white lg:hidden">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between px-4 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
                Índice
                <ChevronDown
                  size={20}
                  strokeWidth={2.25}
                  aria-hidden="true"
                  className="text-helo-green-mid transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <nav aria-label="Índice da política" className="border-t border-[#e7f3d6] p-2">
                <TocLinks />
              </nav>
            </details>
            <nav
              aria-label="Índice da política"
              className="hidden max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-[#e7f3d6] bg-white/70 p-3 [scrollbar-width:thin] lg:block"
            >
              <div className="px-2.5 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-helo-green">
                Índice
              </div>
              <TocLinks />
            </nav>
          </aside>

          <article className="min-w-0 max-w-[780px]">
            <div className="mt-0 space-y-4 rounded-2xl border border-[#e7f3d6] bg-white p-5 sm:p-7">
              {PRIVACY.intro.map((b, i) =>
                b.t === "p" ? (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "text-[16px] font-medium leading-[1.7] text-helo-green-dark sm:text-[17px]"
                        : "text-[15px] leading-[1.75] text-[#3a5543] sm:text-base"
                    }
                  >
                    {b.text}
                  </p>
                ) : null,
              )}
            </div>
            <div className="mt-10 space-y-8 sm:mt-12 sm:space-y-10">
              {PRIVACY.sections.map((s) => (
                <SectionView key={s.n} s={s} />
              ))}
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
