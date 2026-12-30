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

  const primaryService = SERVICES[0];
  const secondaryServices = SERVICES.slice(1);

  return (
    <section
      id="servicos"
      className="bg-tech-grid-light border-t border-[#0D1014]/10 bg-white text-[#0D1014]"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        {/* Cabeçalho Editorial */}
        <div className="reveal-block flex flex-col gap-6 border-b border-[#0D1014]/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#B46209] uppercase">
              01 / SOLUÇÕES &amp; ENGENHARIA SOB MEDIDA
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.05] font-bold tracking-[-0.025em] text-[#0D1014] uppercase sm:text-5xl">
              Frentes de atuação em manutenção industrial, aço e inox.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#0D1014]/70">
            Atendimento técnico direto em Chapecó/SC unindo precisão mecânica
            para linhas produtivas e fabricação personalizada com acabamento
            durável.
          </p>
        </div>

        {/* Showcase Interativo de Demanda (Painel Escuro com Prévia Fotográfica Viva) */}
        <div className="reveal-block mt-12 overflow-hidden rounded-sm border border-[#0D1014]/15 bg-[#0D1014] text-white shadow-xl shadow-black/10">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Abas Laterais de Seleção */}
            <div className="flex flex-col justify-between border-b border-white/10 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
              <div>
                <span className="font-mono inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#E68A1E] uppercase">
                  <Wrench
                    className="h-3.5 w-3.5 stroke-[2]"
                    aria-hidden="true"
                  />
                  SELEÇÃO RÁPIDA DE DEMANDA
                </span>
                <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                  Escolha a frente desejada para visualizar o escopo técnico e
                  iniciar seu orçamento direto no WhatsApp:
                </p>

                <div
                  role="tablist"
                  aria-label="Selecionar tipo de demanda"
                  className="mt-6 flex flex-col divide-y divide-white/10 border-y border-white/10"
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
                        className={`group relative flex min-h-[56px] w-full items-center justify-between px-4 py-3.5 text-left transition-colors ${
                          isActive
                            ? "bg-white/[0.06] text-white"
                            : "text-white/65 hover:bg-white/[0.03] hover:text-white"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-y-0 left-0 w-[3px] transition-colors ${
                            isActive ? "bg-[#E68A1E]" : "bg-transparent"
                          }`}
                        />
                        <span className="flex items-center gap-3.5">
                          <span
                            className={`font-mono tabular-nums text-xs font-semibold ${
                              isActive ? "text-[#E68A1E]" : "text-white/40"
                            }`}
                          >
                            {service.code}
                          </span>
                          <span className="font-display text-sm font-bold tracking-wide uppercase sm:text-base">
                            {service.shortLabel}
                          </span>
                        </span>
                        <ArrowRight
                          className={`h-4 w-4 stroke-[1.75] transition-transform ${
                            isActive
                              ? "translate-x-0 text-[#E68A1E]"
                              : "-translate-x-1 text-white/30 group-hover:translate-x-0"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 hidden pt-4 text-[11px] text-white/45 lg:block">
                <span className="font-mono uppercase tracking-[0.16em]">
                  ATENDIMENTO DIRETO • (49) 99996-8965
                </span>
              </div>
            </div>

            {/* Prévia Viva da Frente Selecionada */}
            <div className="flex flex-col justify-between bg-[#12161D] p-6 sm:p-8 lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/10 bg-[#0D1014] sm:col-span-5">
                  <Image
                    key={selectedService.image}
                    src={selectedService.image}
                    alt={selectedService.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 280px"
                    className="object-cover"
                  />
                </div>
                <div className="sm:col-span-7">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#E68A1E] uppercase">
                    {selectedService.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                    {selectedService.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {selectedService.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                <span className="font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">
                  Mensagem pré-preenchida para {selectedService.shortLabel}
                </span>
                <a
                  href={buildWhatsAppUrl(selectedService.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2.5 rounded-sm bg-[#E68A1E] px-6 py-3 text-xs font-bold tracking-[0.16em] text-[#0D1014] uppercase transition-colors hover:bg-[#CC7614] sm:w-auto"
                >
                  <span>SOLICITAR ORÇAMENTO</span>
                  <ArrowRight
                    className="h-4 w-4 stroke-[2]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Spread Editorial Assimétrico das 3 Grandes Frentes */}
        <div className="mt-16 space-y-8">
          {/* Frente 01 — Destaque Full-Width */}
          <article className="reveal-card group grid grid-cols-1 overflow-hidden rounded-sm border border-[#0D1014]/12 bg-white lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#151921] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={primaryService.image}
                alt={primaryService.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="font-mono absolute top-4 left-4 rounded-sm border border-white/15 bg-[#0D1014]/90 px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#E68A1E] uppercase backdrop-blur-md">
                {primaryService.code} {"//"} ALIMENTOS, BEBIDAS &amp; FUMO
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#B46209] uppercase">
                    {primaryService.subtitle}
                  </span>
                  <span className="font-display tabular-nums text-4xl font-bold text-[#0D1014]/10">
                    {primaryService.code}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0D1014] sm:text-3xl">
                  {primaryService.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0D1014]/75">
                  {primaryService.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#0D1014]/10 pt-5">
                  {primaryService.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0D1014]/80 sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 stroke-[2] text-[#B46209]"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href={buildWhatsAppUrl(primaryService.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-between rounded-sm bg-[#0D1014] px-6 py-3 text-xs font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#E68A1E] hover:text-[#0D1014]"
                >
                  <span>ORÇAR MANUTENÇÃO INDUSTRIAL</span>
                  <ArrowRight
                    className="h-4 w-4 stroke-[2]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </article>

          {/* Frentes 02 e 03 — Dupla Espaçosa 6+6 */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {secondaryServices.map((service) => (
              <article
                key={service.id}
                className="reveal-card group flex flex-col overflow-hidden rounded-sm border border-[#0D1014]/12 bg-white transition-colors hover:border-[#0D1014]/35"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#151921]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="font-mono absolute top-4 left-4 rounded-sm border border-white/15 bg-[#0D1014]/90 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#E68A1E] tabular-nums backdrop-blur-md">
                    {service.code}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#B46209] uppercase">
                      {service.subtitle}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0D1014]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#0D1014]/75">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#0D1014]/10 pt-4">
                      {service.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0D1014]/80 sm:text-sm"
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

                  <div className="mt-7">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] w-full items-center justify-between rounded-sm border border-[#0D1014]/20 px-5 py-3 text-xs font-bold tracking-[0.16em] text-[#0D1014] uppercase transition-colors hover:border-[#0D1014] hover:bg-[#0D1014] hover:text-white"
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
            ))}
          </div>
        </div>
      </div>

      {/* Díptico Fotográfico Full-Bleed Aço & Inox */}
      <div
        id="aco-inox"
        className="border-t border-[#0D1014]/10 bg-[#F2F4F7] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-block mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#B46209] uppercase">
                AÇO &amp; INOX SOB MEDIDA
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#0D1014] uppercase sm:text-4xl">
                Acabamento sanitário para buffets, cozinhas e indústrias.
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#0D1014]/70 sm:text-sm">
              Peças, bancadas e estruturas desenvolvidas sob medida com foco em
              higienização, resistência mecânica e durabilidade em aço inox.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {INOX_HIGHLIGHTS.map((item, idx) => (
              <article
                key={item.code}
                className={`reveal-card group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-sm border border-[#0D1014]/15 bg-[#0D1014] text-white lg:min-h-[440px] ${
                  idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes={
                    idx === 0
                      ? "(max-width: 1024px) 100vw, 58vw"
                      : "(max-width: 1024px) 100vw, 42vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1014] via-[#0D1014]/65 to-[#0D1014]/15"
                />

                <div className="relative z-10 p-6 sm:p-8">
                  <span className="font-mono tabular-nums text-[11px] font-semibold tracking-[0.2em] text-[#E68A1E] uppercase">
                    {item.code}
                  </span>
                  <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/80">
                    {item.description}
                  </p>
                  <div className="mt-5">
                    <a
                      href={buildWhatsAppUrl(item.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm border border-white/25 bg-white/[0.08] px-5 py-2.5 text-xs font-bold tracking-[0.16em] text-white uppercase backdrop-blur-md transition-colors hover:border-[#E68A1E] hover:bg-[#E68A1E] hover:text-[#0D1014]"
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
