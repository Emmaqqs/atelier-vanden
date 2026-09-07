"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Eye, Compass, HeartHandshake, Wrench, Sparkles } from "lucide-react";
import { tactileAudio } from "@/utils/audio";
import { useViewMode } from "@/context/ViewModeContext";

interface TopBarProps {
  onOpenScheduler: () => void;
}

export function TopBar({ onOpenScheduler }: TopBarProps) {
  const { mode, toggleMode } = useViewMode();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [lightsOut, setLightsOut] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    tactileAudio.isSoundEnabled = next;
    setSoundEnabled(next);
    if (next) {
      tactileAudio.playMechanicalSnap();
    }
  };

  const toggleLightsOut = () => {
    const next = !lightsOut;
    setLightsOut(next);
    tactileAudio.playMechanicalSnap();
    if (next) {
      document.body.classList.add("lights-out");
    } else {
      document.body.classList.remove("lights-out");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0d0d0e]/95 backdrop-blur-md border-b border-white/[0.07] lights-dimmable select-none transition-opacity duration-500">
      {/* Top Graphic Progress Indicator */}
      <div className="relative w-full h-1 bg-[#18181b] overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#9d7e53] via-[#c5a880] to-[#e8e4dc] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Primary Top Bar Contents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between text-[11px] font-mono tracking-wider">
        {/* Left: Studio Location & Focus */}
        <div className="flex items-center space-x-4 text-[#e8e4dc]/60">
          <div className="flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-[#9d7e53]" />
            <span className="text-[#e8e4dc]/90 font-medium">ATELIER VANDEN</span>
          </div>
          <span className="text-white/20 hidden md:inline">|</span>
          <div className="hidden md:flex items-center space-x-1">
            <span>SEDE:</span>
            <span className="text-[#c5a880] font-medium">POLANCO / CDMX</span>
          </div>
          <span className="text-white/20 hidden lg:inline">|</span>
          <div className="hidden lg:flex items-center space-x-1">
            <span>ESPECIALIDAD:</span>
            <span className="text-white/70">INTERIORISMO & EBANISTERÍA</span>
          </div>
        </div>

        {/* Center: Global Dual-Mode Switcher (Modo Comprador vs Modo Técnico) */}
        <div className="flex items-center bg-[#161619] border border-[#c5a880]/30 p-0.5 rounded-xs shadow-inner">
          <button
            onClick={() => {
              if (mode !== "habitable") toggleMode();
            }}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded-xs transition-all cursor-pointer ${
              mode === "habitable"
                ? "bg-[#c5a880] text-[#0d0d0e] font-bold shadow-md"
                : "text-white/50 hover:text-white"
            }`}
            title="Explicaciones en lenguaje cálido, sin tecnicismos difíciles, enfocado en confort y tranquilidad"
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            <span className="text-[10px] uppercase font-semibold tracking-wide">Modo Comprador</span>
          </button>
          <button
            onClick={() => {
              if (mode !== "tecnico") toggleMode();
            }}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded-xs transition-all cursor-pointer ${
              mode === "tecnico"
                ? "bg-[#c5a880] text-[#0d0d0e] font-bold shadow-md"
                : "text-white/50 hover:text-white"
            }`}
            title="Datos de taller, tolerancias milimétricas, tipos de maderas y fichas técnicas"
          >
            <Wrench className="w-3.5 h-3.5" />
            <span className="text-[10px] uppercase font-semibold tracking-wide">Modo Técnico</span>
          </button>
        </div>

        {/* Right: Controls (Sound, Immersion, Quick Booking) */}
        <div className="flex items-center space-x-3">
          {/* Audio Feedback Toggle */}
          <button
            onClick={toggleSound}
            title={soundEnabled ? "Desactivar retroalimentación táctil" : "Activar retroalimentación táctil"}
            className="flex items-center space-x-1 text-[#e8e4dc]/70 hover:text-[#c5a880] transition-colors py-1 px-1.5 rounded hover:bg-white/[0.04] cursor-pointer"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#9d7e53]" />
                <span className="text-[10px] hidden md:inline">AUDIO</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-white/40" />
                <span className="text-[10px] hidden md:inline text-white/40">AUDIO</span>
              </>
            )}
          </button>

          <span className="text-white/20">|</span>

          {/* Lights Out Toggle */}
          <button
            onClick={toggleLightsOut}
            title="Modo Inmersión: visualización pura sin distracciones"
            className={`flex items-center space-x-1 transition-colors py-1 px-1.5 rounded hover:bg-white/[0.04] cursor-pointer ${
              lightsOut ? "text-[#c5a880] font-medium" : "text-[#e8e4dc]/70 hover:text-white"
            }`}
          >
            <Eye className={`w-3.5 h-3.5 ${lightsOut ? "text-[#c5a880]" : "text-white/60"}`} />
            <span className="text-[10px] hidden md:inline">INMERSIÓN</span>
          </button>

          <span className="text-white/20">|</span>

          {/* Quick Schedule CTA */}
          <button
            onClick={() => {
              tactileAudio.playClick(1500);
              onOpenScheduler();
            }}
            className="text-[10px] uppercase tracking-wider text-[#0d0d0e] bg-[#c5a880] hover:bg-[#dfcaa8] px-2.5 py-1 font-semibold rounded-xs transition-colors cursor-pointer"
          >
            Asesoría
          </button>
        </div>
      </div>
    </header>
  );
}
