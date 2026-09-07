"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { tactileAudio } from "@/utils/audio";
import { ArrowDown, Layers, Sparkles, Sofa, Compass, Check } from "lucide-react";
import { WALL_FINISHES } from "@/data/studioData";
import { useViewMode } from "@/context/ViewModeContext";

interface HeroProps {
  onOpenScheduler: () => void;
}

export function Hero({ onOpenScheduler }: HeroProps) {
  const { mode } = useViewMode();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.12, 1.0]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const scrollToBeforeAfter = () => {
    tactileAudio.playMechanicalSnap();
    const elem = document.querySelector("#comparador");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToMaterials = () => {
    tactileAudio.playMechanicalSnap();
    const elem = document.querySelector("#materialoteca");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden arch-grid-pattern border-b border-white/[0.08] select-none"
    >
      {/* Background Architectural Interior Photo with Inverse Scaling */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ scale: imageScale, opacity: imageOpacity }}
          className="relative w-full h-full"
        >
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop"
            alt="Interiorismo cálido minimalista de autor con nogal y luz rasante"
            fill
            priority
            className="object-cover object-center filter brightness-[0.42] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0e] via-[#0d0d0e]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0e]/85 via-transparent to-[#0d0d0e]/85" />
        </motion.div>
      </div>

      {/* Mode Tag & Status */}
      <div className="absolute top-28 left-8 hidden lg:flex items-center space-x-2 text-[10px] font-mono text-[#c5a880]/70 z-10">
        <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
        <span>
          {mode === "habitable"
            ? "MODO COMPRADOR RESIDENCIAL ACTIVO"
            : "MODO TÉCNICO / ESPECIFICACIONES DRO"}
        </span>
      </div>

      {/* Main Center Typographic Hero */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-6xl mx-auto w-full my-auto text-left pt-12 sm:pt-20"
      >
        {/* Category Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center space-x-2.5 mb-6 px-3.5 py-1.5 border border-[#9d7e53]/40 bg-[#9d7e53]/10 backdrop-blur-xs"
        >
          <Sofa className="w-3.5 h-3.5 text-[#c5a880]" />
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#e8e4dc]/90">
            {mode === "habitable"
              ? "Interiorismo de Alta Gama • Mobiliario a Medida"
              : "Arquitectura Interior • Ebanistería & Proyecto Ejecutivo"}
          </span>
        </motion.div>

        {/* Large Editorial Title */}
        <div className="space-y-1 sm:space-y-2 mb-8">
          <div className="overflow-hidden">
            <motion.h1
              key={`h1-${mode}`}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#f4f3ef] font-normal tracking-tight leading-[1.02]"
            >
              {mode === "habitable" ? "El arte de vivir" : "La indivisibilidad"}
            </motion.h1>
          </div>

          <div className="overflow-hidden flex flex-wrap items-baseline gap-x-4">
            <motion.span
              key={`h2-${mode}`}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#c5a880] italic font-light tracking-tight leading-[1.02]"
            >
              {mode === "habitable" ? "en absoluta calma." : "del trazo y la materia."}
            </motion.span>
          </div>
        </div>

        {/* Editorial Subtitle based on ViewMode */}
        <motion.p
          key={`p-${mode}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl text-base sm:text-lg text-[#e8e4dc]/85 font-light leading-relaxed font-sans mb-10"
        >
          {mode === "habitable"
            ? "Transformamos departamentos vacíos o desactualizados en hogares cálidos, elegantes y listos para habitar. Nos encargamos de todo: el diseño, la ebanistería en madera de nogal, los acabados de muro, los muebles y la iluminación. Cero preocupaciones para ti."
            : "Estudio de arquitectura interior especializado en carpintería fina a medida, acabados murales continuos de microcemento y cal apagada, y proyectos luminotécnicos con escenas regulables a 2700K."}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-wrap items-center gap-4 sm:gap-6"
        >
          <button
            onClick={scrollToBeforeAfter}
            data-cursor="VER CAMBIO"
            className="group inline-flex items-center space-x-3 px-7 py-4 bg-[#f4f3ef] text-[#0d0d0e] font-mono text-xs uppercase tracking-widest font-semibold hover:bg-[#c5a880] transition-colors cursor-pointer"
          >
            <span>Ver Antes vs. Después</span>
          </button>

          <button
            onClick={scrollToMaterials}
            data-cursor="PROBAR"
            className="inline-flex items-center space-x-3 px-7 py-4 border border-white/20 hover:border-[#c5a880] text-[#e8e4dc] hover:text-[#c5a880] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer bg-black/40 backdrop-blur-xs"
          >
            <Layers className="w-4 h-4 text-[#9d7e53]" />
            <span>Simulador & Muestras Táctiles</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom Finish Preview Ticker */}
      <div className="relative z-10 mt-12 pt-6 border-t border-white/[0.08] w-full text-left">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
            <span className="w-2 h-2 rounded-xs bg-[#9d7e53]" />
            <span>Materiales de Autor Disponibles:</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full sm:w-auto">
            {WALL_FINISHES.map((finish) => (
              <button
                key={finish.id}
                onClick={scrollToMaterials}
                className="flex items-center space-x-2.5 px-3 py-1.5 bg-[#141417]/80 hover:bg-[#1a1a1f] border border-white/[0.06] hover:border-[#9d7e53]/50 transition-all text-left group cursor-pointer"
              >
                <div
                  className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0"
                  style={{ backgroundColor: finish.colorTone }}
                />
                <span className="text-[11px] text-[#f4f3ef] group-hover:text-[#c5a880] transition-colors truncate">
                  {finish.name}
                </span>
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-2 text-[10px] font-mono text-white/40">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#9d7e53]" />
            <span>DESPLAZAR HACIA ABAJO</span>
          </div>
        </div>
      </div>
    </section>
  );
}
