import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SEGMENTS, SIQUEIRA_INFO, buildWhatsAppUrl } from "@/data/siqueira";

export function SegmentsSection() {
  return (
    <section
      id="segmentos"
      className="border-t border-white/10 bg-[#0D1014] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Coluna Esquerda: Foto Editorial + Credencial Técnica */}
          <div className="reveal-block lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#E68A1E] uppercase">
              02 // SEGMENTOS ATENDIDOS &amp; RIGOR TÉCNICO
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-white uppercase sm:text-4xl">
              Precisão industrial aplicada a quatro frentes.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              A especialização no setor alimentício, de bebidas e fumo exige
              padrão elevado de acabamento, soldagem limpa e durabilidade —
              critérios que levamos para cada demanda industrial, comercial,
              predial e residencial.
            </p>

            <div className="mt-8 overflow-hidden rounded-sm border border-white/10 bg-[#151921]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/srv-solda.jpg"
                  alt="Soldagem TIG de alta precisão em aço inox na Siqueira Industrial"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
                <div className="flex items-center gap-2.5 text-xs text-white/85">
                  <ShieldCheck
                    className="h-4 w-4 stroke-[1.75] text-[#E68A1E]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums font-medium">
                    CNAE {SIQUEIRA_INFO.cnae} • Desde {SIQUEIRA_INFO.foundedDate}
                  </span>
                </div>
                <span className="text-[11px] tracking-[0.16em] text-white/50 uppercase">
                  {SIQUEIRA_INFO.cityState}
                </span>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Lista Numerada 01 a 04 */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {SEGMENTS.map((segment) => (
                <div
                  key={segment.code}
                  className="reveal-card group flex flex-col justify-between gap-4 py-7 transition-colors sm:flex-row sm:items-center sm:gap-8"
                >
                  <div className="flex items-start gap-5">
                    <span className="tabular-nums font-display text-2xl font-bold tracking-tight text-[#E68A1E] sm:text-3xl">
                      {segment.code}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-white uppercase transition-colors group-hover:text-[#E68A1E]">
                        {segment.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
                        {segment.summary}
                      </p>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(segment.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-sm border border-white/20 px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-[#E68A1E] hover:bg-[#E68A1E] hover:text-[#0D1014]"
                  >
                    <span>ORÇAMENTO</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 stroke-[2]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
