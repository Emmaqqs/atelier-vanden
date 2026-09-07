"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { tactileAudio } from "@/utils/audio";
import { ArrowDown, Layers, Crosshair, Sparkles } from "lucide-react";
import { WALL_FINISHES } from "@/data/studioData";

interface HeroProps {
  onOpenScheduler: () => void;
}

export function Hero({ onOpenScheduler }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Inverse scale: starts at 1.15 and settles to 1.0
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.15, 1.0]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  const scrollToMaterials = () => {
    tactileAudio.playMechanicalSnap();
    const elem = document.querySelector("#materialoteca");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden arch-grid-pattern border-b border-white/[0.08]"
    >
      {/* Background Architectural Canvas with Reverse Scaling */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ scale: imageScale, opacity: imageOpacity }}
          className="relative w-full h-full"
        >
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop"
            alt="Interior arquitectónico minimalista con luz rasante y nogal"
            fill
            priority
            className="object-cover object-center filter brightness-[0.42] contrast-[1.12]"
          />
          {/* Subtle architectural gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0e] via-[#0d0d0e]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0e]/80 via-transparent to-[#0d0d0e]/80" />
        </motion.div>
      </div>

      {/* Decorative Technical Dimension Guidelines */}
      <div className="absolute top-32 left-8 hidden lg:flex items-center space-x-2 text-[10px] font-mono text-[#c5a880]/60 z-10 select-none">
        <Crosshair className="w-3 h-3 text-[#9d7e53]" />
        <span>EJE 01 / COTA VERTICAL: +3.40 M</span>
      </div>
      <div className="absolute top-32 right-8 hidden lg:flex items-center space-x-2 text-[10px] font-mono text-[#e8e4dc]/40 z-10 select-none">
        <span>TOLERANCIA CONSTRUCTIVA: ±0.2 MM</span>
        <div className="w-8 h-px bg-[#c5a880]/40" />
      </div>

      {/* Center Typographic Reveal */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-6xl mx-auto w-full my-auto text-left pt-12 sm:pt-20"
      >
        {/* Editorial Subtitle Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-3 mb-6 px-3 py-1.5 border border-[#9d7e53]/40 bg-[#9d7e53]/10 backdrop-blur-xs"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#e8e4dc]/90">
            Estudio de Arquitectura & Construcción Integral
          </span>
        </motion.div>

        {/* Masked Typographic Reveal (overflow: hidden with smooth upward motion) */}
        <div className="space-y-1 sm:space-y-2 mb-8">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#f4f3ef] font-normal tracking-tight leading-[1.02]"
            >
              La indivisibilidad
            </motion.h1>
          </div>

          <div className="overflow-hidden flex flex-wrap items-baseline gap-x-4">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#c5a880] italic font-light tracking-tight leading-[1.02]"
            >
              del trazo
            </motion.span>
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#f4f3ef] font-normal tracking-tight leading-[1.02]"
            >
              y la materia.
            </motion.span>
          </div>
        </div>

        {/* Narrative Statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="max-w-2xl text-base sm:text-lg text-[#e8e4dc]/80 font-light leading-relaxed font-sans mb-10"
        >
          No diseñamos planos para que un tercero interprete el vacío. Concebimos,
          calculamos y ejecutamos la totalidad de la obra con nuestros propios canteros,
          ebanistas y directores in-situ. Desde la cimentación profunda hasta el milímetro del
          inglete a 45°.
        </motion.p>

        {/* Magnetic Interactive Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="flex flex-wrap items-center gap-4 sm:gap-6"
        >
          <button
            onClick={scrollToMaterials}
            data-cursor="INTERACTUAR"
            className="group relative inline-flex items-center space-x-3 px-7 py-4 bg-[#f4f3ef] text-[#0d0d0e] font-mono text-xs uppercase tracking-widest font-semibold hover:bg-[#c5a880] transition-colors cursor-pointer"
          >
            <Layers className="w-4 h-4 text-[#0d0d0e] transition-transform group-hover:rotate-12" />
            <span>Simulador de Materialidad</span>
          </button>

          <button
            onClick={() => {
              tactileAudio.playMechanicalSnap();
              onOpenScheduler();
            }}
            data-cursor="CONTACTAR"
            className="inline-flex items-center space-x-3 px-7 py-4 border border-white/20 hover:border-[#c5a880] text-[#e8e4dc] hover:text-[#c5a880] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer bg-black/40 backdrop-blur-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#9d7e53]" />
            <span>Agendar Inspección de Obra</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom Architectural Material Swatch Ticker & Quick Preview */}
      <div className="relative z-10 mt-12 pt-6 border-t border-white/[0.08] w-full">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
            <span className="w-2 h-2 rounded-xs bg-[#9d7e53]" />
            <span>Catálogo Táctil Inmediato:</span>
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
                <div className="flex flex-col truncate">
                  <span className="text-[11px] text-[#f4f3ef] group-hover:text-[#c5a880] transition-colors truncate">
                    {finish.name.split(" ")[0]}
                  </span>
                  <span className="text-[9px] font-mono text-white/40 truncate">
                    {finish.specs.thickness}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-2 text-[10px] font-mono text-white/40">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#9d7e53]" />
            <span>DESPLAZAR PARA EXPLORAR</span>
          </div>
        </div>
      </div>
    </section>
  );
}
