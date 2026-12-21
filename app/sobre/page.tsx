import type { Metadata } from "next";
import {
  CalendarCheck,
  CheckCircle2,
  Compass,
  Filter,
  Handshake,
  MessageCircle,
  RefreshCw,
  Target,
  Telescope,
  BrainCircuit,
  type LucideIcon,
} from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FinalCta } from "@/components/FinalCta";
import { IconBadge } from "@/components/IconBadge";
import { LogoAvatar } from "@/components/Logo";
import { PointerTilt } from "@/components/PointerTilt";
import { Reveal } from "@/components/Reveal";
import { ri } from "@/lib/reveal";
import { shareMeta } from "@/lib/seo";

const TITLE = "Sobre a Helô | Atendimento comercial inteligente para estética avançada";
const DESCRIPTION =
  "Conheça a origem, o propósito e os diferenciais da Helô, solução de atendimento comercial inteligente desenvolvida para clínicas de estética avançada.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...shareMeta({ title: TITLE, description: DESCRIPTION, path: "/sobre" }),
};

const KICKER =
  "text-[11px] font-semibold uppercase tracking-[0.14em] sm:text-[13px] sm:tracking-[0.18em]";
const H2 =
  "font-display text-[26px] font-bold leading-[1.3] sm:text-[32px] lg:text-[36px] lg:leading-[1.25]";
const BODY = "text-[15px] leading-[1.75] sm:text-base sm:leading-[1.8]";
const SECTION = "px-5 py-16 sm:px-8 sm:py-20 lg:py-[100px]";

// Etapas citadas no texto do propósito ("do primeiro contato até ... acompanhamento").
const JOURNEY: { icon: LucideIcon; label: string }[] = [
  { icon: MessageCircle, label: "Primeiro contato" },
  { icon: Filter, label: "Qualificação" },
  { icon: CalendarCheck, label: "Agendamento" },
  { icon: CheckCircle2, label: "Confirmação" },
  { icon: RefreshCw, label: "Acompanhamento" },
];

const PILLARS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Target,
    title: "Especialização em estética avançada",
    text: "Desenvolvida a partir do conhecimento das particularidades e dos desafios comerciais desse mercado.",
  },
  {
    icon: BrainCircuit,
    title: "Inteligência comercial, não apenas automação",
    text: "Além de responder mensagens, a Helô apoia a condução de conversas, a qualificação de oportunidades e o acompanhamento da jornada comercial.",
  },
  {
    icon: Handshake,
    title: "Tecnologia que complementa a equipe",
    text: "A Helô apoia a equipe comercial da clínica, assumindo etapas do atendimento e encaminhando oportunidades para que os especialistas humanos atuem nos momentos mais importantes.",
  },
];

export default function SobrePage() {
  return (
    <>
      <Nav current="sobre" />
      <main>
        {/* 1. Apresentação institucional */}
        <header
          className="relative isolate overflow-hidden px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-16"
          style={{
            backgroundImage: "radial-gradient(rgba(65,117,74,0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            backgroundPosition: "-12px -12px",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_60%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,#000_60%,transparent)]"
          >
            <div className="absolute -left-24 top-2 h-[260px] w-[260px] rounded-full bg-helo-lime/50 blur-3xl sm:h-[380px] sm:w-[380px]" />
            <div className="absolute -right-24 top-24 h-[280px] w-[280px] rounded-full bg-helo-lilac/30 blur-3xl sm:h-[440px] sm:w-[440px]" />
          </div>
          <div className="mx-auto flex max-w-[1180px] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
            <div className="min-w-0 lg:max-w-[720px]">
              <h1>
                <span className={`${KICKER} mb-4 block text-helo-green`}>Sobre a Helô</span>
                <span className="sr-only">. </span>
                <span className="block text-balance font-display text-[30px] font-bold leading-[1.18] sm:text-[42px] lg:text-[50px] lg:leading-[1.12]">
                  Nascemos para transformar o atendimento comercial na{" "}
                  <span className="text-gradient">estética avançada.</span>
                </span>
              </h1>
              <p className="mt-5 max-w-[620px] text-[15px] leading-relaxed text-[#3a5543] sm:mt-6 sm:text-lg">
                A Helô é uma solução de atendimento comercial inteligente desenvolvida para
                clínicas de estética avançada. Unimos tecnologia, estratégia comercial e
                conhecimento do mercado para ajudar clínicas a conduzirem cada oportunidade
                com mais agilidade, proximidade e eficiência.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="hero-tilt hidden shrink-0 rounded-[28px] bg-gradient-to-br from-[#dff6c6] to-[#e7ddfb] p-9 shadow-[0_20px_40px_rgba(47,107,63,0.14)] lg:block"
            >
              <LogoAvatar size={150} />
            </div>
          </div>
        </header>

        {/* 2. Nossa origem */}
        <section className={`bg-white ${SECTION}`}>
          <div className="mx-auto grid max-w-[1180px] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <div style={ri(0)} className={`reveal-item ${KICKER} text-helo-green`}>
                Nossa origem
              </div>
              <h2 style={ri(1)} className={`reveal-item mt-4 ${H2}`}>
                Por que a Helô nasceu?
              </h2>
            </Reveal>
            <Reveal className="space-y-5">
              <p
                style={ri(0)}
                className="reveal-item text-[17px] font-medium leading-[1.65] text-helo-green-dark sm:text-[19px]"
              >
                Atrair novos pacientes é apenas o começo. O que acontece depois que eles
                entram em contato também é decisivo para o crescimento de uma clínica.
              </p>
              <p style={ri(1)} className={`reveal-item ${BODY} text-[#3a5543]`}>
                Mensagens sem resposta, demora no atendimento, dificuldades na qualificação e
                falta de acompanhamento podem fazer com que boas oportunidades se percam ao
                longo da jornada comercial.
              </p>
              <p
                style={ri(2)}
                className={`reveal-item rounded-2xl border border-[#e7f3d6] bg-helo-cream p-5 sm:p-6 ${BODY} text-helo-green-dark`}
              >
                Foi a partir da vivência da Herval Marketing no mercado de estética avançada
                que surgiu a Helô: uma solução criada para enfrentar esses desafios e
                aproximar a estratégia de marketing da rotina comercial das clínicas.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 3. Nosso propósito */}
        <section className={`relative isolate overflow-hidden bg-helo-green-mid ${SECTION}`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(201,253,139,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(201,253,139,0.07) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(ellipse at 50% 40%, #000 30%, transparent 78%)",
              WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, #000 30%, transparent 78%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[260px] w-[520px] max-w-full -translate-x-1/2 rounded-full bg-helo-lime/15 blur-3xl"
          />
          <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
            <Reveal>
              <div style={ri(0)} className={`reveal-item ${KICKER} text-helo-lime`}>
                Nosso propósito
              </div>
              <h2 style={ri(1)} className={`reveal-item mt-4 text-helo-cream ${H2}`}>
                Mais do que responder mensagens.
              </h2>
              <div className="mt-6 space-y-5">
                <p style={ri(2)} className={`reveal-item ${BODY} text-[#e4f4dc]`}>
                  A Helô foi desenvolvida para atuar como uma extensão da equipe comercial da
                  clínica, apoiando o atendimento desde o primeiro contato até as etapas de
                  qualificação, agendamento, confirmação e acompanhamento.
                </p>
                <p style={ri(3)} className={`reveal-item ${BODY} text-[#e4f4dc]`}>
                  Com uma comunicação acolhedora e estratégica, a Helô ajuda a conduzir
                  conversas, esclarecer dúvidas, trabalhar objeções e identificar o momento
                  adequado para encaminhar o atendimento à equipe humana.
                </p>
                <p
                  style={ri(4)}
                  className={`reveal-item ${BODY} font-medium text-helo-cream`}
                >
                  Tudo isso com disponibilidade 24 horas por dia, inclusive fora do horário de
                  funcionamento da clínica.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <ol
                aria-label="Etapas do atendimento"
                style={ri(2)}
                className="reveal-item rounded-3xl border border-white/15 bg-white/10 p-5 sm:p-7"
              >
                {JOURNEY.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="relative flex items-center gap-4 py-3 after:absolute after:left-[21px] after:top-1/2 after:h-full after:w-px after:bg-helo-lime/30 last:after:hidden"
                  >
                    <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-helo-lime text-helo-green-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                      <Icon size={22} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="text-[16px] font-semibold text-helo-cream">{label}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* 4. Nossos diferenciais */}
        <section className={SECTION}>
          <div className="mx-auto max-w-[1180px]">
            <Reveal className="mx-auto max-w-[760px] text-center">
              <div style={ri(0)} className={`reveal-item ${KICKER} text-helo-green`}>
                Nossos diferenciais
              </div>
              <h2 style={ri(1)} className={`reveal-item mt-4 ${H2}`}>
                O que torna a Helô diferente?
              </h2>
              <div className="mt-6 space-y-4">
                <p
                  style={ri(2)}
                  className="reveal-item text-[16px] font-medium leading-[1.7] text-helo-green-dark sm:text-[18px]"
                >
                  A Helô não foi pensada para atender qualquer segmento. Ela foi desenvolvida
                  com foco nos desafios comerciais da estética avançada.
                </p>
                <p style={ri(3)} className={`reveal-item ${BODY} text-[#3a5543]`}>
                  Conhecemos a importância de uma conversa bem conduzida, do acolhimento ao
                  paciente e da construção de confiança em procedimentos que envolvem decisões
                  de maior valor.
                </p>
                <p style={ri(4)} className={`reveal-item ${BODY} text-[#3a5543]`}>
                  Por isso, a Helô combina tecnologia com inteligência comercial para apoiar a
                  equipe da clínica, respeitando suas particularidades, seus processos e a forma
                  como deseja se comunicar com seus pacientes.
                </p>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-3 lg:gap-[22px]">
              {PILLARS.map(({ icon, title, text }) => (
                <Reveal key={title} className="h-full">
                  <div
                    data-tilt="4"
                    style={ri(0)}
                    className="reveal-item h-full rounded-[22px] border border-[#e7f3d6] bg-white p-6 transition-all duration-200 hover:shadow-[0_14px_28px_rgba(65,117,74,0.1)] sm:p-7"
                  >
                    <IconBadge icon={icon} size={48} />
                    <h3 className="mb-2 mt-4 font-display text-[19px] font-bold leading-snug sm:text-[20px]">
                      {title}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-[#5a6b5e]">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Missão e visão */}
        <section className={`bg-white ${SECTION}`}>
          <Reveal className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-2 lg:gap-[22px]">
            <div
              style={ri(0)}
              className="reveal-item rounded-3xl bg-gradient-to-br from-[#dff6c6] to-[#e7ddfb] p-6 sm:p-9"
            >
              <IconBadge icon={Compass} size={48} />
              <h2 className="mb-3 mt-5 font-display text-[24px] font-bold sm:text-[28px]">
                Nossa missão
              </h2>
              <p className={`${BODY} text-helo-green-dark`}>
                Ajudar clínicas de estética avançada a aproveitarem melhor suas oportunidades
                comerciais, por meio de um atendimento mais ágil, estratégico e humanizado.
              </p>
            </div>
            <div
              style={ri(1)}
              className="reveal-item rounded-3xl bg-helo-green-dark p-6 sm:p-9"
            >
              <IconBadge icon={Telescope} size={48} />
              <h2 className="mb-3 mt-5 font-display text-[24px] font-bold text-helo-cream sm:text-[28px]">
                Nossa visão
              </h2>
              <p className={`${BODY} text-[#e4f4dc]`}>
                Construir um novo padrão de atendimento comercial para o mercado de estética
                avançada, conectando tecnologia e conhecimento comercial para tornar a jornada
                do paciente mais eficiente e próxima.
              </p>
            </div>
          </Reveal>
        </section>

        {/* 6. Chamada para ação (mesmo destino dos botões da landing page) */}
        <FinalCta
          title="Conheça a Helô na prática."
          text="Descubra como a Helô pode apoiar o atendimento e a operação comercial da sua clínica."
          label="Agendar uma demonstração"
        />
      </main>
      <Footer />
      <PointerTilt />
    </>
  );
}
