import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS, SIQUEIRA_INFO } from "@/data/siqueira";

export function ProcessSection() {
  return (
    <section className="border-t border-[#0D1014]/10 bg-white py-20 text-[#0D1014] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-block flex flex-col gap-6 border-b border-[#0D1014]/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B46209] uppercase">
              03 // COMO SOLICITAR SEU PROJETO
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-tight text-[#0D1014] uppercase sm:text-4xl">
              Do contato técnico à entrega em quatro etapas.
            </h2>
          </div>

          <a
            href={SIQUEIRA_INFO.defaultWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2.5 rounded-sm bg-[#0D1014] px-6 py-3 text-xs font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#E68A1E] hover:text-[#0D1014]"
          >
            <span>INICIAR PELO WHATSAPP</span>
            <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="reveal-card relative flex flex-col justify-between rounded-sm border border-[#0D1014]/12 bg-[#F2F4F7] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="tabular-nums font-display text-3xl font-bold tracking-tight text-[#B46209]">
                    {item.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 stroke-[1.75] text-[#0D1014]/30 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#0D1014]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0D1014]/75">
                  {item.description}
                </p>
              </div>
              <div
                aria-hidden="true"
                className="mt-6 h-[2px] w-10 bg-[#0D1014]/20"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
