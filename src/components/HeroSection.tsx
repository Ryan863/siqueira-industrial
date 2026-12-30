import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HERO_PILLARS, SIQUEIRA_INFO } from "@/data/siqueira";

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#0D1014] text-white"
    >
      <div className="absolute inset-0">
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
          className="absolute inset-0 bg-gradient-to-r from-[#0D1014] via-[#0D1014]/88 to-[#0D1014]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D1014] via-transparent to-[#0D1014]/45"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-14 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="max-w-3xl">
          <div className="hero-reveal mb-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1px] w-10 bg-[#E68A1E]"
            />
            <span className="text-[11px] font-semibold tracking-[0.22em] text-white/80 uppercase">
              MANUTENÇÃO INDUSTRIAL &amp; AÇO INOX • CHAPECÓ/SC • DESDE 2019
            </span>
          </div>

          <h1 className="hero-reveal font-display text-3xl leading-[1.06] font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-[3.5rem]">
            Manutenção industrial e soluções sob medida em aço e inox.
          </h1>

          <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Reparo técnico de máquinas para indústrias de alimentos, bebidas e
            fumo (CNAE <span className="tabular-nums">3314-7/19</span>) e
            projetos personalizados em aço e inox para empresas, buffets,
            prédios e residências em Chapecó/SC.
          </p>

          <div className="hero-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={SIQUEIRA_INFO.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#E68A1E] px-6 py-3 text-xs font-bold tracking-[0.18em] text-[#0D1014] uppercase transition-colors hover:bg-[#CC7614] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>ORÇAMENTO PELO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>

            <a
              href="#servicos"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-white/25 bg-white/[0.03] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E68A1E]"
            >
              <span>VER SOLUÇÕES</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8 lg:pb-10">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="hero-pillar rounded-sm border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition-colors hover:border-[#E68A1E]/40"
            >
              <div className="flex items-center justify-between">
                <span className="tabular-nums font-display text-xs font-semibold tracking-[0.2em] text-[#E68A1E]">
                  {pillar.code}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-white/30"
                />
              </div>
              <h2 className="mt-3 font-display text-base font-semibold tracking-tight text-white">
                {pillar.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
