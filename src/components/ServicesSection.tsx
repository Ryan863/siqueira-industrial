"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Wrench } from "lucide-react";
import {
  INOX_HIGHLIGHTS,
  SERVICES,
  buildWhatsAppUrl,
} from "@/data/siqueira";

export function ServicesSection() {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[0].id);
  const selectedService =
    SERVICES.find((item) => item.id === selectedId) ?? SERVICES[0];

  return (
    <section
      id="servicos"
      className="border-t border-[#0D1014]/10 bg-white text-[#0D1014]"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal-block flex flex-col gap-6 border-b border-[#0D1014]/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B46209] uppercase">
              01 // SOLUÇÕES &amp; ENGENHARIA SOB MEDIDA
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-tight text-[#0D1014] uppercase sm:text-4xl">
              Frentes de atuação em manutenção industrial, aço e inox.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#0D1014]/70">
            Atendimento técnico direto em Chapecó/SC unindo precisão mecânica
            para linhas produtivas e fabricação personalizada com acabamento
            durável.
          </p>
        </div>

        {/* Seleção Interativa de Demanda */}
        <div className="reveal-block mt-10 rounded-sm border border-[#0D1014]/12 bg-[#F2F4F7] p-5 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#B46209] uppercase">
                <Wrench className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                SELEÇÃO RÁPIDA DE DEMANDA
              </span>
              <p className="mt-1.5 text-sm text-[#0D1014]/75">
                Selecione a frente desejada para iniciar o atendimento direto
                com a especificação certa no WhatsApp:
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Selecionar tipo de demanda"
              className="flex flex-wrap gap-2"
            >
              {SERVICES.map((service) => {
                const isActive = service.id === selectedService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(service.id)}
                    className={`min-h-[44px] rounded-sm px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                      isActive
                        ? "bg-[#0D1014] text-white"
                        : "border border-[#0D1014]/15 bg-white text-[#0D1014]/75 hover:border-[#0D1014]/40 hover:text-[#0D1014]"
                    }`}
                  >
                    <span className="tabular-nums mr-2 text-[#E68A1E]">
                      {service.code}
                    </span>
                    {service.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-5 border-t border-[#0D1014]/10 pt-5 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="font-display text-lg font-bold text-[#0D1014]">
                {selectedService.title}{" "}
                <span className="text-sm font-medium text-[#0D1014]/60">
                  — {selectedService.subtitle}
                </span>
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#0D1014]/75">
                {selectedService.description}
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(selectedService.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2.5 rounded-sm bg-[#E68A1E] px-6 py-3 text-xs font-bold tracking-[0.16em] text-[#0D1014] uppercase transition-colors hover:bg-[#CC7614]"
            >
              <span>SOLICITAR ORÇAMENTO</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Grid Assimétrico das 3 Grandes Frentes */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {SERVICES.map((service, index) => {
            const isPrimary = index === 0;
            return (
              <article
                key={service.id}
                className={`reveal-card group flex flex-col overflow-hidden rounded-sm border border-[#0D1014]/12 bg-white transition-colors hover:border-[#0D1014]/35 ${
                  isPrimary ? "lg:col-span-6" : "lg:col-span-3"
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#151921] ${
                    isPrimary ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes={
                      isPrimary
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 1024px) 100vw, 25vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 rounded-sm bg-[#0D1014]/90 px-2.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#E68A1E] tabular-nums">
                    {service.code}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B46209] uppercase">
                      {service.subtitle}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0D1014]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#0D1014]/75">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#0D1014]/10 pt-4">
                      {service.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0D1014]/80"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2] text-[#B46209]"
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-between rounded-sm border border-[#0D1014]/20 px-4 py-2.5 text-xs font-bold tracking-[0.15em] text-[#0D1014] uppercase transition-colors hover:border-[#0D1014] hover:bg-[#0D1014] hover:text-white"
                    >
                      <span>ORÇAR ESTA SOLUÇÃO</span>
                      <ArrowRight
                        className="h-4 w-4 stroke-[1.75]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Sub-bloco Editorial Aço & Inox (Buffets, Cozinhas & Solda de Precisão) */}
      <div
        id="aco-inox"
        className="border-t border-[#0D1014]/10 bg-[#F2F4F7] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-block mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#B46209] uppercase">
                AÇO &amp; INOX SOB MEDIDA
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0D1014] uppercase sm:text-3xl">
                Acabamento sanitário para buffets, cozinhas e indústrias.
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#0D1014]/70 sm:text-sm">
              Peças, bancadas e estruturas desenvolvidas sob medida com foco em
              higienização, resistência mecânica e durabilidade em aço inox.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {INOX_HIGHLIGHTS.map((item) => (
              <article
                key={item.code}
                className="reveal-card group grid overflow-hidden rounded-sm border border-[#0D1014]/12 bg-white sm:grid-cols-12"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#151921] sm:col-span-5 sm:aspect-auto sm:min-h-[240px]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <span className="tabular-nums text-[11px] font-bold tracking-[0.18em] text-[#B46209] uppercase">
                      {item.code}
                    </span>
                    <h4 className="mt-2 font-display text-lg font-bold text-[#0D1014]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#0D1014]/75">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5">
                    <a
                      href={buildWhatsAppUrl(item.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#0D1014] uppercase transition-colors hover:text-[#B46209]"
                    >
                      <span>SOLICITAR PROJETO EM INOX</span>
                      <ArrowRight
                        className="h-4 w-4 stroke-[2]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
