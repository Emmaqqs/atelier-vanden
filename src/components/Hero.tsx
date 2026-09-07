"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { tactileAudio } from "@/utils/audio";
import { ArrowDown, Layers, Sparkles, Sofa, Compass, Check, Sun, Moon, Sunset } from "lucide-react";
import { WALL_FINISHES } from "@/data/studioData";
import { useViewMode } from "@/context/ViewModeContext";

interface HeroProps {
  onOpenScheduler: () => void;
}

export function Hero({ onOpenScheduler }: HeroProps) {
  const { mode } = useViewMode();
  const [ambientLight, setAmbientLight] = useState<"day" | "sunset" | "night">("sunset");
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

  const getAmbientFilter = () => {
    switch (ambientLight) {
      case "day":
        return "brightness(0.55) contrast(1.15) hue-rotate(-5deg)";
      case "night":
        return "brightness(0.32) contrast(1.25) sepia(0.2)";
      case "sunset":
      default:
        return "brightness(0.44) contrast(1.1) sepia(0.15)";
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden arch-grid-pattern border-b border-white/[0.08] select-none"
    >
      {/* Background Architectural Space Photo with Interactive Ambient Light */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ scale: imageScale, opacity: imageOpacity }}
          className="relative w-full h-full"
        >
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"
            alt="Interiorismo corporativo y residencial de autor en nogal y luz rasante"
            fill
            priority
            className="object-cover object-center transition-all duration-700"
            style={{ filter: getAmbientFilter() }}
          />

          {/* Dynamic Light Gradient Overlay */}
          <div
            className="absolute inset-0 transition-colors duration-700 pointer-events-none"
            style={{
              background:
                ambientLight === "day"
                  ? "radial-gradient(circle at 70% 30%, rgba(255, 255, 255, 0.08) 0%, transparent 60%)"
                  : ambientLight === "sunset"
                  ? "radial-gradient(circle at 70% 30%, rgba(217, 140, 60, 0.18) 0%, transparent 65%)"
                  : "radial-gradient(circle at 70% 30%, rgba(255, 170, 70, 0.08) 0%, transparent 60%)",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0e] via-[#0d0d0e]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0e]/90 via-transparent to-[#0d0d0e]/90" />
        </motion.div>
      </div>

      {/* Top Floating Controls: Mode Status & Ambient Light Scenario Switcher */}
      <div className="relative z-10 flex items-center justify-between max-w-6xl mx-auto w-full pt-4">
        <div className="hidden sm:flex items-center space-x-2 text-[10px] font-mono text-[#c5a880]/80">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-pulse" />
          <span>
            {mode === "habitable"
              ? "INTERIORISMO EJECUTIVO & RESIDENCIAL"
              : "ESPECIFICACIONES TÉCNICAS DE EBANISTERÍA"}
          </span>
        </div>

        {/* Ambient Lighting Toggle */}
        <div className="flex items-center space-x-1 p-1 bg-[#141417]/80 backdrop-blur-md border border-white/10 rounded-xs text-[10px] font-mono ml-auto">
          <span className="text-white/40 px-1.5 hidden md:inline">LUZ DEL ESPACIO:</span>
          <button
            onClick={() => {
              tactileAudio.playClick(1500);
              setAmbientLight("day");
            }}
            className={`px-2 py-1 flex items-center space-x-1 rounded-xs transition-colors cursor-pointer ${
              ambientLight === "day" ? "bg-[#c5a880] text-[#0d0d0e] font-bold" : "text-white/60 hover:text-white"
            }`}
            title="Simular luz de día natural 5000K"
          >
            <Sun className="w-3 h-3" />
            <span className="hidden sm:inline">Día</span>
          </button>
          <button
            onClick={() => {
              tactileAudio.playClick(1700);
              setAmbientLight("sunset");
            }}
            className={`px-2 py-1 flex items-center space-x-1 rounded-xs transition-colors cursor-pointer ${
              ambientLight === "sunset" ? "bg-[#c5a880] text-[#0d0d0e] font-bold" : "text-white/60 hover:text-white"
            }`}
            title="Simular tarde dorada 3200K"
          >
            <Sunset className="w-3 h-3" />
            <span className="hidden sm:inline">Tarde</span>
          </button>
          <button
            onClick={() => {
              tactileAudio.playClick(1900);
              setAmbientLight("night");
            }}
            className={`px-2 py-1 flex items-center space-x-1 rounded-xs transition-colors cursor-pointer ${
              ambientLight === "night" ? "bg-[#c5a880] text-[#0d0d0e] font-bold" : "text-white/60 hover:text-white"
            }`}
            title="Simular luz nocturna íntima 2400K"
          >
            <Moon className="w-3 h-3" />
            <span className="hidden sm:inline">Noche</span>
          </button>
        </div>
      </div>

      {/* Main Center Typographic Hero */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-6xl mx-auto w-full my-auto text-left pt-8 sm:pt-14"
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
              ? "Sedes Corporativas • Despachos Boutique • Residencias de Alta Gama"
              : "Arquitectura Interior • Ebanistería a Medida & Control Acústico"}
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
              {mode === "habitable" ? "El arte de trabajar y vivir" : "La indivisibilidad"}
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
              {mode === "habitable" ? "en absoluta calma." : "del trazo y la ebanistería."}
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
            ? "Transformamos oficinas corporativas, despachos de dirección y residencias en espacios de máxima categoría. Nos encargamos de todo: el proyecto 3D, la ebanistería a medida en madera de nogal, los acabados murales continuos, la iluminación cálida y la entrega llave en mano. Cero estrés para ti."
            : "Estudio de arquitectura interior especializado en sedes corporativas y residencias privadas. Carpintería fija al milímetro con tolerancias DIN, envolventes acústicas NRC 0.88 y luminotecnia con escenas DALI a 2700K."}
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
            className="group inline-flex items-center space-x-3 px-7 py-4 bg-[#f4f3ef] text-[#0d0d0e] font-mono text-xs uppercase tracking-widest font-semibold hover:bg-[#c5a880] transition-colors cursor-pointer shadow-xl"
          >
            <span>Ver Antes vs. Después</span>
          </button>

          <button
            onClick={scrollToMaterials}
            data-cursor="DISEÑAR"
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
