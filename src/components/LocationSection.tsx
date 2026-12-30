"use client";

import { useRef, useState } from "react";
import {
  ArrowRight,
  AtSign,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Share2,
} from "lucide-react";
import { SIQUEIRA_INFO } from "@/data/siqueira";

export function LocationSection() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    setSpotlight({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      opacity: 1,
    });
  };

  return (
    <section
      id="localizacao"
      className="bg-tech-grid-light border-t border-[#0D1014]/10 bg-[#EEF1F5] py-20 text-[#0D1014] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-block mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#B46209] uppercase">
              04 / LOCALIZAÇÃO EM CHAPECÓ/SC &amp; CANAIS DIRETOS
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.06] font-bold tracking-[-0.025em] text-[#0D1014] uppercase sm:text-5xl">
              Atendimento técnico no Bairro Desbravador.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#0D1014]/70">
            Estrutura preparada em Chapecó/SC para atender indústrias,
            comércios, condomínios e projetos residenciais sob medida.
          </p>
        </div>

        <div
          id="contato"
          className="reveal-card grid grid-cols-1 overflow-hidden rounded-sm border border-[#0D1014]/15 bg-white shadow-xl shadow-black/5 lg:grid-cols-12"
        >
          {/* Coluna Esquerda: Dossiê Técnico & Endereço */}
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="rounded-sm border border-[#0D1014]/15 bg-[#F2F4F7] p-3 text-[#B46209]">
                  <MapPin className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#0D1014]/55 uppercase">
                    ENDEREÇO EM CHAPECÓ/SC
                  </p>
                  <p className="mt-1.5 font-display text-xl font-bold text-[#0D1014]">
                    {SIQUEIRA_INFO.address.street}
                  </p>
                  <p className="mt-1 text-sm text-[#0D1014]/75">
                    {SIQUEIRA_INFO.address.neighborhood},{" "}
                    {SIQUEIRA_INFO.address.city}/{SIQUEIRA_INFO.address.state}{" "}
                    — CEP{" "}
                    <span className="tabular-nums font-medium">
                      {SIQUEIRA_INFO.address.cep}
                    </span>
                  </p>
                  <a
                    href={SIQUEIRA_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[46px] items-center gap-2.5 rounded-sm bg-[#0D1014] px-5 py-3 text-xs font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#E68A1E] hover:text-[#0D1014]"
                  >
                    <Navigation
                      className="h-3.5 w-3.5 stroke-[2]"
                      aria-hidden="true"
                    />
                    <span>ABRIR ROTA NO GOOGLE MAPS</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#0D1014]/10 pt-6">
                <div className="rounded-sm border border-[#0D1014]/15 bg-[#F2F4F7] p-3 text-[#B46209]">
                  <Clock className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#0D1014]/55 uppercase">
                    ATENDIMENTO
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#0D1014]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#E68A1E]"
                    />
                    <span>{SIQUEIRA_INFO.serviceHoursNote}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#0D1014]/10 pt-6 text-xs text-[#0D1014]/70 sm:grid-cols-2">
              <div>
                <span className="font-mono block text-[10px] font-semibold tracking-[0.18em] text-[#0D1014]/45 uppercase">
                  RAZÃO SOCIAL
                </span>
                <span className="mt-1 block font-semibold text-[#0D1014]">
                  {SIQUEIRA_INFO.legalName}
                </span>
              </div>
              <div>
                <span className="font-mono block text-[10px] font-semibold tracking-[0.18em] text-[#0D1014]/45 uppercase">
                  RESPONSÁVEL
                </span>
                <span className="mt-1 block font-semibold text-[#0D1014]">
                  {SIQUEIRA_INFO.administrator}
                </span>
              </div>
              <div>
                <span className="font-mono block text-[10px] font-semibold tracking-[0.18em] text-[#0D1014]/45 uppercase">
                  CNPJ &amp; FUNDAÇÃO
                </span>
                <span className="tabular-nums mt-1 block font-semibold text-[#0D1014]">
                  {SIQUEIRA_INFO.cnpj} • Ativa desde {SIQUEIRA_INFO.foundedDate}
                </span>
              </div>
              <div>
                <span className="font-mono block text-[10px] font-semibold tracking-[0.18em] text-[#0D1014]/45 uppercase">
                  CNAE PRINCIPAL
                </span>
                <span className="tabular-nums mt-1 block font-semibold text-[#0D1014]">
                  {SIQUEIRA_INFO.cnae} ({SIQUEIRA_INFO.taxRegime})
                </span>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Painel Escuro com Spotlight Metálico */}
          <div
            ref={panelRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() =>
              setSpotlight((prev) => ({ ...prev, opacity: 1 }))
            }
            onMouseLeave={() =>
              setSpotlight((prev) => ({ ...prev, opacity: 0 }))
            }
            className="relative flex flex-col justify-between overflow-hidden bg-[#11151B] p-6 text-white sm:p-10 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px transition-opacity duration-300"
              style={{
                opacity: spotlight.opacity,
                background: `radial-gradient(480px circle at ${spotlight.x}px ${spotlight.y}px, rgba(230, 138, 30, 0.11), transparent 45%)`,
              }}
            />

            <div className="relative z-10">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E68A1E] uppercase">
                CANAIS OFICIAIS
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white uppercase">
                Fale direto com a Siqueira Industrial.
              </h3>

              <div className="mt-7 space-y-2.5">
                <a
                  href={SIQUEIRA_INFO.defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between rounded-sm border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-[#E68A1E]/70 hover:bg-white/[0.08]"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle
                      className="h-4 w-4 stroke-[1.75] text-[#E68A1E]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium">
                      WhatsApp:{" "}
                      <span className="tabular-nums font-semibold">
                        {SIQUEIRA_INFO.phoneDisplay}
                      </span>
                    </span>
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 stroke-[1.75] text-white/45"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SIQUEIRA_INFO.phoneHref}
                  className="flex min-h-[52px] items-center justify-between rounded-sm border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <span className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 stroke-[1.75] text-[#E68A1E]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums text-sm font-medium">
                      Telefone: {SIQUEIRA_INFO.phoneDisplay}
                    </span>
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 stroke-[1.75] text-white/45"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SIQUEIRA_INFO.emailHref}
                  className="flex min-h-[52px] items-center justify-between rounded-sm border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Mail
                      className="h-4 w-4 shrink-0 stroke-[1.75] text-[#E68A1E]"
                      aria-hidden="true"
                    />
                    <span className="truncate text-sm font-medium">
                      {SIQUEIRA_INFO.email}
                    </span>
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[1.75] text-white/45"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SIQUEIRA_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between rounded-sm border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <span className="flex items-center gap-3">
                    <AtSign
                      className="h-4 w-4 stroke-[1.75] text-[#E68A1E]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium">
                      Instagram: {SIQUEIRA_INFO.instagramHandle}
                    </span>
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 stroke-[1.75] text-white/45"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SIQUEIRA_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between rounded-sm border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <span className="flex items-center gap-3">
                    <Share2
                      className="h-4 w-4 stroke-[1.75] text-[#E68A1E]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium">
                      Facebook: {SIQUEIRA_INFO.facebookName}
                    </span>
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 stroke-[1.75] text-white/45"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-8">
              <a
                href={SIQUEIRA_INFO.defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#E68A1E] px-6 py-3 text-xs font-bold tracking-[0.18em] text-[#0D1014] uppercase transition-colors hover:bg-[#CC7614]"
              >
                <span>ORÇAMENTO PELO WHATSAPP</span>
                <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
