"use client";

import React, { useState, useRef } from "react";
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
  Scan,
  Upload,
  Sparkles,
  Move,
  Plus,
  Trash2,
  HeartHandshake,
  Image as ImageIcon,
} from "lucide-react";
import {
  WALL_FINISHES,
  WallFinish,
  DECOR_OBJECTS,
  DecorObject,
  PRESET_ROOMS,
} from "@/data/studioData";
import { useViewMode } from "@/context/ViewModeContext";

interface UserPin {
  id: string;
  x: number; // percentage
  y: number; // percentage
  text: string;
}

interface PlacedDecor {
  instanceId: string;
  decor: DecorObject;
  x: number;
  y: number;
}

export function WallSimulator() {
  const { mode } = useViewMode();
  const [activeTab, setActiveTab] = useState<"catalogo" | "mi_espacio">("catalogo");

  // Catalog tab states
  const [selectedFinish, setSelectedFinish] = useState<WallFinish>(WALL_FINISHES[0]);
  const [kelvin, setKelvin] = useState<number>(3200); // 2200K to 4500K
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [xRayMode, setXRayMode] = useState<boolean>(false);
  const [explodedView, setExplodedView] = useState<boolean>(false);
  const [macroZoom, setMacroZoom] = useState<boolean>(false);
  const [dossierOpen, setDossierOpen] = useState<boolean>(false);

  // "Mi Espacio" custom photo & drag and drop states
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedPresetRoom, setSelectedPresetRoom] = useState<string>(PRESET_ROOMS[0].image);
  const [customFinishOverlay, setCustomFinishOverlay] = useState<WallFinish>(WALL_FINISHES[0]);
  const [overlayOpacity, setOverlayOpacity] = useState<number>(45);
  const [userPins, setUserPins] = useState<UserPin[]>([]);
  const [isPinModeActive, setIsPinModeActive] = useState<boolean>(false);
  const [newPinText, setNewPinText] = useState<string>("");
  const [placedDecors, setPlacedDecors] = useState<PlacedDecor[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const customCanvasRef = useRef<HTMLDivElement>(null);

  // Compute lighting tone based on Kelvin (2200K = warm candle/amber, 4500K = cool white)
  const getLightingStyle = () => {
    const norm = (kelvin - 2200) / (4500 - 2200);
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

  // Custom Image Upload Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setUploadedImage(result);
      tactileAudio.playMechanicalSnap();
    };
    reader.readAsDataURL(file);
  };

  // Click on Canvas to Add Pin
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPinModeActive || !customCanvasRef.current) return;
    const rect = customCanvasRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);

    const pinText = newPinText.trim() || `Intervención en ${customFinishOverlay.name.split(" ")[0]}`;
    const newPin: UserPin = {
      id: `pin-${Date.now()}`,
      x,
      y,
      text: pinText,
    };

    setUserPins((prev) => [...prev, newPin]);
    tactileAudio.playClick(1700);
    setNewPinText("");
    setIsPinModeActive(false);
  };

  // Add Decor Object onto the Canvas
  const handleAddDecor = (decor: DecorObject) => {
    tactileAudio.playClick(1500);
    const newPlaced: PlacedDecor = {
      instanceId: `decor-${Date.now()}`,
      decor,
      x: 100 + placedDecors.length * 30,
      y: 120 + placedDecors.length * 20,
    };
    setPlacedDecors((prev) => [...prev, newPlaced]);
  };

  const handleRemoveDecor = (instanceId: string) => {
    tactileAudio.playClick();
    setPlacedDecors((prev) => prev.filter((d) => d.instanceId !== instanceId));
  };

  const handleRemovePin = (id: string) => {
    tactileAudio.playClick();
    setUserPins((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <section
      id="materialoteca"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#0d0d0e] border-b border-white/[0.08] overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 border-b border-white/[0.08] pb-8 gap-6 text-left">
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
              <span className="w-2 h-2 bg-[#9d7e53]" />
              <span>Módulo 01 / Materialoteca & Simulador Espacial</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              Muro Interactivo & Ficha de Mano de Obra
            </h2>
          </div>

          {/* Primary View Switcher: Catálogo Vanden vs Pruébalo en tu Propio Espacio */}
          <div className="flex items-center p-1 bg-[#161619] border border-white/10 text-xs font-mono">
            <button
              onClick={() => {
                tactileAudio.playClick();
                setActiveTab("catalogo");
              }}
              className={`px-4 py-2 transition-all cursor-pointer ${
                activeTab === "catalogo"
                  ? "bg-[#c5a880] text-[#0d0d0e] font-semibold"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Catálogo Táctil
            </button>
            <button
              onClick={() => {
                tactileAudio.playMechanicalSnap();
                setActiveTab("mi_espacio");
              }}
              className={`px-4 py-2 transition-all cursor-pointer flex items-center space-x-1.5 ${
                activeTab === "mi_espacio"
                  ? "bg-[#c5a880] text-[#0d0d0e] font-semibold"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Pruébalo en tu Muro / Sube Foto</span>
            </button>
          </div>
        </div>

        {/* TAB 1: STANDARD CATALOGUE SIMULATION */}
        {activeTab === "catalogo" && (
          <div>
            {/* Finish Selector Cards */}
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
                        ? "bg-[#18181c] border-[#c5a880] shadow-lg shadow-black/80"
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

            {/* Viewport Card */}
            <div className="relative w-full rounded-xs border border-white/10 bg-[#0a0a0b] overflow-hidden shadow-2xl">
              {/* Internal Controls Bar */}
              <div className="relative z-20 flex flex-wrap items-center justify-between px-4 py-3 bg-[#131315]/90 backdrop-blur-md border-b border-white/[0.08] text-[11px] font-mono tracking-wider gap-3">
                {/* Kelvin Light Slider */}
                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <Sun className="w-4 h-4 text-[#ff9d42]" />
                  <span className="text-white/70 whitespace-nowrap">LUZ SOLAR:</span>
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
                    title="Desliza para ver la reacción del material a la luz cálida o fría"
                  />
                  <span className="text-[10px] text-white/40 hidden md:inline">
                    {kelvin < 2700 ? "Luz Vela Cálida" : kelvin < 3500 ? "Blanco Cálido" : "Luz Día Neutra"}
                  </span>
                </div>

                {/* Simulator Mode Toggles */}
                <div className="flex items-center space-x-2">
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
                      {xRayMode ? "Rayos X (Activo)" : "Estructura Oculta"}
                    </span>
                  </button>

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
                      {explodedView ? "Cerrar Capas" : "Capas 3D"}
                    </span>
                  </button>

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

                  <button
                    onClick={() => {
                      tactileAudio.playMechanicalSnap();
                      setDossierOpen(true);
                    }}
                    className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-semibold rounded-xs transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span className="text-[10px] uppercase">Dossier PDF</span>
                  </button>
                </div>
              </div>

              {/* Viewport Canvas */}
              <div className="relative h-[480px] sm:h-[560px] w-full overflow-hidden">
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

                      {/* Lighting Filter */}
                      <div
                        className="absolute inset-0 pointer-events-none transition-all duration-300"
                        style={getLightingStyle()}
                      />

                      {/* Vignette Shadow */}
                      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

                      {/* Hotspots */}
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
                              <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-[#c5a880] opacity-40"></span>
                              <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#0d0d0e]/90 border border-[#c5a880] text-[#c5a880] shadow-lg text-[10px] font-mono font-bold transition-transform group-hover:scale-125">
                                +
                              </span>
                            </button>

                            <AnimatePresence>
                              {activeHotspot === hs.id && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 5, scale: 0.95 }}
                                  className="absolute top-8 left-1/2 -translate-x-1/2 w-68 p-4 bg-[#131315]/98 border border-[#c5a880]/60 backdrop-blur-xl shadow-2xl z-40 rounded-xs text-left"
                                >
                                  <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#c5a880]">
                                      {mode === "habitable" ? "Beneficio para tu Hogar" : "Punto de Control Técnico"}
                                    </span>
                                    <button
                                      onClick={() => setActiveHotspot(null)}
                                      className="text-white/40 hover:text-white"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                  <h5 className="font-editorial text-base font-medium text-[#f4f3ef] mb-1">
                                    {hs.title}
                                  </h5>
                                  <p className="text-[11px] text-[#e8e4dc]/75 font-sans leading-relaxed mb-2">
                                    {mode === "habitable" ? hs.humanValue : hs.detail}
                                  </p>
                                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono">
                                    <span className="text-white/40">Especificación:</span>
                                    <span className="text-[#c5a880] font-semibold">{hs.metric}</span>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                    </motion.div>
                  </AnimatePresence>
                )}

                {/* X-Ray Mode */}
                {xRayMode && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative w-full h-full bg-[#08121f] blueprint-grid-pattern p-6 flex flex-col justify-between"
                  >
                    <div className="absolute inset-0 opacity-80 pointer-events-none flex">
                      <div className="w-full h-full flex justify-around">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                          <div
                            key={i}
                            className="w-8 h-full bg-gradient-to-r from-[#1c385c] via-[#2f5a91] to-[#1c385c] border-x border-[#38bdf8]/40"
                          />
                        ))}
                      </div>
                      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                        <line x1="10%" y1="60%" x2="90%" y2="60%" stroke="#b87333" strokeWidth="6" />
                        <line x1="45%" y1="10%" x2="45%" y2="90%" stroke="#b87333" strokeWidth="6" />
                        <line x1="20%" y1="25%" x2="80%" y2="25%" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 3" />
                      </svg>
                    </div>

                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                      <div className="p-3.5 bg-[#0a1526]/90 border border-[#38bdf8]/60 backdrop-blur-md">
                        <span className="text-[9px] font-mono text-[#38bdf8] uppercase">
                          Cero Fugas de Agua
                        </span>
                        <div className="font-editorial text-lg text-white font-medium mt-0.5">
                          Tubería de Cobre Rígido
                        </div>
                        <p className="text-[11px] text-white/70 font-sans mt-1">
                          Probada a 12 kg/cm². Te garantiza que jamás tendrás que romper un muro por goteras ocultas.
                        </p>
                      </div>

                      <div className="p-3.5 bg-[#0a1526]/90 border border-[#38bdf8]/60 backdrop-blur-md">
                        <span className="text-[9px] font-mono text-[#38bdf8] uppercase">
                          Aislamiento Acústico
                        </span>
                        <div className="font-editorial text-lg text-white font-medium mt-0.5">
                          Lana de Roca Mineral (50 mm)
                        </div>
                        <p className="text-[11px] text-white/70 font-sans mt-1">
                          Absorbe ruidos de habitaciones contiguas para que puedas dormir con total tranquilidad.
                        </p>
                      </div>

                      <div className="p-3.5 bg-[#0a1526]/90 border border-[#38bdf8]/60 backdrop-blur-md">
                        <span className="text-[9px] font-mono text-[#38bdf8] uppercase">
                          Seguridad Eléctrica
                        </span>
                        <div className="font-editorial text-lg text-white font-medium mt-0.5">
                          Conduit Galvanizado PG
                        </div>
                        <p className="text-[11px] text-white/70 font-sans mt-1">
                          Cables protegidos contra calentamiento o roedores. Compatible con domótica KNX.
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex justify-between items-center text-[11px] font-mono text-[#38bdf8]">
                      <span>[VISTA DE RAYOS X: LO QUE CONSTRUIMOS DETRÁS DEL MURO]</span>
                      <button onClick={toggleXRay} className="underline hover:text-white cursor-pointer">
                        Volver al acabado visible
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Exploded Layers Mode */}
                {explodedView && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative w-full h-full bg-[#121215] arch-grid-pattern p-6 flex flex-col justify-between overflow-y-auto text-left"
                  >
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                        Despiece por Capas
                      </span>
                      <h4 className="font-editorial text-2xl text-white mb-6">
                        {selectedFinish.name} — Capas de Fijación
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {selectedFinish.explodedLayers.map((layer, idx) => (
                          <div
                            key={idx}
                            className="p-4 bg-[#18181c] border border-white/10 relative"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="w-5 h-5 rounded-full bg-[#9d7e53]/20 text-[#c5a880] flex items-center justify-center font-mono text-[10px]">
                                0{idx + 1}
                              </span>
                              <span className="text-[10px] font-mono text-[#c5a880]">
                                {layer.depth}
                              </span>
                            </div>
                            <h5 className="font-editorial text-base text-white font-medium mb-1">
                              {layer.name}
                            </h5>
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
                        className="text-[11px] font-mono uppercase text-[#c5a880] hover:underline"
                      >
                        Cerrar Capas
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Bottom Spec Sheet / Human Benefit Banner */}
              <div className="p-6 bg-[#131315] border-t border-white/[0.08] text-left">
                {/* Human Benefit Highlight Box */}
                <div className="mb-6 p-4 bg-[#18181c] border-l-4 border-[#c5a880] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-wider text-[#c5a880]">
                      <HeartHandshake className="w-4 h-4 text-[#c5a880]" />
                      <span>Beneficio para tu Día a Día:</span>
                    </div>
                    <div className="font-editorial text-xl text-white font-medium">
                      {selectedFinish.humanBenefit.tagline}
                    </div>
                    <p className="text-xs text-white/75 font-sans leading-relaxed max-w-2xl">
                      {selectedFinish.humanBenefit.whyItMatters}
                    </p>
                  </div>

                  <div className="space-y-1 text-xs font-mono text-white/70 shrink-0">
                    <div>
                      • Mantenimiento: <span className="text-[#c5a880]">{selectedFinish.humanBenefit.maintenance}</span>
                    </div>
                    <div>
                      • Sensación térmica: <span className="text-[#c5a880]">{selectedFinish.humanBenefit.comfortScore}</span>
                    </div>
                  </div>
                </div>

                {/* Technical Specs Row */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono text-[11px]">
                  <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                    <div className="text-white/40 text-[9px] uppercase mb-0.5">Espesor</div>
                    <div className="text-white font-medium">{selectedFinish.specs.thickness}</div>
                  </div>
                  <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                    <div className="text-white/40 text-[9px] uppercase mb-0.5">Planimetría</div>
                    <div className="text-[#c5a880] font-medium">{selectedFinish.specs.tolerance}</div>
                  </div>
                  <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                    <div className="text-white/40 text-[9px] uppercase mb-0.5">Cuadrilla Oficial</div>
                    <div className="text-white font-medium">{selectedFinish.specs.crewComposition}</div>
                  </div>
                  <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                    <div className="text-white/40 text-[9px] uppercase mb-0.5">Fuego</div>
                    <div className="text-white font-medium">{selectedFinish.specs.fireRating}</div>
                  </div>
                  <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                    <div className="text-white/40 text-[9px] uppercase mb-0.5">Tonalidad</div>
                    <div className="text-[#c5a880] font-medium">{selectedFinish.specs.colorCode}</div>
                  </div>
                  <div className="p-2.5 bg-white/[0.02] border border-white/[0.04]">
                    <div className="text-white/40 text-[9px] uppercase mb-0.5">Proveedor</div>
                    <div className="text-white font-medium truncate">{selectedFinish.specs.supplier}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRUÉBALO EN TU MURO / SUBE TU FOTO (Interactive Custom Space Simulator) */}
        {activeTab === "mi_espacio" && (
          <div className="space-y-6 text-left">
            {/* Action Bar: Upload or Choose Presets */}
            <div className="p-4 sm:p-6 bg-[#141417] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                  Simulador Personalizado
                </span>
                <h3 className="font-editorial text-2xl text-white font-medium">
                  Prueba los Acabados Vanden en tu Propia Habitación
                </h3>
                <p className="text-xs text-white/60 font-sans">
                  Sube una foto de tu espacio actual o escoge una muestra; añade anotaciones y arrastra piezas decorativas para probar proporciones.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2.5 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-mono text-xs font-semibold uppercase flex items-center space-x-2 transition-colors cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Subir Foto de mi Espacio</span>
                </button>

                {uploadedImage && (
                  <button
                    onClick={() => {
                      tactileAudio.playClick();
                      setUploadedImage(null);
                    }}
                    className="px-3 py-2 border border-white/20 text-xs font-mono text-white/60 hover:text-white"
                  >
                    Usar Muestras
                  </button>
                )}
              </div>
            </div>

            {/* Presets row if no custom image */}
            {!uploadedImage && (
              <div className="flex items-center space-x-3 text-xs font-mono">
                <span className="text-white/40 uppercase">Espacios Muestra:</span>
                {PRESET_ROOMS.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => {
                      tactileAudio.playClick();
                      setSelectedPresetRoom(room.image);
                    }}
                    className={`px-3 py-1.5 border transition-colors cursor-pointer ${
                      selectedPresetRoom === room.image
                        ? "border-[#c5a880] text-[#c5a880] bg-[#c5a880]/10"
                        : "border-white/10 text-white/60 hover:text-white"
                    }`}
                  >
                    {room.name}
                  </button>
                ))}
              </div>
            )}

            {/* Main Interactive Canvas Area */}
            <div className="relative border border-white/10 bg-[#0a0a0b] overflow-hidden shadow-2xl rounded-xs">
              {/* Canvas Header Controls */}
              <div className="p-3 bg-[#131315] border-b border-white/[0.08] flex flex-wrap items-center justify-between text-xs font-mono gap-4">
                {/* Finish Overlay Selector */}
                <div className="flex items-center space-x-2">
                  <span className="text-white/50 text-[10px] uppercase">Aplicar Textura:</span>
                  <div className="flex space-x-1.5">
                    {WALL_FINISHES.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => {
                          tactileAudio.playClick();
                          setCustomFinishOverlay(f);
                        }}
                        className={`px-2.5 py-1 border text-[11px] transition-colors cursor-pointer ${
                          customFinishOverlay.id === f.id
                            ? "border-[#c5a880] text-[#c5a880] bg-[#c5a880]/10 font-medium"
                            : "border-white/10 text-white/60 hover:text-white"
                        }`}
                      >
                        {f.name.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Opacity Slider */}
                <div className="flex items-center space-x-2">
                  <span className="text-white/50 text-[10px] uppercase">Intensidad:</span>
                  <input
                    type="range"
                    min={10}
                    max={90}
                    value={overlayOpacity}
                    onChange={(e) => setOverlayOpacity(Number(e.target.value))}
                    className="temp-slider w-24"
                  />
                  <span className="text-white/70 w-8">{overlayOpacity}%</span>
                </div>

                {/* Add Custom Pin Mode Toggle */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      tactileAudio.playClick(1600);
                      setIsPinModeActive(!isPinModeActive);
                    }}
                    className={`px-3 py-1.5 border flex items-center space-x-1.5 transition-colors cursor-pointer ${
                      isPinModeActive
                        ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold"
                        : "bg-white/[0.03] border-white/10 text-white/70 hover:text-white"
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isPinModeActive ? "Haz clic sobre el muro..." : "Añadir Nota / Pin"}</span>
                  </button>

                  {(userPins.length > 0 || placedDecors.length > 0) && (
                    <button
                      onClick={() => {
                        tactileAudio.playClick();
                        setUserPins([]);
                        setPlacedDecors([]);
                      }}
                      className="p-1.5 text-white/40 hover:text-white"
                      title="Limpiar notas y objetos"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Viewport Canvas where user clicks to drop pins and drags decor */}
              <div
                ref={customCanvasRef}
                onClick={handleCanvasClick}
                className={`relative h-[480px] sm:h-[580px] w-full overflow-hidden ${
                  isPinModeActive ? "cursor-crosshair" : "cursor-default"
                }`}
              >
                {/* Base Background Image (Uploaded or Preset) */}
                <Image
                  src={uploadedImage || selectedPresetRoom}
                  alt="Habitación personalizada"
                  fill
                  className="object-cover object-center"
                />

                {/* Simulated Material Texture Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                  style={{
                    backgroundImage: `url(${customFinishOverlay.textureImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    mixBlendMode: "overlay",
                    opacity: overlayOpacity / 100,
                  }}
                />

                {/* Visual indicator when Pin mode is active */}
                {isPinModeActive && (
                  <div className="absolute top-4 left-4 z-30 px-3 py-1.5 bg-[#c5a880] text-[#0d0d0e] text-xs font-mono font-semibold shadow-lg">
                    HAZ CLIC EN CUALQUIER PUNTO DEL MURO PARA FIJAR UNA NOTA
                  </div>
                )}

                {/* User Created Custom Pins */}
                {userPins.map((pin) => (
                  <div
                    key={pin.id}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    className="absolute z-30 -translate-x-1/2 -translate-y-1/2 group"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#c5a880] text-[#0d0d0e] flex items-center justify-center font-bold text-xs shadow-xl cursor-pointer">
                      ★
                    </div>
                    {/* Pin Note Tooltip */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 p-2.5 bg-[#121214]/95 border border-[#c5a880] text-xs font-sans text-white shadow-2xl rounded-xs">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[9px] font-mono text-[#c5a880] uppercase">Nota Personal</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemovePin(pin.id);
                          }}
                          className="text-white/40 hover:text-white"
                        >
                          ✕
                        </button>
                      </div>
                      <p className="text-white/90">{pin.text}</p>
                    </div>
                  </div>
                ))}

                {/* Drag and Drop Decorative Objects */}
                {placedDecors.map((item) => (
                  <motion.div
                    key={item.instanceId}
                    drag
                    dragConstraints={customCanvasRef}
                    dragElastic={0.05}
                    dragMomentum={false}
                    initial={{ x: item.x, y: item.y }}
                    className="absolute z-35 group cursor-grab active:cursor-grabbing"
                    style={{ width: item.decor.defaultWidth }}
                  >
                    <div className="relative border border-white/20 group-hover:border-[#c5a880] bg-black/40 backdrop-blur-xs p-1 shadow-2xl transition-colors">
                      <div className="relative h-28 w-full overflow-hidden">
                        <Image
                          src={item.decor.imageUrl}
                          alt={item.decor.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[9px] font-mono text-white/70 mt-1 px-1">
                        <span className="truncate">{item.decor.name}</span>
                        <button
                          onClick={() => handleRemoveDecor(item.instanceId)}
                          className="text-white/40 hover:text-red-400 ml-1"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Shelf of Drag and Drop Decor Elements */}
              <div className="p-4 bg-[#141417] border-t border-white/[0.08]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                    <Move className="w-3.5 h-3.5" />
                    <span>Piezas Decorativas (Haz clic para colocar y arrastra sobre la pared):</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {DECOR_OBJECTS.map((obj) => (
                    <button
                      key={obj.id}
                      onClick={() => handleAddDecor(obj)}
                      className="flex items-center space-x-3 p-2 bg-[#1a1a1e] hover:bg-[#222228] border border-white/10 hover:border-[#c5a880] transition-colors text-left cursor-pointer"
                    >
                      <div className="relative w-12 h-12 shrink-0 overflow-hidden border border-white/10">
                        <Image src={obj.imageUrl} alt={obj.name} fill className="object-cover" />
                      </div>
                      <div className="flex flex-col truncate">
                        <span className="text-xs text-white font-medium truncate">{obj.name}</span>
                        <span className="text-[10px] font-mono text-white/50">{obj.dimensions}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Dossier Modal */}
      {dossierOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl bg-[#131316] border border-[#c5a880]/60 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto text-left">
            <button
              onClick={() => setDossierOpen(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-white/10 pb-4 mb-6 flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#c5a880] uppercase">
                  Atelier Vanden • Dossier Técnico de Materialidad
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-white font-medium mt-1">
                  Hoja de Especificación Constructiva 1:1
                </h3>
              </div>
              <div className="text-right hidden sm:block font-mono text-[10px] text-white/40">
                FECHA: SEPTIEMBRE 2026
                <br />
                APROBACIÓN: DRO VANDEN
              </div>
            </div>

            <div className="space-y-6">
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
                  <div>• Color: {selectedFinish.specs.colorCode}</div>
                </div>

                <div className="p-3 bg-white/[0.03] border border-white/10 space-y-1.5">
                  <div className="text-[#c5a880] uppercase tracking-wider text-[10px]">
                    Protocolo de Cuadrilla
                  </div>
                  <div>• Cuadrilla: {selectedFinish.specs.crewComposition}</div>
                  <div>• Curado: {selectedFinish.specs.curingTime}</div>
                  <div>• Tolerancia: {selectedFinish.specs.tolerance}</div>
                </div>
              </div>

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
