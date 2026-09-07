"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { tactileAudio } from "@/utils/audio";
import {
  Sun,
  Layers,
  ZoomIn,
  FileText,
  Clock,
  Hammer,
  ShieldCheck,
  Check,
  Download,
  X,
  Maximize2,
  Sliders,
  Scan,
} from "lucide-react";
import { WALL_FINISHES, WallFinish } from "@/data/studioData";

export function WallSimulator() {
  const [selectedFinish, setSelectedFinish] = useState<WallFinish>(WALL_FINISHES[0]);
  const [kelvin, setKelvin] = useState<number>(3200); // 2200K to 4500K
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [xRayMode, setXRayMode] = useState<boolean>(false);
  const [explodedView, setExplodedView] = useState<boolean>(false);
  const [macroZoom, setMacroZoom] = useState<boolean>(false);
  const [dossierOpen, setDossierOpen] = useState<boolean>(false);

  // Compute lighting tone based on Kelvin (2200K = warm candle/amber, 4500K = cool white)
  const getLightingStyle = () => {
    // normalized 0 (2200K) to 1 (4500K)
    const norm = (kelvin - 2200) / (4500 - 2200);
    // Warm: rgba(255, 140, 40, 0.45), Cool: rgba(200, 225, 255, 0.25)
    const r = Math.round(255 - norm * 55);
    const g = Math.round(145 + norm * 80);
    const b = Math.round(50 + norm * 205);
    const opacity = 0.25 + (1 - norm) * 0.15;

    return {
      background: `linear-gradient(135deg, rgba(${r}, ${g}, ${b}, ${opacity}) 0%, transparent 65%, rgba(0,0,0,0.55) 100%)`,
      filter: `brightness(${0.9 + norm * 0.2}) contrast(${1.1 - norm * 0.1})`,
    };
  };

  const handleFinishChange = (finish: WallFinish) => {
    tactileAudio.playThud(120, 0.05);
    setSelectedFinish(finish);
    setActiveHotspot(null);
  };

  const handleKelvinSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setKelvin(val);
    if (Math.abs(val % 200) < 50) {
      tactileAudio.playClick(2200, 0.01);
    }
  };

  const toggleXRay = () => {
    tactileAudio.playMechanicalSnap();
    setXRayMode(!xRayMode);
    if (explodedView) setExplodedView(false);
  };

  const toggleExploded = () => {
    tactileAudio.playMechanicalSnap();
    setExplodedView(!explodedView);
    if (xRayMode) setXRayMode(false);
  };

  const toggleMacro = () => {
    tactileAudio.playClick(1600);
    setMacroZoom(!macroZoom);
  };

  return (
    <section
      id="materialoteca"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#0d0d0e] border-b border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 border-b border-white/[0.08] pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
              <span className="w-2 h-2 bg-[#9d7e53]" />
              <span>Módulo 01 / Simulador Espacial & Materialidad</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              Muro Interactivo & Ficha de Mano de Obra
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#e8e4dc]/70 font-sans leading-relaxed">
            Experimenta el comportamiento táctil de la pared bajo distintas temperaturas lumínicas.
            Inspecciona las capas estructurales ocultas (X-Ray) y consulta el rendimiento de
            instalación de nuestras cuadrillas.
          </p>
        </div>

        {/* Finish Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {WALL_FINISHES.map((finish) => {
            const isSelected = selectedFinish.id === finish.id;
            return (
              <button
                key={finish.id}
                onClick={() => handleFinishChange(finish)}
                data-cursor="SELECCIONAR"
                className={`relative p-4 text-left transition-all duration-300 border cursor-pointer ${
                  isSelected
                    ? "bg-[#18181b] border-[#c5a880] shadow-lg shadow-black/80"
                    : "bg-[#121214]/60 border-white/[0.06] hover:border-white/20 hover:bg-[#151518]"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-4 h-4 rounded-full border border-white/20"
                    style={{ backgroundColor: finish.colorTone }}
                  />
                  {isSelected && (
                    <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-wider flex items-center">
                      <Check className="w-3 h-3 mr-1" /> Activo
                    </span>
                  )}
                </div>
                <h4 className="font-editorial text-lg text-[#f4f3ef] font-medium leading-tight mb-1">
                  {finish.name}
                </h4>
                <p className="text-[11px] font-mono text-white/50 tracking-wider">
                  {finish.category}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Wall Visualizer Viewport */}
        <div className="relative w-full rounded-xs border border-white/10 bg-[#0a0a0b] overflow-hidden shadow-2xl">
          {/* Top Control Bar inside Simulator */}
          <div className="relative z-20 flex flex-wrap items-center justify-between px-4 py-3 bg-[#131315]/90 backdrop-blur-md border-b border-white/[0.08] text-[11px] font-mono tracking-wider gap-3">
            {/* Lighting Temperature Control Slider (2200K - 4500K) */}
            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <Sun className="w-4 h-4 text-[#ff9d42]" />
              <span className="text-white/70 whitespace-nowrap">TEMPERATURA LUMÍNICA:</span>
              <span className="text-[#c5a880] font-semibold whitespace-nowrap w-14">
                {kelvin} K
              </span>
              <input
                type="range"
                min={2200}
                max={4500}
                step={50}
                value={kelvin}
                onChange={handleKelvinSlider}
                className="temp-slider w-32 sm:w-44"
                title="Desliza para cambiar entre luz cálida (2200K vela) y luz fría (4500K natural)"
              />
              <span className="text-[10px] text-white/40 hidden md:inline">
                {kelvin < 2700 ? "Luz Vela Íntima" : kelvin < 3500 ? "Blanco Cálido" : "Luz Día Neutra"}
              </span>
            </div>

            {/* Visualizer Mode Toggles */}
            <div className="flex items-center space-x-2">
              {/* X-Ray Mode Toggle */}
              <button
                onClick={toggleXRay}
                className={`flex items-center space-x-1.5 px-3 py-1.5 border rounded-xs transition-colors cursor-pointer ${
                  xRayMode
                    ? "bg-[#38bdf8]/20 border-[#38bdf8] text-[#38bdf8]"
                    : "bg-white/[0.03] border-white/10 text-white/70 hover:text-white"
                }`}
              >
                <Scan className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase font-semibold">
                  {xRayMode ? "Rayos X (Activo)" : "Estructura MEP"}
                </span>
              </button>

              {/* Exploded View Toggle */}
              <button
                onClick={toggleExploded}
                className={`flex items-center space-x-1.5 px-3 py-1.5 border rounded-xs transition-colors cursor-pointer ${
                  explodedView
                    ? "bg-[#9d7e53]/30 border-[#c5a880] text-[#c5a880]"
                    : "bg-white/[0.03] border-white/10 text-white/70 hover:text-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase font-semibold">
                  {explodedView ? "Cerrar Capas" : "Vista Explotada"}
                </span>
              </button>

              {/* Macro Zoom Toggle */}
              <button
                onClick={toggleMacro}
                className={`flex items-center space-x-1.5 px-3 py-1.5 border rounded-xs transition-colors cursor-pointer ${
                  macroZoom
                    ? "bg-[#9d7e53]/30 border-[#c5a880] text-[#c5a880]"
                    : "bg-white/[0.03] border-white/10 text-white/70 hover:text-white"
                }`}
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase font-semibold">
                  {macroZoom ? "Vista General" : "Zoom 4K"}
                </span>
              </button>

              {/* Open Dossier */}
              <button
                onClick={() => {
                  tactileAudio.playMechanicalSnap();
                  setDossierOpen(true);
                }}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-semibold rounded-xs transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#0d0d0e]" />
                <span className="text-[10px] uppercase">Dossier PDF</span>
              </button>
            </div>
          </div>

          {/* Wall Canvas Display Area */}
          <div className="relative h-[480px] sm:h-[560px] w-full overflow-hidden select-none">
            {/* Standard Finish Mode */}
            {!xRayMode && !explodedView && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedFinish.id}-${macroZoom ? "macro" : "normal"}`}
                  initial={{ opacity: 0.3, filter: "blur(4px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={macroZoom ? selectedFinish.macroImage : selectedFinish.textureImage}
                    alt={selectedFinish.name}
                    fill
                    className={`object-cover object-center transition-transform duration-700 ${
                      macroZoom ? "scale-125" : "scale-100"
                    }`}
                  />

                  {/* Dynamic Volumetric Lighting Filter based on Kelvin */}
                  <div
                    className="absolute inset-0 pointer-events-none transition-all duration-300"
                    style={getLightingStyle()}
                  />

                  {/* Architectural Wall Shadow & Texture Depth Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

                  {/* Interactive Hotspots (Tag & Inspect) */}
                  {!macroZoom &&
                    selectedFinish.hotspots.map((hs) => (
                      <div
                        key={hs.id}
                        style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                        className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
                      >
                        <button
                          onClick={() => {
                            tactileAudio.playClick(1900);
                            setActiveHotspot(activeHotspot === hs.id ? null : hs.id);
                          }}
                          data-cursor="INSPECCIONAR"
                          className="group relative flex items-center justify-center cursor-pointer"
                          aria-label={`Inspeccionar ${hs.title}`}
                        >
                          {/* Animated radar rings */}
                          <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-[#c5a880] opacity-40"></span>
                          <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#0d0d0e]/90 border border-[#c5a880] text-[#c5a880] shadow-lg text-[10px] font-mono font-bold transition-transform group-hover:scale-125">
                            +
                          </span>
                        </button>

                        {/* Expandable Hotspot Card */}
                        <AnimatePresence>
                          {activeHotspot === hs.id && (
                            <motion.div
                              initial={{ opacity: 0, y: 10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 5, scale: 0.95 }}
                              className="absolute top-8 left-1/2 -translate-x-1/2 w-64 p-3.5 bg-[#131315]/98 border border-[#c5a880]/60 backdrop-blur-xl shadow-2xl z-40 rounded-xs"
                            >
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="text-[9px] font-mono uppercase tracking-widest text-[#c5a880]">
                                  Punto de Control 1:1
                                </span>
                                <button
                                  onClick={() => setActiveHotspot(null)}
                                  className="text-white/40 hover:text-white"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <h5 className="font-editorial text-sm font-medium text-[#f4f3ef] mb-1">
                                {hs.title}
                              </h5>
                              <p className="text-[11px] text-[#e8e4dc]/70 font-sans leading-relaxed mb-2">
                                {hs.detail}
                              </p>
                              <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] font-mono">
                                <span className="text-white/40">Especificación:</span>
                                <span className="text-[#c5a880] font-semibold">{hs.metric}</span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}

                  {/* Surface Macro Indicator badge */}
                  {macroZoom && (
                    <div className="absolute bottom-6 left-6 z-30 px-3 py-1.5 bg-[#0d0d0e]/90 border border-[#c5a880] text-[10px] font-mono text-[#c5a880] uppercase tracking-widest">
                      [MODO MACRO 4K: INSPECCIÓN DE POROSIDAD Y VETA A ESCALA REAL]
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}

            {/* X-Ray Structural MEP Mode */}
            {xRayMode && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative w-full h-full bg-[#08121f] blueprint-grid-pattern p-6 flex flex-col justify-between"
              >
                {/* Visual Representation of Studs, Rockwool, Copper, and Conduits */}
                <div className="absolute inset-0 opacity-80 pointer-events-none flex">
                  {/* Steel Studs repetition */}
                  <div className="w-full h-full flex justify-around">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-full bg-gradient-to-r from-[#1c385c] via-[#2f5a91] to-[#1c385c] border-x border-[#38bdf8]/40 relative"
                      >
                        <span className="absolute top-4 left-1 text-[8px] font-mono text-[#38bdf8]/60 -rotate-90">
                          PERFIL CAL. 20
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Copper Plumbing lines */}
                  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                    <line
                      x1="10%"
                      y1="60%"
                      x2="90%"
                      y2="60%"
                      stroke="#b87333"
                      strokeWidth="6"
                      strokeDasharray="4 2"
                    />
                    <line
                      x1="45%"
                      y1="10%"
                      x2="45%"
                      y2="90%"
                      stroke="#b87333"
                      strokeWidth="6"
                    />
                    {/* Electrical conduits in cyan */}
                    <line
                      x1="20%"
                      y1="25%"
                      x2="80%"
                      y2="25%"
                      stroke="#38bdf8"
                      strokeWidth="3"
                      strokeDasharray="6 3"
                    />
                    <line
                      x1="65%"
                      y1="25%"
                      x2="65%"
                      y2="85%"
                      stroke="#38bdf8"
                      strokeWidth="3"
                    />
                  </svg>
                </div>

                {/* X-Ray Callout Badges */}
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-3 bg-[#0a1526]/90 border border-[#38bdf8]/60 backdrop-blur-md">
                    <div className="text-[9px] font-mono text-[#38bdf8] uppercase tracking-wider mb-1">
                      Instalación Hidráulica
                    </div>
                    <div className="font-editorial text-base text-white font-medium">
                      Tubería Cobre Rígido Tipo L
                    </div>
                    <p className="text-[10px] text-white/70 font-mono mt-1">
                      Presión probada a 12 kg/cm² • Válvulas empotradas de latón DZR
                    </p>
                  </div>

                  <div className="p-3 bg-[#0a1526]/90 border border-[#38bdf8]/60 backdrop-blur-md">
                    <div className="text-[9px] font-mono text-[#38bdf8] uppercase tracking-wider mb-1">
                      Aislamiento Acústico
                    </div>
                    <div className="font-editorial text-base text-white font-medium">
                      Lana de Roca 50 mm (70 kg/m³)
                    </div>
                    <p className="text-[10px] text-white/70 font-mono mt-1">
                      Atenuación acústica Rw = 54 dB • Incombustible A1
                    </p>
                  </div>

                  <div className="p-3 bg-[#0a1526]/90 border border-[#38bdf8]/60 backdrop-blur-md">
                    <div className="text-[9px] font-mono text-[#38bdf8] uppercase tracking-wider mb-1">
                      Canalización Eléctrica
                    </div>
                    <div className="font-editorial text-base text-white font-medium">
                      Conduit Galvanizado PG
                    </div>
                    <p className="text-[10px] text-white/70 font-mono mt-1">
                      Cableado blindado libre de halógenos + bus domótico KNX
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#38bdf8]">
                  <span>[VISTA DE RAYOS X: INSTALACIONES OCULTAS ENTREPAÑO]</span>
                  <button
                    onClick={toggleXRay}
                    className="underline hover:text-white cursor-pointer"
                  >
                    Volver a acabado visible
                  </button>
                </div>
              </motion.div>
            )}

            {/* Exploded View 3D Layer Separation */}
            {explodedView && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative w-full h-full bg-[#121215] arch-grid-pattern p-6 flex flex-col justify-between overflow-y-auto"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-2">
                    Estratigrafía Isométrica / Despiece Constructivo
                  </div>
                  <h4 className="font-editorial text-xl sm:text-2xl text-[#f4f3ef] mb-6">
                    {selectedFinish.name} — Desglose de Capas
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {selectedFinish.explodedLayers.map((layer, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#18181c] border border-white/10 hover:border-[#c5a880] transition-colors relative"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="w-5 h-5 rounded-full bg-[#9d7e53]/20 text-[#c5a880] flex items-center justify-center font-mono text-[10px]">
                            0{idx + 1}
                          </span>
                          <span className="text-[10px] font-mono text-[#c5a880]">
                            {layer.depth}
                          </span>
                        </div>
                        <h5 className="font-editorial text-base text-[#f4f3ef] font-medium mb-1">
                          {layer.name}
                        </h5>
                        <p className="text-[10px] font-mono text-white/50 mb-2">
                          {layer.material}
                        </p>
                        <p className="text-xs text-[#e8e4dc]/70 font-sans leading-relaxed">
                          {layer.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={toggleExploded}
                    className="text-[11px] font-mono uppercase tracking-wider text-[#c5a880] hover:underline"
                  >
                    Cerrar Vista Explotada
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Bottom Technical Spec Sheet & Crew Yield Grid */}
          <div className="p-6 bg-[#131315] border-t border-white/[0.08]">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 pb-4 border-b border-white/[0.06]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                  Especificación de Mano de Obra & Ejecución
                </span>
                <h3 className="font-editorial text-2xl text-[#f4f3ef] font-medium">
                  {selectedFinish.name}
                </h3>
                <p className="text-xs text-[#e8e4dc]/70 font-sans mt-0.5">
                  {selectedFinish.description}
                </p>
              </div>

              <div className="flex items-center space-x-3 text-[11px] font-mono">
                <div className="flex items-center space-x-1.5 px-3 py-1 bg-white/[0.04] border border-white/10">
                  <Clock className="w-3.5 h-3.5 text-[#9d7e53]" />
                  <span>Curado: {selectedFinish.specs.curingTime.split("+")[0]}</span>
                </div>
                <div className="flex items-center space-x-1.5 px-3 py-1 bg-white/[0.04] border border-white/10">
                  <Hammer className="w-3.5 h-3.5 text-[#9d7e53]" />
                  <span>Rendimiento: {selectedFinish.specs.crewYield.split("(")[0]}</span>
                </div>
              </div>
            </div>

            {/* Detailed Spec Sheet Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-left font-mono text-[11px]">
              <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">
                  Espesor / Masa
                </div>
                <div className="text-[#f4f3ef] font-medium">{selectedFinish.specs.thickness}</div>
                <div className="text-white/40 text-[10px]">{selectedFinish.specs.density}</div>
              </div>

              <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">
                  Tolerancia
                </div>
                <div className="text-[#c5a880] font-medium">{selectedFinish.specs.tolerance}</div>
                <div className="text-white/40 text-[10px]">Estándar DIN 18202</div>
              </div>

              <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">
                  Cuadrilla de Obra
                </div>
                <div className="text-[#f4f3ef] font-medium">
                  {selectedFinish.specs.crewComposition}
                </div>
              </div>

              <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">
                  Fuego / Reacción
                </div>
                <div className="text-[#f4f3ef] font-medium">{selectedFinish.specs.fireRating}</div>
                <div className="text-white/40 text-[10px]">Certificación Oficial</div>
              </div>

              <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">
                  Código de Color
                </div>
                <div className="text-[#c5a880] font-medium">{selectedFinish.specs.colorCode}</div>
                <div className="text-white/40 text-[10px]">{selectedFinish.specs.finishType}</div>
              </div>

              <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                <div className="text-white/40 text-[9px] uppercase tracking-wider mb-1">
                  Origen & Proveedor
                </div>
                <div className="text-[#f4f3ef] font-medium">{selectedFinish.specs.origin}</div>
                <div className="text-white/40 text-[10px]">{selectedFinish.specs.supplier}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dossier Modal */}
      {dossierOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl bg-[#131316] border border-[#c5a880]/60 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setDossierOpen(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Dossier Header */}
            <div className="border-b border-white/10 pb-4 mb-6 flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#c5a880] uppercase">
                  Atelier Vanden • Dossier Técnico de Materialidad
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-white font-medium mt-1">
                  Hoja de Especificación Constructiva 1:1
                </h3>
                <p className="text-xs font-mono text-white/50 mt-0.5">
                  Ref: DOS-MAT-{selectedFinish.id.toUpperCase()}-2026
                </p>
              </div>
              <div className="text-right hidden sm:block font-mono text-[10px] text-white/40">
                FECHA: SEPTIEMBRE 2026
                <br />
                APROBACIÓN: DRO VANDEN
              </div>
            </div>

            {/* Selected Material Details */}
            <div className="space-y-6 text-left">
              <div>
                <h4 className="font-editorial text-xl text-[#c5a880] mb-1">
                  {selectedFinish.name}
                </h4>
                <p className="text-xs text-white/70 font-sans leading-relaxed">
                  {selectedFinish.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 bg-white/[0.03] border border-white/10 space-y-1.5">
                  <div className="text-[#c5a880] uppercase tracking-wider text-[10px]">
                    Propiedades Físicas
                  </div>
                  <div>• Espesor: {selectedFinish.specs.thickness}</div>
                  <div>• Densidad: {selectedFinish.specs.density}</div>
                  <div>• Acabado: {selectedFinish.specs.finishType}</div>
                  <div>• Color: {selectedFinish.specs.colorCode}</div>
                </div>

                <div className="p-3 bg-white/[0.03] border border-white/10 space-y-1.5">
                  <div className="text-[#c5a880] uppercase tracking-wider text-[10px]">
                    Protocolo de Cuadrilla
                  </div>
                  <div>• Cuadrilla: {selectedFinish.specs.crewComposition}</div>
                  <div>• Rendimiento: {selectedFinish.specs.crewYield}</div>
                  <div>• Curado: {selectedFinish.specs.curingTime}</div>
                  <div>• Tolerancia: {selectedFinish.specs.tolerance}</div>
                </div>
              </div>

              {/* Exploded Layers Summary */}
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-white/60 mb-2">
                  Estratigrafía y Capas de Fijación
                </div>
                <div className="space-y-2 font-mono text-xs">
                  {selectedFinish.explodedLayers.map((layer, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2 bg-white/[0.02] border border-white/[0.04]"
                    >
                      <span className="text-white/80">
                        {idx + 1}. {layer.name} ({layer.depth})
                      </span>
                      <span className="text-[10px] text-white/40">{layer.material}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legal & Guarantee Note */}
              <div className="p-3 bg-[#9d7e53]/10 border border-[#9d7e53]/30 text-[11px] font-sans text-[#e8e4dc]/80">
                <strong>Garantía Integral Vanden:</strong> Todo material instalado por nuestra
                cuadrilla cuenta con 10 años de garantía contra desprendimiento, agrietamiento y
                decoloración bajo condiciones de mantenimiento del manual entregado en el cierre de obra.
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => setDossierOpen(false)}
                  className="px-4 py-2 text-xs font-mono text-white/70 hover:text-white"
                >
                  Cerrar
                </button>
                <button
                  onClick={() => {
                    tactileAudio.playMechanicalSnap();
                    window.print();
                  }}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-mono text-xs font-semibold uppercase tracking-wider"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Imprimir / Descargar Dossier</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
