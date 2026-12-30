import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HERO_PILLARS, SIQUEIRA_INFO } from "@/data/siqueira";

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0D1014] pt-[74px] text-white"
    >
      {/* Background Cinematográfico Full-Bleed com wrapper de paralaxe */}
      <div className="hero-parallax absolute inset-0 scale-105">
        <Image
          src="/images/hero-desktop.jpg"
          alt="Soldagem TIG de precisão em equipamento industrial de aço inox escovado na Siqueira Industrial em Chapecó/SC"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center md:block"
        />
        <Image
          src="/images/hero-mobile.jpg"
          alt="Soldagem TIG de precisão em estrutura industrial de aço inox escovado"
          fill
          priority
          sizes="100vw"
          className="block object-cover object-center md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D1014] via-[#0D1014]/82 to-[#0D1014]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D1014] via-transparent to-[#0D1014]/50"
        />
      </div>

      {/* Coordenadas Técnicas Superiores */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="hero-reveal flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-[#E68A1E]"
            />
            <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-white/80 uppercase">
              MANUTENÇÃO INDUSTRIAL &amp; AÇO INOX • CHAPECÓ/SC
            </span>
          </div>
          <span className="font-mono tabular-nums hidden text-[11px] tracking-[0.18em] text-white/50 uppercase sm:inline">
            ATIVA DESDE {SIQUEIRA_INFO.foundedDate} {"//"} CNAE {SIQUEIRA_INFO.cnae}
          </span>
        </div>
      </div>

      {/* Bloco Editorial Protagonista */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h1 className="hero-reveal font-display text-[2.25rem] leading-[0.98] font-bold tracking-[-0.03em] text-white uppercase sm:text-5xl lg:text-[4.25rem] xl:text-[4.65rem]">
            Manutenção industrial e soluções sob medida{" "}
            <span className="text-[#E68A1E]">em aço e inox.</span>
          </h1>

          <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Reparo técnico de máquinas para indústrias de alimentos, bebidas e
            fumo (CNAE <span className="tabular-nums">3314-7/19</span>) e
            fabricação personalizada em aço e inox para empresas, buffets,
            prédios e residências em Chapecó/SC.
          </p>

          <div className="hero-reveal mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={SIQUEIRA_INFO.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#E68A1E] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-[#0D1014] uppercase transition-colors hover:bg-[#CC7614] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>ORÇAMENTO PELO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>

            <a
              href="#servicos"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm border border-white/25 bg-white/[0.04] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-md transition-colors hover:border-white/60 hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E68A1E]"
            >
              <span>VER SOLUÇÕES</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Trilho Arquitetônico Unificado na Base da Hero */}
      <div className="relative z-10 w-full border-t border-white/12 bg-[#0D1014]/70 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {HERO_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="hero-pillar group relative py-5 transition-colors hover:bg-white/[0.03] sm:px-5 lg:py-6 first:lg:pl-0 last:lg:pr-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-[2px] w-0 bg-[#E68A1E] transition-all duration-300 group-hover:w-full"
                />
                <div className="flex items-center justify-between">
                  <span className="font-mono tabular-nums text-[11px] font-semibold tracking-[0.22em] text-[#E68A1E]">
                    {pillar.code}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1 w-4 bg-white/15 transition-colors group-hover:bg-[#E68A1E]"
                  />
                </div>
                <h2 className="mt-2.5 font-display text-base font-bold tracking-tight text-white">
                  {pillar.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-white/65">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
