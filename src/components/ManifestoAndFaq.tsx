"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/data/studioData";
import { tactileAudio } from "@/utils/audio";
import { Plus, Minus, FileCheck, Compass, Shield, ArrowUpRight } from "lucide-react";

export function ManifestoAndFaq() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    tactileAudio.playClick(1500);
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <section
      id="manifiesto"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#0a0a0b] border-b border-white/[0.08] select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* 1. EDITORIAL MANIFESTO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24 pb-20 border-b border-white/[0.08] text-left">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
              <span className="w-2 h-2 bg-[#9d7e53]" />
              <span>Manifiesto de Autor</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight leading-[1.05]">
              Por qué no separar el lápiz del martillo.
            </h2>
            <div className="mt-6 text-xs font-mono text-white/40 uppercase tracking-widest">
              ARQ. MATEO VANDEN • SOCIO DIRECTOR
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-[#e8e4dc]/85 font-sans leading-relaxed text-base sm:text-lg font-light">
            <p className="first-letter:font-editorial first-letter:text-5xl first-letter:text-[#c5a880] first-letter:float-left first-letter:mr-3 first-letter:leading-none">
              La arquitectura contemporánea sufre de una fractura artificial: el despacho concibe en
              la pulcritud del render digital y un contratista ajeno intenta interpretar la escala
              con cuadrillas sin apego a la visión. El resultado son juntas defectuosas, materiales
              sustituidos por ahorro y un diálogo roto entre diseñador y cliente.
            </p>
            <p>
              En Atelier Vanden creemos en la figura histórica del maestro de obras. No enviamos un
              dossier a licitación pública: nuestros propios carpinteros cortan el nogal en nuestro
              taller, nuestros marmolistas repasan a mano el inglete a 45° y nuestros arquitectos
              directores pasan más horas con botas de seguridad en el polvo que detrás de una
              pantalla.
            </p>
            <p className="text-sm font-mono text-[#c5a880] pt-2">
              &ldquo;El silencio visual sólo se consigue cuando la técnica constructiva es tan
              rigurosa que desaparece.&rdquo;
            </p>
          </div>
        </div>

        {/* 2. TECHNICAL & LOGISTICS FAQ ACCORDION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          <div className="lg:col-span-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] block mb-2">
              Certeza Jurídica & Operativa
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl text-[#f4f3ef] font-normal mb-4">
              Preguntas Frecuentes de Obra & Permisos
            </h3>
            <p className="text-xs text-white/60 font-sans leading-relaxed">
              Transparencia contractual absoluta en normatividad municipal, control de riesgos,
              pólizas de seguro y mantenimiento de largo plazo.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className={`border transition-colors ${
                    isOpen
                      ? "bg-[#141417] border-[#c5a880]/60"
                      : "bg-[#111113]/50 border-white/[0.06] hover:border-white/20"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between cursor-pointer"
                  >
                    <span className="font-editorial text-lg sm:text-xl text-[#f4f3ef] font-medium pr-4">
                      {item.q}
                    </span>
                    <span className="p-1 border border-white/10 text-[#c5a880] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#e8e4dc]/75 font-sans leading-relaxed border-t border-white/[0.04]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
