"use client";

import React from "react";
import { tactileAudio } from "@/utils/audio";
import { ArrowUpRight, Compass, Shield, Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  onOpenScheduler: () => void;
}

export function Footer({ onOpenScheduler }: FooterProps) {
  const scrollToTop = () => {
    tactileAudio.playMechanicalSnap();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#080809] border-t border-white/[0.08] pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-left select-none overflow-hidden">
      {/* Background drafting grid */}
      <div className="absolute inset-0 arch-grid-pattern opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Callout / Contact Dock */}
        <div className="p-8 sm:p-12 bg-[#121215] border border-white/10 mb-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
          <div>
            <div className="inline-flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#c5a880]" />
              <span>Convocatoria de Obras Q4 / 2026</span>
            </div>
            <h3 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#f4f3ef] font-normal">
              ¿Listo para edificar sin intermediarios?
            </h3>
            <p className="text-xs sm:text-sm text-white/60 font-sans mt-2 max-w-xl">
              Solo aceptamos un número limitado de obras simultáneas para garantizar la presencia
              diaria de nuestros directores en el sitio de construcción.
            </p>
          </div>

          <button
            onClick={() => {
              tactileAudio.playMechanicalSnap();
              onOpenScheduler();
            }}
            data-cursor="AGENDAR"
            className="px-8 py-4 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-mono text-xs uppercase tracking-widest font-semibold flex items-center space-x-3 transition-colors cursor-pointer shrink-0 shadow-lg"
          >
            <span>Iniciar Inspección Técnica</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-16 border-b border-white/[0.08]">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 border border-[#9d7e53] flex items-center justify-center text-[#c5a880] font-mono text-sm font-bold">
                V
              </div>
              <span className="font-editorial text-2xl text-white font-medium">
                ATELIER VANDEN
              </span>
            </div>
            <p className="text-xs text-white/60 font-sans leading-relaxed max-w-sm">
              Estudio de arquitectura, interiorismo y construcción integral de alta gama. La
              indivisibilidad del lápiz y el martillo.
            </p>
            <div className="text-[10px] font-mono text-[#c5a880] flex items-center space-x-2 pt-2">
              <Compass className="w-3.5 h-3.5" />
              <span>CDMX • MADRID • ZÚRICH</span>
            </div>
          </div>

          {/* Locations & Studios */}
          <div className="space-y-2 font-mono text-xs text-white/70">
            <div className="text-[10px] uppercase text-[#9d7e53] tracking-widest mb-3">
              Sede Principal & Galería
            </div>
            <div>Campos Elíseos 204, Polanco</div>
            <div>Miguel Hidalgo, CDMX 11560</div>
            <div className="text-white/40 pt-1">Atención previa cita técnica</div>
          </div>

          {/* Workshop & Precision Joinery */}
          <div className="space-y-2 font-mono text-xs text-white/70">
            <div className="text-[10px] uppercase text-[#9d7e53] tracking-widest mb-3">
              Taller de Cantería & Nogal
            </div>
            <div>Atelier Industrial Vanden Norte</div>
            <div>Vallejo Industrial, CDMX</div>
            <div className="text-white/40 pt-1">Fabricación y corte de precisión 1:1</div>
          </div>

          {/* Direct Line */}
          <div className="space-y-2 font-mono text-xs text-white/70">
            <div className="text-[10px] uppercase text-[#9d7e53] tracking-widest mb-3">
              Contacto Directo
            </div>
            <div className="text-white hover:text-[#c5a880] transition-colors">
              contacto@ateliervanden.com
            </div>
            <div className="text-white hover:text-[#c5a880] transition-colors">
              +52 (55) 8432 9011
            </div>
            <div className="pt-2 text-[#c5a880] text-[10px]">
              Horario de obra: Lun–Vie 07:00 a 17:00
            </div>
          </div>
        </div>

        {/* Bottom CAD Stamp and Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-white/40 gap-4">
          <div className="flex items-center space-x-4">
            <span>© 2026 ATELIER VANDEN S.A. DE C.V.</span>
            <span>•</span>
            <span>TODOS LOS DERECHOS RESERVADOS</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={scrollToTop}
              className="text-[#c5a880] hover:underline cursor-pointer"
            >
              [SUBIR A LA CIMA ↑]
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
