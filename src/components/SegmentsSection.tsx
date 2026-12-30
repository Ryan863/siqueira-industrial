"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SEGMENTS, SIQUEIRA_INFO, buildWhatsAppUrl } from "@/data/siqueira";

export function SegmentsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSegment = SEGMENTS[activeIndex] ?? SEGMENTS[0];

  return (
    <section
      id="segmentos"
      className="bg-tech-grid-dark border-t border-white/10 bg-[#0A0D11] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Coluna Esquerda Sticky: Cabeçalho + Quadro Fotográfico Vivo */}
          <div className="reveal-block lg:sticky lg:top-28 lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#E68A1E] uppercase">
              02 / SEGMENTOS ATENDIDOS &amp; RIGOR TÉCNICO
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.06] font-bold tracking-[-0.025em] text-white uppercase sm:text-4xl lg:text-[2.75rem]">
              Precisão industrial aplicada a quatro frentes.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              A especialização no setor alimentício, de bebidas e fumo exige
              padrão elevado de acabamento, soldagem limpa e durabilidade —
              critérios aplicados a cada demanda industrial, comercial, predial
              e residencial.
            </p>

            {/* Quadro Fotográfico com Cantos Técnicos CNC */}
            <div className="relative mt-8 overflow-hidden rounded-sm border border-white/15 bg-[#12161E] p-1.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#0D1014]">
                {SEGMENTS.map((seg, idx) => (
                  <Image
                    key={seg.code}
                    src={seg.image}
                    alt={seg.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className={`object-cover transition-opacity duration-500 ${
                      idx === activeIndex ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1014]/85 via-transparent to-transparent"
                />
                <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#E68A1E] uppercase">
                    {activeSegment.code} {"//"} {activeSegment.title}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                <div className="flex items-center gap-2.5 text-xs text-white/85">
                  <ShieldCheck
                    className="h-4 w-4 stroke-[1.75] text-[#E68A1E]"
                    aria-hidden="true"
                  />
                  <span className="font-mono tabular-nums text-[11px] font-medium">
                    CNAE {SIQUEIRA_INFO.cnae} • DESDE {SIQUEIRA_INFO.foundedDate}
                  </span>
                </div>
                <span className="font-mono text-[11px] tracking-[0.16em] text-white/50 uppercase">
                  {SIQUEIRA_INFO.cityState}
                </span>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Lista Interativa Numerada 01 a 04 */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {SEGMENTS.map((segment, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={segment.code}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`reveal-card group relative flex cursor-pointer flex-col justify-between gap-5 px-4 py-8 transition-colors sm:flex-row sm:items-center sm:gap-8 sm:px-6 ${
                      isActive ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[3px] transition-colors ${
                        isActive ? "bg-[#E68A1E]" : "bg-transparent"
                      }`}
                    />

                    <div className="flex items-start gap-5 sm:gap-6">
                      <span
                        className={`font-display tabular-nums text-3xl font-bold tracking-tight transition-colors sm:text-4xl ${
                          isActive
                            ? "text-[#E68A1E]"
                            : "text-white/25 group-hover:text-white/60"
                        }`}
                      >
                        {segment.code}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-white uppercase sm:text-2xl">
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
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-[11px] font-bold tracking-[0.16em] uppercase transition-colors ${
                        isActive
                          ? "bg-[#E68A1E] text-[#0D1014] hover:bg-[#CC7614]"
                          : "border border-white/20 text-white hover:border-[#E68A1E] hover:bg-[#E68A1E] hover:text-[#0D1014]"
                      }`}
                    >
                      <span>ORÇAMENTO</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 stroke-[2]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
