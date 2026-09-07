"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { tactileAudio } from "@/utils/audio";
import { MoveHorizontal, Info, ShieldAlert, Sparkles } from "lucide-react";
import { BEFORE_AFTER_DATA } from "@/data/studioData";

export function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0 to 100
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [activeAnnotation, setActiveAnnotation] = useState<string | null>(null);
  const [scopeFilter, setScopeFilter] = useState<"integral" | "parcial" | "diseno">("integral");

  const containerRef = useRef<HTMLDivElement>(null);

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

  return (
    <section
      id="comparador"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#0a0a0b] border-b border-white/[0.08] select-none"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 border-b border-white/[0.08] pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
              <span className="w-2 h-2 bg-[#9d7e53]" />
              <span>Módulo 02 / Demostración de Transformación 1:1</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              Obra Gris vs. Entrega Final
            </h2>
          </div>

          {/* Scope Filter Selector */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="text-white/40 mr-2 uppercase">Filtrar Alcance:</span>
            <button
              onClick={() => {
                tactileAudio.playClick();
                setScopeFilter("integral");
              }}
              className={`px-3 py-1.5 border transition-colors cursor-pointer ${
                scopeFilter === "integral"
                  ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold"
                  : "bg-white/[0.03] border-white/10 text-white/70 hover:text-white"
              }`}
            >
              Llave en Mano (Integral)
            </button>
            <button
              onClick={() => {
                tactileAudio.playClick();
                setScopeFilter("parcial");
              }}
              className={`px-3 py-1.5 border transition-colors cursor-pointer ${
                scopeFilter === "parcial"
                  ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold"
                  : "bg-white/[0.03] border-white/10 text-white/70 hover:text-white"
              }`}
            >
              Remodelación Parcial
            </button>
            <button
              onClick={() => {
                tactileAudio.playClick();
                setScopeFilter("diseno");
              }}
              className={`px-3 py-1.5 border transition-colors cursor-pointer ${
                scopeFilter === "diseno"
                  ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold"
                  : "bg-white/[0.03] border-white/10 text-white/70 hover:text-white"
              }`}
            >
              Solo Proyecto Ejecutivo
            </button>
          </div>
        </div>

        {/* Comparison Viewport */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          data-cursor="COMPARAR"
          className="relative h-[480px] sm:h-[620px] w-full border border-white/10 bg-[#0d0d0e] overflow-hidden cursor-ew-resize shadow-2xl rounded-xs"
        >
          {/* AFTER IMAGE (Background Layer - 100% width) */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={BEFORE_AFTER_DATA.afterImage}
              alt="Entrega final de interiorismo de lujo y arquitectura terminada"
              fill
              className="object-cover object-center"
            />
            {/* After Label Badge */}
            <div className="absolute top-6 right-6 z-20 px-3.5 py-1.5 bg-[#0d0d0e]/85 backdrop-blur-md border border-[#c5a880] text-[11px] font-mono uppercase tracking-widest text-[#c5a880]">
              [DÍA 90: ENTREGA FINAL LLAVE EN MANO]
            </div>
          </div>

          {/* BEFORE IMAGE (Clipped Overlay Layer) */}
          <div
            className="absolute inset-0 h-full overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <div className="relative w-full h-full" style={{ width: containerRef.current?.offsetWidth || "100%" }}>
              <Image
                src={BEFORE_AFTER_DATA.beforeImage}
                alt="Obra gris y estructura en demolición y armado"
                fill
                className="object-cover object-center filter grayscale-[30%] contrast-[1.1]"
              />
              {/* Before Label Badge */}
              <div className="absolute top-6 left-6 z-20 px-3.5 py-1.5 bg-[#0d0d0e]/85 backdrop-blur-md border border-white/30 text-[11px] font-mono uppercase tracking-widest text-[#e8e4dc]">
                [DÍA 14: OBRA GRIS & ESTRUCTURA VISTA]
              </div>
            </div>
          </div>

          {/* Vertical Dividing Handle Line */}
          <div
            className="absolute top-0 bottom-0 z-30 w-1 bg-[#c5a880] shadow-[0_0_15px_rgba(197,168,128,0.7)]"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Center Circular Tactile Handle */}
            <div
              onMouseDown={handleMouseDown}
              onTouchStart={handleMouseDown}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0d0d0e] border-2 border-[#c5a880] flex items-center justify-center text-[#c5a880] shadow-xl hover:scale-110 active:scale-95 transition-transform"
            >
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>

          {/* Annotation Hotspots */}
          {BEFORE_AFTER_DATA.annotations.map((ann) => {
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
                  className={`w-6 h-6 rounded-full border flex items-center justify-center text-[11px] font-mono font-bold transition-transform hover:scale-125 cursor-pointer shadow-lg ${
                    isBeforeSide
                      ? "bg-[#18181b]/90 border-white/50 text-white"
                      : "bg-[#0d0d0e]/90 border-[#c5a880] text-[#c5a880]"
                  }`}
                >
                  !
                </button>

                {/* Popover */}
                {activeAnnotation === ann.id && (
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-72 p-4 bg-[#131315]/95 border border-white/20 backdrop-blur-xl shadow-2xl z-40 rounded-xs text-left">
                    <div className="flex items-center space-x-1.5 text-[9px] font-mono uppercase tracking-widest text-[#9d7e53] mb-1">
                      <Info className="w-3 h-3" />
                      <span>Inspección Técnica de Detalle</span>
                    </div>

                    <div className="mt-2 space-y-2 text-xs font-sans">
                      <div className="p-2 bg-white/[0.02] border-l-2 border-white/30">
                        <div className="text-[10px] font-mono text-white/50 uppercase">
                          En Obra Gris:
                        </div>
                        <div className="font-semibold text-white/90">{ann.beforeTitle}</div>
                        <div className="text-white/60 text-[11px]">{ann.beforeDesc}</div>
                      </div>

                      <div className="p-2 bg-[#9d7e53]/10 border-l-2 border-[#c5a880]">
                        <div className="text-[10px] font-mono text-[#c5a880] uppercase">
                          Entrega Terminada:
                        </div>
                        <div className="font-semibold text-[#f4f3ef]">{ann.afterTitle}</div>
                        <div className="text-white/80 text-[11px]">{ann.afterDesc}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Metrics Bar for Transformation */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="p-4 bg-[#131315] border border-white/[0.06]">
            <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-1">
              <ShieldAlert className="w-3.5 h-3.5 text-[#9d7e53]" />
              <span>Cero Vicios Ocultos</span>
            </div>
            <h5 className="font-editorial text-lg text-white font-medium">
              Pruebas de Presión 48h
            </h5>
            <p className="text-xs text-white/60 font-sans mt-1">
              Cada tubería y circuito es auditado con manómetro digital antes de cerrar muros o colar
              losas.
            </p>
          </div>

          <div className="p-4 bg-[#131315] border border-white/[0.06]">
            <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#9d7e53]" />
              <span>Alineación Milimétrica</span>
            </div>
            <h5 className="font-editorial text-lg text-white font-medium">
              Láseres Plomada 3D
            </h5>
            <p className="text-xs text-white/60 font-sans mt-1">
              Cotejamos desniveles con escaneo óptico para que las juntas de piso y muros no tengan
              desfase visual.
            </p>
          </div>

          <div className="p-4 bg-[#131315] border border-white/[0.06]">
            <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-1">
              <MoveHorizontal className="w-3.5 h-3.5 text-[#9d7e53]" />
              <span>Deslice Táctil</span>
            </div>
            <h5 className="font-editorial text-lg text-white font-medium">
              Interacción Inercial
            </h5>
            <p className="text-xs text-white/60 font-sans mt-1">
              Arrastra el control central horizontalmente para descubrir cómo nace el silencio desde
              el escombro.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
