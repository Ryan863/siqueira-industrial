"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SIQUEIRA_INFO } from "@/data/siqueira";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y >= 32);

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
      } else {
        setScrollProgress(0);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/12 bg-[#0D1014]/90 shadow-2xl shadow-black/30 backdrop-blur-xl"
            : "border-b border-white/8 bg-gradient-to-b from-[#0D1014]/85 via-[#0D1014]/55 to-transparent backdrop-blur-sm"
        }`}
      >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <a
          href="#topo"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E68A1E]"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-sm border border-[#E68A1E]/60 bg-[#151921]/90 transition-colors group-hover:border-[#E68A1E]"
          >
            <span className="h-2.5 w-2.5 rounded-[1px] bg-[#E68A1E] transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-white uppercase sm:text-base">
              SIQUEIRA INDUSTRIAL
            </span>
            <span className="font-mono mt-1 text-[10px] font-medium tracking-[0.22em] text-white/60 uppercase">
              CHAPECÓ • SC
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-[11px] font-medium tracking-[0.18em] text-white/75 uppercase transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E68A1E]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#E68A1E] transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SIQUEIRA_INFO.defaultWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-sm bg-[#E68A1E] px-5 py-2.5 text-[11px] font-bold tracking-[0.16em] text-[#0D1014] uppercase transition-colors hover:bg-[#CC7614] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
          >
            <span>ORÇAMENTO PELO WHATSAPP</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-white/35 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Barra ultrafina de progresso de leitura */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[#E68A1E] transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>

    {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-white/10 bg-[#0D1014] px-6 py-8 lg:hidden"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[54px] items-center justify-between border-b border-white/10 py-3 font-display text-xl font-semibold tracking-tight text-white uppercase transition-colors hover:text-[#E68A1E]"
              >
                <span>{link.label}</span>
                <span className="font-mono tabular-nums text-xs tracking-[0.2em] text-[#E68A1E]">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-8 space-y-5 border-t border-white/10 pt-6">
            <div className="space-y-1.5 text-xs text-white/70">
              <p className="font-mono font-semibold tracking-[0.16em] text-[#E68A1E] uppercase">
                Atendimento Direto — Chapecó/SC
              </p>
              <p>{SIQUEIRA_INFO.address.full}</p>
              <p className="tabular-nums font-medium text-white">
                {SIQUEIRA_INFO.phoneDisplay}
              </p>
            </div>
            <a
              href={SIQUEIRA_INFO.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#E68A1E] px-6 py-3 text-xs font-bold tracking-[0.18em] text-[#0D1014] uppercase transition-colors hover:bg-[#CC7614]"
            >
              <span>ORÇAMENTO PELO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
