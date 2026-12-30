import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS, SIQUEIRA_INFO } from "@/data/siqueira";

export function ProcessSection() {
  return (
    <section className="border-t border-[#0D1014]/10 bg-white py-20 text-[#0D1014] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-block flex flex-col gap-6 border-b border-[#0D1014]/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#B46209] uppercase">
              03 / COMO SOLICITAR SEU PROJETO
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.06] font-bold tracking-[-0.025em] text-[#0D1014] uppercase sm:text-5xl">
              Do contato técnico à entrega em quatro etapas.
            </h2>
          </div>

          <a
            href={SIQUEIRA_INFO.defaultWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 rounded-sm bg-[#0D1014] px-6 py-3 text-xs font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#E68A1E] hover:text-[#0D1014]"
          >
            <span>INICIAR PELO WHATSAPP</span>
            <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
          </a>
        </div>

        {/* Trilho Suíço Aberto em 4 Colunas */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="mb-8 hidden h-[1px] w-full bg-[#0D1014]/12 lg:block"
          />

          <div className="grid grid-cols-1 divide-y divide-[#0D1014]/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="reveal-card group relative py-8 transition-colors lg:px-8 lg:py-4 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#B46209] uppercase">
                    ETAPA {item.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 stroke-[1.75] text-[#0D1014]/30 transition-transform group-hover:translate-x-1 group-hover:text-[#B46209] lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="mt-4 font-display tabular-nums text-5xl font-bold tracking-tight text-[#0D1014]/12 transition-colors group-hover:text-[#E68A1E] lg:text-6xl">
                  {item.step}
                </div>

                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#0D1014]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0D1014]/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
