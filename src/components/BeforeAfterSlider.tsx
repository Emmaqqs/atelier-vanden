"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { tactileAudio } from "@/utils/audio";
import {
  MoveHorizontal,
  Info,
  ShieldCheck,
  Sparkles,
  Sofa,
  Utensils,
  Bed,
  Check,
  Layers,
  Wrench,
  HeartHandshake,
} from "lucide-react";
import { BEFORE_AFTER_SPACES, BeforeAfterSpace } from "@/data/studioData";
import { useViewMode } from "@/context/ViewModeContext";

export function BeforeAfterSlider() {
  const { mode } = useViewMode();
  const [activeSpaceIdx, setActiveSpaceIdx] = useState<number>(0);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0 to 100
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [activeAnnotation, setActiveAnnotation] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const activeSpace: BeforeAfterSpace = BEFORE_AFTER_SPACES[activeSpaceIdx];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = () => {
    tactileAudio.playClick(1500);
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleSpaceChange = (idx: number) => {
    tactileAudio.playMechanicalSnap();
    setActiveSpaceIdx(idx);
    setActiveAnnotation(null);
  };

  return (
    <section
      id="comparador"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#0a0a0b] border-b border-white/[0.08] select-none"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 border-b border-white/[0.08] pb-8 gap-6 text-left">
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
              <span className="w-2 h-2 bg-[#9d7e53]" />
              <span>
                {mode === "habitable"
                  ? "Módulo 02 / Transformación de tu Espacio"
                  : "Módulo 02 / Cotejo Arquitectónico 1:1"}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              {mode === "habitable"
                ? "Antes vs. Después de la Intervención"
                : "Estado Previo vs. Proyecto de Interiorismo"}
            </h2>
            <p className="font-editorial italic text-base sm:text-xl text-[#c5a880] mt-2">
              {mode === "habitable"
                ? `“${activeSpace.buyerHeading}”`
                : `“${activeSpace.techHeading}”`}
            </p>
          </div>

          {/* Space Selector Tabs (Sala, Cocina/Comedor, Recámara) */}
          <div className="flex flex-wrap items-center gap-2">
            {BEFORE_AFTER_SPACES.map((space, idx) => {
              const isSelected = activeSpaceIdx === idx;
              return (
                <button
                  key={space.id}
                  onClick={() => handleSpaceChange(idx)}
                  className={`px-3.5 py-2 text-xs font-mono tracking-wider border transition-all cursor-pointer flex items-center space-x-2 ${
                    isSelected
                      ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold shadow-md"
                      : "bg-white/[0.02] border-white/10 text-white/70 hover:text-white hover:border-white/20"
                  }`}
                >
                  {idx === 0 && <Sofa className="w-3.5 h-3.5" />}
                  {idx === 1 && <Utensils className="w-3.5 h-3.5" />}
                  {idx === 2 && <Bed className="w-3.5 h-3.5" />}
                  <span>{space.roomType}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Narrative Summary Bar */}
        <div className="mb-6 p-4 bg-[#141417] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono text-[#9d7e53] uppercase tracking-wider">
              {activeSpace.roomType} • {activeSpace.location} • {activeSpace.scope}
            </span>
            <p className="text-xs sm:text-sm text-white/90 font-sans">
              <strong>{mode === "habitable" ? "La transformación:" : "Criterio de intervención:"}</strong>{" "}
              {mode === "habitable" ? activeSpace.buyerSummary : activeSpace.techSummary}
            </p>
          </div>
          <div className="text-[11px] font-mono text-white/50 shrink-0">
            Tiempo de diseño y montaje: <span className="text-[#c5a880]">{activeSpace.duration}</span>
          </div>
        </div>

        {/* Comparison Viewport with 100% Exact ClipPath */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          data-cursor="ARRASTRAR"
          className="relative h-[480px] sm:h-[620px] w-full border border-white/10 bg-[#070708] overflow-hidden cursor-ew-resize shadow-2xl rounded-xs select-none"
        >
          {/* AFTER IMAGE (Designed and Furnished by Vanden - 100% full background) */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={activeSpace.afterImage}
              alt={`${activeSpace.title} amueblado y decorado`}
              fill
              priority
              className="object-cover object-center"
            />
            {/* After Label Badge */}
            <div className="absolute top-6 right-6 z-20 px-3.5 py-1.5 bg-[#0d0d0e]/85 backdrop-blur-md border border-[#c5a880] text-[11px] font-mono uppercase tracking-widest text-[#c5a880]">
              {activeSpace.afterLabel}
            </div>
          </div>

          {/* BEFORE IMAGE (Empty Unfurnished Room - with CSS clip-path inset) */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
              clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
            }}
          >
            <Image
              src={activeSpace.beforeImage}
              alt={`${activeSpace.title} vacío sin amueblar`}
              fill
              priority
              className="object-cover object-center filter contrast-[1.05]"
            />
            {/* Before Label Badge */}
            <div className="absolute top-6 left-6 z-20 px-3.5 py-1.5 bg-[#0d0d0e]/85 backdrop-blur-md border border-white/30 text-[11px] font-mono uppercase tracking-widest text-[#e8e4dc]">
              {activeSpace.beforeLabel}
            </div>
          </div>

          {/* Dividing Vertical Line and Handle */}
          <div
            className="absolute top-0 bottom-0 z-30 w-1 bg-[#c5a880] shadow-[0_0_20px_rgba(197,168,128,0.8)] pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div
              onMouseDown={handleMouseDown}
              onTouchStart={handleMouseDown}
              className="pointer-events-auto absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#0d0d0e] border-2 border-[#c5a880] flex items-center justify-center text-[#c5a880] shadow-2xl hover:scale-110 active:scale-95 transition-transform cursor-ew-resize"
              title="Arrastra para comparar el departamento vacío vs terminado"
            >
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>

          {/* Interactive Annotation Hotspots */}
          {activeSpace.annotations.map((ann) => {
            const isBeforeSide = ann.x < sliderPosition;
            return (
              <div
                key={ann.id}
                style={{ left: `${ann.x}%`, top: `${ann.y}%` }}
                className="absolute z-25 -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    tactileAudio.playClick(1800);
                    setActiveAnnotation(activeAnnotation === ann.id ? null : ann.id);
                  }}
                  data-cursor="DETALLE"
                  className={`w-6 h-6 rounded-full border flex items-center justify-center text-[11px] font-mono font-bold transition-transform hover:scale-125 cursor-pointer shadow-xl ${
                    isBeforeSide
                      ? "bg-[#18181b]/95 border-white/60 text-white"
                      : "bg-[#0d0d0e]/95 border-[#c5a880] text-[#c5a880]"
                  }`}
                  aria-label="Ver detalle de intervención"
                >
                  !
                </button>

                {activeAnnotation === ann.id && (
                  <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-72 sm:w-80 p-4 bg-[#131315]/98 border border-[#c5a880]/60 backdrop-blur-xl shadow-2xl z-40 rounded-xs text-left">
                    <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-widest text-[#9d7e53] mb-1">
                      <div className="flex items-center space-x-1">
                        <Info className="w-3 h-3" />
                        <span>
                          {mode === "habitable"
                            ? "Detalle de Confort"
                            : "Ficha Técnica de Detalle"}
                        </span>
                      </div>
                      <button
                        onClick={() => setActiveAnnotation(null)}
                        className="text-white/40 hover:text-white"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="mt-2 space-y-2 text-xs font-sans">
                      <div className="p-2 bg-white/[0.02] border-l-2 border-white/30">
                        <div className="text-[10px] font-mono text-white/50 uppercase">
                          Estado Previo (Vacío):
                        </div>
                        <div className="font-semibold text-white/90">{ann.beforeText}</div>
                      </div>

                      <div className="p-2 bg-[#9d7e53]/10 border-l-2 border-[#c5a880]">
                        <div className="text-[10px] font-mono text-[#c5a880] uppercase">
                          Con el Diseño de Vanden:
                        </div>
                        <div className="font-semibold text-[#f4f3ef]">{ann.afterText}</div>
                      </div>

                      <div className="p-2 bg-[#c5a880]/15 border border-[#c5a880]/30 text-[11px] font-sans text-[#e8e4dc]">
                        <span className="font-semibold text-[#c5a880] block text-[10px] font-mono uppercase">
                          {mode === "habitable" ? "Lo que ganas tú al vivir aquí:" : "Especificación Técnica:"}
                        </span>
                        {mode === "habitable" ? ann.buyerBenefit : ann.techSpec}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Feature Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="p-4 bg-[#131315] border border-white/[0.06]">
            <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-1">
              <Sofa className="w-3.5 h-3.5 text-[#9d7e53]" />
              <span>{mode === "habitable" ? "Mobiliario a Medida" : "Ebanistería Integrada"}</span>
            </div>
            <h5 className="font-editorial text-lg text-white font-medium">
              {mode === "habitable" ? "Aprovechamiento Total" : "Modulación Milimétrica"}
            </h5>
            <p className="text-xs text-white/60 font-sans mt-1">
              {mode === "habitable"
                ? "Diseñamos sofás, clósets y libreros adaptados exactamente a tu espacio para que no sobre ni falte un centímetro."
                : "Fabricación a medida con herrajes ocultos Blum, tolerancias < 1.0 mm y madera estufada de primera calidad."}
            </p>
          </div>

          <div className="p-4 bg-[#131315] border border-white/[0.06]">
            <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#9d7e53]" />
              <span>{mode === "habitable" ? "Luz que Relaja" : "Luminotecnia 2700K"}</span>
            </div>
            <h5 className="font-editorial text-lg text-white font-medium">
              {mode === "habitable" ? "Iluminación Acogedora" : "CRI > 98 & Escenas DALI"}
            </h5>
            <p className="text-xs text-white/60 font-sans mt-1">
              {mode === "habitable"
                ? "Eliminamos los focos fríos de techo. Creamos una luz indirecta suave y dorada para tus noches de lectura y descanso."
                : "Fosas perimetrales rasantes, control de deslumbramiento UGR < 16 e integración domótica con escenas circadianas."}
            </p>
          </div>

          <div className="p-4 bg-[#131315] border border-white/[0.06]">
            <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#9d7e53]" />
              <span>{mode === "habitable" ? "Entrega Llave en Mano" : "Garantía de 5 Años"}</span>
            </div>
            <h5 className="font-editorial text-lg text-white font-medium">
              {mode === "habitable" ? "Cero Estrés para Ti" : "Auditoría de Calidad"}
            </h5>
            <p className="text-xs text-white/60 font-sans mt-1">
              {mode === "habitable"
                ? "Te entregamos tu departamento 100% amueblado, aromatizado, limpio y listo para que lo disfrutes desde el día uno."
                : "Checklist de 120 puntos de control de acabados, póliza de garantía por escrito y manual de mantenimiento preventivo."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
