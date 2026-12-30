import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { NAV_LINKS, SIQUEIRA_INFO } from "@/data/siqueira";

export function FooterSection() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0D1014] text-white">
      {/* Bloco Cinematográfico de Fechamento */}
      <div className="relative overflow-hidden border-b border-white/10 py-24 lg:py-32">
        <div className="footer-parallax absolute inset-0 scale-105">
          <Image
            src="/images/srv-solda.jpg"
            alt="Cordão de solda TIG em aço inox na Siqueira Industrial"
            fill
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0D1014]/95 via-[#0D1014]/82 to-[#0D1014]"
          />
        </div>

        {/* Marca d'água tipográfica monumental sutil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center overflow-hidden select-none"
        >
          <span className="font-display text-[13vw] leading-none font-bold tracking-[-0.04em] whitespace-nowrap text-white/[0.025] uppercase">
            SIQUEIRA INDUSTRIAL
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#E68A1E] uppercase">
            CHAPECÓ/SC • ATENDIMENTO SOB MEDIDA
          </p>
          <h2 className="mt-4 font-display text-3xl leading-[1.06] font-bold tracking-[-0.025em] text-white uppercase sm:text-5xl">
            Precisa de manutenção industrial ou projeto sob medida em aço e inox
            em Chapecó?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Envie sua demanda diretamente pelo WhatsApp e receba atendimento
            técnico ágil para indústrias, comércios, prédios e residências.
          </p>
          <div className="mt-9 flex justify-center">
            <a
              href={SIQUEIRA_INFO.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#E68A1E] px-8 py-3.5 text-xs font-bold tracking-[0.18em] text-[#0D1014] uppercase transition-colors hover:bg-[#CC7614]"
            >
              <span>ORÇAMENTO PELO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Colofão Institucional Limpo */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-24 sm:px-6 lg:px-8 lg:py-12 lg:pr-44">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="space-y-1.5 text-xs text-white/65">
            <p className="font-display text-sm font-bold tracking-[0.14em] text-white uppercase">
              {SIQUEIRA_INFO.legalName}
            </p>
            <p className="font-mono tabular-nums text-[11px] text-white/60">
              CNPJ: {SIQUEIRA_INFO.cnpj} • CNAE {SIQUEIRA_INFO.cnae} • ATIVA
              DESDE {SIQUEIRA_INFO.foundedDate}
            </p>
            <p>{SIQUEIRA_INFO.address.full}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium tracking-[0.18em] text-white/60 uppercase transition-colors hover:text-[#E68A1E]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
