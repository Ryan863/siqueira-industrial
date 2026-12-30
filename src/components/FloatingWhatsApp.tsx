"use client";

import { MessageCircle } from "lucide-react";
import { SIQUEIRA_INFO } from "@/data/siqueira";

export function FloatingWhatsApp() {
  return (
    <aside
      aria-label="Atendimento rápido pelo WhatsApp"
      className="fixed right-5 bottom-5 z-50"
    >
      <a
        href={SIQUEIRA_INFO.defaultWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Solicitar orçamento pelo WhatsApp"
        className="group relative flex min-h-[48px] min-w-[48px] items-center justify-center gap-2.5 rounded-sm border border-[#E68A1E]/60 bg-[#11151B]/95 px-3.5 py-3 text-white shadow-2xl shadow-black/50 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E68A1E] hover:bg-[#E68A1E] hover:text-[#0D1014] sm:px-5"
      >
        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E68A1E] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#E68A1E]" />
        </span>
        <MessageCircle
          className="h-5 w-5 stroke-[2] text-[#E68A1E] transition-colors group-hover:text-[#0D1014]"
          aria-hidden="true"
        />
        <span className="hidden text-[11px] font-bold tracking-[0.16em] uppercase sm:inline">
          Orçamento
        </span>
      </a>
    </aside>
  );
}
