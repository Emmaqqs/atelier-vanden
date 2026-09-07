"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { tactileAudio } from "@/utils/audio";
import {
  Sun,
  Layers,
  ZoomIn,
  FileText,
  Clock,
  ShieldCheck,
  Check,
  Download,
  X,
  Upload,
  Sparkles,
  Move,
  Plus,
  Minus,
  Trash2,
  HeartHandshake,
  Edit3,
  Sofa,
  Eye,
  Camera,
  MessageSquare,
  Send,
  Briefcase,
  Share2,
  CalendarCheck,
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
  title: string;
  text: string;
  category: string;
}

interface PlacedDecor {
  instanceId: string;
  decor: DecorObject;
  x: number;
  y: number;
  scale: number; // 0.5 to 2.0
}

interface WallSimulatorProps {
  onOpenSchedulerWithDesign?: (summary: {
    roomType: string;
    finishName?: string;
    notesCount: number;
    furnitureCount: number;
  }) => void;
}

export function WallSimulator({ onOpenSchedulerWithDesign }: WallSimulatorProps) {
  const { mode } = useViewMode();
  const [activeTab, setActiveTab] = useState<"catalogo" | "mi_espacio">("catalogo");

  // Tab 1: Catalog states
  const [selectedFinish, setSelectedFinish] = useState<WallFinish>(WALL_FINISHES[0]);
  const [kelvin, setKelvin] = useState<number>(3000); // 2200K to 4500K
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [macroZoom, setMacroZoom] = useState<boolean>(false);
  const [dossierOpen, setDossierOpen] = useState<boolean>(false);

  // Tab 2: "Diseña tu Espacio" Custom Room Simulator states
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedPresetRoom, setSelectedPresetRoom] = useState<string>(PRESET_ROOMS[0].image);
  const [customFinishOverlay, setCustomFinishOverlay] = useState<WallFinish | null>(null);
  const [overlayOpacity, setOverlayOpacity] = useState<number>(35);
  const [selectedDecorCategory, setSelectedDecorCategory] = useState<string>("Todos");
  const [exportModalOpen, setExportModalOpen] = useState<boolean>(false);

  // Custom User Pins
  const [userPins, setUserPins] = useState<UserPin[]>([
    {
      id: "pin-initial-1",
      x: 38,
      y: 45,
      title: "Lambrín Acústico de Nogal",
      text: "Revestir esta pared con madera de nogal continuo ranurado para eliminar el eco en videoconferencias y ocultar cables.",
      category: "Ebanistería & Lambrín",
    },
    {
      id: "pin-initial-2",
      x: 75,
      y: 52,
      title: "Iluminación Rasante 2700K",
      text: "Instalar cajillo perimetral con luz indirecta cálida antideslumbrante para largas jornadas de trabajo o reuniones de socios.",
      category: "Iluminación Indirecta",
    },
  ]);
  const [isPinModeActive, setIsPinModeActive] = useState<boolean>(false);
  const [pendingPinCoords, setPendingPinCoords] = useState<{ x: number; y: number } | null>(null);
  const [pinDialogTitle, setPinDialogTitle] = useState<string>("");
  const [pinDialogText, setPinDialogText] = useState<string>("");
  const [pinDialogCategory, setPinDialogCategory] = useState<string>("Ebanistería & Lambrín");
  const [activePinId, setActivePinId] = useState<string | null>(null);

  // Placed Drag-and-Drop Decor Items with individual Scale
  const [placedDecors, setPlacedDecors] = useState<PlacedDecor[]>([
    {
      instanceId: "decor-default-1",
      decor: DECOR_OBJECTS[0], // Escritorio Ejecutivo en Nogal
      x: 70,
      y: 190,
      scale: 1.0,
    },
    {
      instanceId: "decor-default-2",
      decor: DECOR_OBJECTS[1], // Silla de Dirección en Piel
      x: 320,
      y: 210,
      scale: 1.0,
    },
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const customCanvasRef = useRef<HTMLDivElement>(null);

  // Categories for Decor Pieces Shelf
  const decorCategories = ["Todos", "Oficinas", "Mobiliario", "Iluminación", "Acústica", "Vegetación"];

  const filteredDecors =
    selectedDecorCategory === "Todos"
      ? DECOR_OBJECTS
      : DECOR_OBJECTS.filter((d) => d.category === selectedDecorCategory);

  // Lighting computation for standard catalog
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

  // Upload own photo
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

  // Click on Canvas to trigger Pin Creation Modal
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPinModeActive || !customCanvasRef.current) return;
    const rect = customCanvasRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);

    setPendingPinCoords({ x, y });
    setPinDialogTitle("");
    setPinDialogText("");
    tactileAudio.playClick(1700);
  };

  // Save new user pin
  const handleSavePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingPinCoords) return;

    const newPin: UserPin = {
      id: `pin-${Date.now()}`,
      x: pendingPinCoords.x,
      y: pendingPinCoords.y,
      title: pinDialogTitle.trim() || "Nueva Anotación",
      text: pinDialogText.trim() || "Detalle de transformación para esta zona.",
      category: pinDialogCategory,
    };

    setUserPins((prev) => [...prev, newPin]);
    tactileAudio.playMechanicalSnap();
    setPendingPinCoords(null);
    setIsPinModeActive(false);
  };

  // Add Decor piece to canvas
  const handleAddDecor = (decor: DecorObject) => {
    tactileAudio.playClick(1500);
    const newPlaced: PlacedDecor = {
      instanceId: `decor-${Date.now()}`,
      decor,
      x: 90 + (placedDecors.length % 3) * 60,
      y: 160 + (placedDecors.length % 2) * 40,
      scale: 1.0,
    };
    setPlacedDecors((prev) => [...prev, newPlaced]);
  };

  const handleScaleDecor = (instanceId: string, delta: number) => {
    tactileAudio.playClick(1600);
    setPlacedDecors((prev) =>
      prev.map((d) =>
        d.instanceId === instanceId
          ? { ...d, scale: Math.max(0.5, Math.min(2.0, d.scale + delta)) }
          : d
      )
    );
  };

  const handleRemoveDecor = (instanceId: string) => {
    tactileAudio.playClick();
    setPlacedDecors((prev) => prev.filter((d) => d.instanceId !== instanceId));
  };

  const handleRemovePin = (id: string) => {
    tactileAudio.playClick();
    setUserPins((prev) => prev.filter((p) => p.id !== id));
  };

  // Trigger celebration & open export modal
  const handleExportDesign = () => {
    tactileAudio.playMechanicalSnap();
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#c5a880", "#9d7e53", "#f4f3ef", "#3b281b"],
    });
    setExportModalOpen(true);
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
              <span>
                {mode === "habitable"
                  ? "Módulo 01 / Diseña y Experimenta con tu Espacio"
                  : "Módulo 01 / Materialoteca & Simulador de Acabados"}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              {mode === "habitable"
                ? "Diseña y Experimenta con tu Espacio"
                : "Laboratorio de Materialidad & Envolvente"}
            </h2>
            <p className="font-editorial italic text-base sm:text-xl text-[#c5a880] mt-2">
              {mode === "habitable"
                ? "“Sube una foto de tu oficina o departamento, prueba maderas nobles, coloca mobiliario y escribe tus ideas de diseño.”"
                : "“Simulación fotométrica, reflectancia de luz rasante y especificaciones de ebanistería corporativa.”"}
            </p>
          </div>

          {/* Primary View Switcher: Catálogo vs Mi Espacio */}
          <div className="flex items-center p-1 bg-[#161619] border border-white/10 text-xs font-mono shadow-md">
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
              Catálogo de Muros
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
              <span>Simulador en tu Espacio</span>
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
                    onClick={() => {
                      tactileAudio.playClick(1600);
                      setMacroZoom(!macroZoom);
                    }}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 border rounded-xs transition-colors cursor-pointer ${
                      macroZoom
                        ? "bg-[#9d7e53]/30 border-[#c5a880] text-[#c5a880]"
                        : "bg-white/[0.03] border-white/10 text-white/70 hover:text-white"
                    }`}
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span className="text-[10px] uppercase font-semibold">
                      {macroZoom ? "Vista General" : "Zoom Textura"}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      tactileAudio.playMechanicalSnap();
                      setDossierOpen(true);
                    }}
                    className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-semibold rounded-xs transition-colors cursor-pointer shadow-sm"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span className="text-[10px] uppercase">Ficha Técnica</span>
                  </button>
                </div>
              </div>

              {/* Viewport Canvas */}
              <div className="relative h-[480px] sm:h-[560px] w-full overflow-hidden">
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
                            data-cursor="VER"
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
                                    {mode === "habitable" ? "Beneficio para tu Espacio" : "Detalle Técnico"}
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
                                  {mode === "habitable" ? hs.buyerNote : hs.techNote}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Feature Box */}
              <div className="p-6 bg-[#131315] border-t border-white/[0.08] text-left">
                <div className="p-4 bg-[#18181c] border-l-4 border-[#c5a880] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-wider text-[#c5a880]">
                      <HeartHandshake className="w-4 h-4 text-[#c5a880]" />
                      <span>{mode === "habitable" ? "Cómo Transforma tu Día a Día:" : "Propiedad Principal:"}</span>
                    </div>
                    <div className="font-editorial text-xl text-white font-medium">
                      {mode === "habitable" ? selectedFinish.buyerTitle : selectedFinish.subtitle}
                    </div>
                    <p className="text-xs text-white/75 font-sans leading-relaxed max-w-2xl">
                      {mode === "habitable" ? selectedFinish.buyerDescription : selectedFinish.description}
                    </p>
                  </div>

                  <div className="space-y-1 text-xs font-mono text-white/70 shrink-0">
                    <div>
                      • Limpieza: <span className="text-[#c5a880]">{selectedFinish.cleaningEase}</span>
                    </div>
                    <div>
                      • Recomendado para: <span className="text-[#c5a880]">{selectedFinish.recommendedFor}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DISEÑA TU ESPACIO (CUSTOM PHOTO + CUSTOM PINS + SCALABLE SOLID DECOR + EXPORT) */}
        {activeTab === "mi_espacio" && (
          <div className="space-y-6 text-left">
            {/* Step-by-Step Guidance Ribbon */}
            <div className="p-4 bg-[#161619] border border-white/10 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="flex items-center space-x-2 text-white/80">
                <span className="w-5 h-5 rounded-full bg-[#c5a880] text-[#0d0d0e] font-bold flex items-center justify-center text-[10px] shrink-0">
                  1
                </span>
                <span>Sube tu foto o elige muestra</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <span className="w-5 h-5 rounded-full bg-[#c5a880] text-[#0d0d0e] font-bold flex items-center justify-center text-[10px] shrink-0">
                  2
                </span>
                <span>Aplica un tinte de muro</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <span className="w-5 h-5 rounded-full bg-[#c5a880] text-[#0d0d0e] font-bold flex items-center justify-center text-[10px] shrink-0">
                  3
                </span>
                <span>Arrastra y escala muebles (+ / -)</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <span className="w-5 h-5 rounded-full bg-[#c5a880] text-[#0d0d0e] font-bold flex items-center justify-center text-[10px] shrink-0">
                  4
                </span>
                <span>Haz clic en la pared para anotar</span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="p-6 bg-[#141417] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                  Simulador de Espacios Corporativos & Residenciales
                </span>
                <h3 className="font-editorial text-2xl text-white font-medium">
                  Experimenta sobre la Foto de tu Oficina o Departamento
                </h3>
                <p className="text-xs text-white/70 font-sans max-w-xl">
                  Prueba maderas nobles o microcemento, arrastra escritorios ejecutivos, mesas de consejo o sillones lounge ajustando su tamaño, y escribe tus ideas de diseño.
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
                  className="px-5 py-2.5 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-mono text-xs font-semibold uppercase flex items-center space-x-2 transition-colors cursor-pointer shadow-lg"
                >
                  <Camera className="w-4 h-4" />
                  <span>Subir Foto de mi Espacio</span>
                </button>

                {uploadedImage && (
                  <button
                    onClick={() => {
                      tactileAudio.playClick();
                      setUploadedImage(null);
                    }}
                    className="px-3.5 py-2 border border-white/20 text-xs font-mono text-white/70 hover:text-white cursor-pointer"
                  >
                    Usar Espacio Muestra
                  </button>
                )}
              </div>
            </div>

            {/* Presets selector if no custom photo uploaded */}
            {!uploadedImage && (
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="text-white/50 uppercase mr-2">Espacios muestra disponibles:</span>
                {PRESET_ROOMS.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => {
                      tactileAudio.playClick();
                      setSelectedPresetRoom(room.image);
                    }}
                    className={`px-3 py-1.5 border transition-colors cursor-pointer ${
                      selectedPresetRoom === room.image
                        ? "border-[#c5a880] text-[#c5a880] bg-[#c5a880]/10 font-semibold"
                        : "border-white/10 text-white/60 hover:text-white"
                    }`}
                  >
                    {room.name}
                  </button>
                ))}
              </div>
            )}

            {/* Custom Interactive Canvas Container */}
            <div className="relative border border-white/10 bg-[#070708] overflow-hidden shadow-2xl rounded-xs">
              {/* Canvas Toolbar */}
              <div className="p-3 bg-[#131315] border-b border-white/[0.08] flex flex-wrap items-center justify-between text-xs font-mono gap-4">
                {/* Finish Tint Selector & Opacity */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-white/50 text-[10px] uppercase">Tinte de Muro:</span>
                    <div className="flex space-x-1.5">
                      <button
                        onClick={() => setCustomFinishOverlay(null)}
                        className={`px-2.5 py-1 border text-[11px] cursor-pointer ${
                          customFinishOverlay === null
                            ? "border-[#c5a880] text-[#c5a880] bg-[#c5a880]/10 font-semibold"
                            : "border-white/10 text-white/60 hover:text-white"
                        }`}
                      >
                        Original
                      </button>
                      {WALL_FINISHES.map((f) => (
                        <button
                          key={f.id}
                          onClick={() => {
                            tactileAudio.playClick();
                            setCustomFinishOverlay(f);
                          }}
                          className={`px-2.5 py-1 border text-[11px] cursor-pointer ${
                            customFinishOverlay?.id === f.id
                              ? "border-[#c5a880] text-[#c5a880] bg-[#c5a880]/10 font-semibold"
                              : "border-white/10 text-white/60 hover:text-white"
                          }`}
                        >
                          {f.name.split(" ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {customFinishOverlay && (
                    <div className="flex items-center space-x-2 text-[10px] text-white/60">
                      <span>Intensidad:</span>
                      <input
                        type="range"
                        min={15}
                        max={65}
                        value={overlayOpacity}
                        onChange={(e) => setOverlayOpacity(Number(e.target.value))}
                        className="temp-slider w-20"
                      />
                      <span>{overlayOpacity}%</span>
                    </div>
                  )}
                </div>

                {/* Pin Action Button & Reset */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      tactileAudio.playClick(1600);
                      setIsPinModeActive(!isPinModeActive);
                    }}
                    className={`px-3 py-1.5 border flex items-center space-x-1.5 transition-colors cursor-pointer ${
                      isPinModeActive
                        ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold"
                        : "bg-white/[0.03] border-white/10 text-white/80 hover:text-white"
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isPinModeActive ? "Haz clic en el muro..." : "Escribir Nota en la Pared"}</span>
                  </button>

                  {(userPins.length > 0 || placedDecors.length > 0) && (
                    <button
                      onClick={() => {
                        tactileAudio.playClick();
                        setUserPins([]);
                        setPlacedDecors([]);
                      }}
                      className="p-1.5 border border-white/10 text-white/40 hover:text-red-400 cursor-pointer"
                      title="Limpiar todo"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Viewport Canvas */}
              <div
                ref={customCanvasRef}
                onClick={handleCanvasClick}
                className={`relative h-[520px] sm:h-[620px] w-full overflow-hidden ${
                  isPinModeActive ? "cursor-crosshair" : "cursor-default"
                }`}
              >
                {/* 1. Base Room Image */}
                <Image
                  src={uploadedImage || selectedPresetRoom}
                  alt="Espacio seleccionado"
                  fill
                  priority
                  className="object-cover object-center"
                />

                {/* 2. Optional Material Texture Blend Overlay */}
                {customFinishOverlay && (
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
                )}

                {/* Visual Banner when Pin Mode is active */}
                {isPinModeActive && (
                  <div className="absolute top-4 left-4 z-45 px-3.5 py-1.5 bg-[#c5a880] text-[#0d0d0e] text-xs font-mono font-bold shadow-xl rounded-xs">
                    HAZ CLIC EN CUALQUIER PUNTO DE LA PARED PARA ESCRIBIR UNA ANOTACIÓN
                  </div>
                )}

                {/* 3. User Written Custom Pins (Z-INDEX 40) */}
                {userPins.map((pin, idx) => (
                  <div
                    key={pin.id}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    className="absolute z-40 -translate-x-1/2 -translate-y-1/2"
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        tactileAudio.playClick(1800);
                        setActivePinId(activePinId === pin.id ? null : pin.id);
                      }}
                      className="w-8 h-8 rounded-full bg-[#c5a880] text-[#0d0d0e] border-2 border-white shadow-2xl flex items-center justify-center font-mono font-bold text-xs hover:scale-125 transition-transform cursor-pointer"
                      title="Ver anotación"
                    >
                      0{idx + 1}
                    </button>

                    {/* Popover showing User's ACTUAL WRITTEN TEXT */}
                    {activePinId === pin.id && (
                      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-68 sm:w-76 p-4 bg-[#121215] border border-[#c5a880] shadow-2xl z-50 rounded-xs text-left">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[9px] font-mono text-[#c5a880] uppercase tracking-wider">
                            {pin.category} • Nota 0{idx + 1}
                          </span>
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemovePin(pin.id);
                              }}
                              className="text-white/40 hover:text-red-400 p-0.5 cursor-pointer"
                              title="Eliminar pin"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActivePinId(null);
                              }}
                              className="text-white/40 hover:text-white p-0.5 cursor-pointer"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                        <h5 className="font-editorial text-base font-medium text-white mb-1">
                          {pin.title}
                        </h5>
                        <p className="text-xs text-[#e8e4dc]/85 font-sans leading-relaxed">
                          {pin.text}
                        </p>
                      </div>
                    )}
                  </div>
                ))}

                {/* 4. SOLID, CRISP DRAGGABLE DECOR OBJECTS WITH SCALE CONTROLS (Z-INDEX 50) */}
                {placedDecors.map((item) => {
                  const currentWidth = Math.round(item.decor.defaultWidth * item.scale);
                  return (
                    <motion.div
                      key={item.instanceId}
                      drag
                      dragConstraints={customCanvasRef}
                      dragMomentum={false}
                      dragElastic={0.02}
                      initial={{ x: item.x, y: item.y }}
                      className="absolute z-50 cursor-grab active:cursor-grabbing select-none"
                      style={{ width: currentWidth }}
                    >
                      {/* High-Contrast Card with 100% Solid Backdrop and Shadow */}
                      <div className="bg-[#18181c] border-2 border-[#c5a880] shadow-[0_15px_35px_rgba(0,0,0,0.9)] p-2 rounded-xs">
                        {/* Drag & Controls Bar */}
                        <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-white/10 text-[9px] font-mono text-white/80">
                          <span className="flex items-center space-x-1 text-[#c5a880] font-semibold truncate">
                            <Move className="w-3 h-3 mr-1 shrink-0" />
                            <span className="truncate">{item.decor.name}</span>
                          </span>

                          {/* Scale (+) (-) and Close */}
                          <div className="flex items-center space-x-1 shrink-0 ml-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleScaleDecor(item.instanceId, -0.15);
                              }}
                              className="p-1 hover:bg-white/10 text-white/70 hover:text-white rounded cursor-pointer"
                              title="Hacer más pequeño"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleScaleDecor(item.instanceId, 0.15);
                              }}
                              className="p-1 hover:bg-white/10 text-white/70 hover:text-white rounded cursor-pointer"
                              title="Hacer más grande"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveDecor(item.instanceId);
                              }}
                              className="p-1 hover:bg-red-500/20 text-white/50 hover:text-red-400 rounded cursor-pointer ml-1"
                              title="Quitar objeto"
                            >
                              ✕
                            </button>
                          </div>
                        </div>

                        {/* Solid Image */}
                        <div className="relative h-28 w-full overflow-hidden bg-black rounded-xs">
                          <Image
                            src={item.decor.imageUrl}
                            alt={item.decor.name}
                            fill
                            className="object-cover object-center"
                          />
                        </div>

                        <div className="text-[9px] font-mono text-white/60 mt-1 text-center truncate">
                          {item.decor.dimensions} • Arrastra
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Shelf of Available Furniture & Decor with Category Tabs */}
              <div className="p-4 bg-[#141417] border-t border-white/[0.08]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                  <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                    <Sofa className="w-3.5 h-3.5" />
                    <span>Mobiliario Ejecutivo & Piezas de Autor (Haz clic para colocar sobre la foto):</span>
                  </div>

                  {/* Filter tabs */}
                  <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                    {decorCategories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          tactileAudio.playClick();
                          setSelectedDecorCategory(cat);
                        }}
                        className={`px-2 py-0.5 border rounded-xs transition-colors cursor-pointer ${
                          selectedDecorCategory === cat
                            ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold"
                            : "border-white/10 text-white/60 hover:text-white"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {filteredDecors.map((obj) => (
                    <button
                      key={obj.id}
                      onClick={() => handleAddDecor(obj)}
                      className="p-2 bg-[#1a1a1e] hover:bg-[#222228] border border-white/10 hover:border-[#c5a880] transition-all text-left flex flex-col justify-between cursor-pointer group shadow-sm"
                    >
                      <div className="relative h-20 w-full overflow-hidden bg-black mb-2 rounded-xs border border-white/10">
                        <Image src={obj.imageUrl} alt={obj.name} fill className="object-cover" />
                      </div>
                      <div>
                        <span className="text-xs text-white font-medium block truncate group-hover:text-[#c5a880]">
                          {obj.name}
                        </span>
                        <span className="text-[10px] font-mono text-white/50 block">
                          {obj.dimensions}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Design Summary & Scheduling Bridge */}
            <div className="p-5 bg-[#141417] border border-[#c5a880]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-widest block">
                  Resumen de tu Diseño en el Espacio:
                </span>
                <p className="text-xs sm:text-sm text-white/90 font-sans">
                  Has colocado <strong>{placedDecors.length} piezas de mobiliario</strong> y{" "}
                  <strong>{userPins.length} anotaciones personalizadas</strong>
                  {customFinishOverlay ? ` con acabado de ${customFinishOverlay.name}` : ""}.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleExportDesign}
                  className="px-5 py-2.5 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-mono text-xs font-semibold uppercase flex items-center space-x-2 transition-colors cursor-pointer shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Guardar / Exportar Mi Diseño</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODAL DIALOG TO WRITE USER'S OWN PIN TEXT */}
      {pendingPinCoords && (
        <div className="fixed inset-0 z-60 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#161619] border border-[#c5a880] p-6 shadow-2xl text-left">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#c5a880]">
                Escribe tu Anotación de Diseño
              </span>
              <button
                onClick={() => setPendingPinCoords(null)}
                className="text-white/40 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePin} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-white/70 block mb-1">
                  Categoría de la intervención:
                </label>
                <select
                  value={pinDialogCategory}
                  onChange={(e) => setPinDialogCategory(e.target.value)}
                  className="w-full bg-[#1c1c22] border border-white/10 px-3 py-2 text-xs font-mono text-white outline-none focus:border-[#c5a880]"
                >
                  <option value="Ebanistería & Lambrín">Ebanistería & Lambrín de Madera</option>
                  <option value="Mesa de Consejo / Escritorio">Mesa de Consejo / Escritorio Ejecutivo</option>
                  <option value="Aislamiento & Acústica">Aislamiento & Acústica Fonoabsorbente</option>
                  <option value="Acabado de Muro">Acabado de Muro (Microcemento / Cal)</option>
                  <option value="Iluminación Indirecta">Iluminación Indirecta & Plafón</option>
                  <option value="Arte & Vegetación">Arte & Vegetación</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-mono text-white/70 block mb-1">
                  Título de tu idea:
                </label>
                <input
                  type="text"
                  required
                  placeholder="ej. Lambrín de nogal con repisas flotantes"
                  value={pinDialogTitle}
                  onChange={(e) => setPinDialogTitle(e.target.value)}
                  className="w-full bg-[#1c1c22] border border-white/10 px-3 py-2 text-xs font-mono text-white outline-none focus:border-[#c5a880]"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-white/70 block mb-1">
                  ¿Qué te gustaría transformar aquí?
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="ej. Revestir esta pared con madera noble y luz rasante para colocar la pantalla sin cables visibles."
                  value={pinDialogText}
                  onChange={(e) => setPinDialogText(e.target.value)}
                  className="w-full bg-[#1c1c22] border border-white/10 px-3 py-2 text-xs font-sans text-white outline-none focus:border-[#c5a880]"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPendingPinCoords(null)}
                  className="px-4 py-2 text-xs font-mono text-white/60 hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#c5a880] text-[#0d0d0e] font-mono text-xs font-semibold uppercase hover:bg-[#dfcaa8] transition-colors cursor-pointer"
                >
                  Guardar Anotación
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EXPORT SUMMARY MODAL (WOW FACTOR) */}
      {exportModalOpen && (
        <div className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl bg-[#141417] border border-[#c5a880] p-6 sm:p-8 shadow-2xl text-left max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setExportModalOpen(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-white/10 pb-4 mb-6">
              <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-widest block mb-1">
                Ficha de Diseño Personalizada • Atelier Vanden
              </span>
              <h3 className="font-editorial text-3xl text-white font-normal">
                Tu Propuesta de Espacio
              </h3>
              <p className="text-xs text-white/60 font-sans mt-1">
                Resumen de acabados, mobiliario a medida y notas registradas en el simulador.
              </p>
            </div>

            <div className="space-y-6 text-xs font-mono">
              {/* Finish block */}
              <div className="p-4 bg-[#18181c] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-white/40 block text-[9px] uppercase">Acabado de Muro Seleccionado:</span>
                  <span className="text-white font-medium text-sm">
                    {customFinishOverlay ? customFinishOverlay.name : "Muro base original"}
                  </span>
                </div>
                {customFinishOverlay && (
                  <span className="text-[#c5a880]">{overlayOpacity}% de intensidad</span>
                )}
              </div>

              {/* Placed Furniture List */}
              <div className="p-4 bg-[#18181c] border border-white/10 space-y-2">
                <span className="text-white/40 block text-[9px] uppercase mb-2">
                  Mobiliario Colocado ({placedDecors.length} piezas):
                </span>
                {placedDecors.length === 0 ? (
                  <span className="text-white/40">Sin piezas colocadas aún.</span>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {placedDecors.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-white/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                        <span className="truncate">{item.decor.name} ({Math.round(item.scale * 100)}% escala)</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Custom Pins List */}
              <div className="p-4 bg-[#18181c] border border-white/10 space-y-2">
                <span className="text-white/40 block text-[9px] uppercase mb-2">
                  Anotaciones en el Muro ({userPins.length} notas):
                </span>
                {userPins.map((pin, i) => (
                  <div key={i} className="p-2.5 bg-white/[0.02] border-l-2 border-[#c5a880] text-xs font-sans space-y-0.5">
                    <div className="text-[9px] font-mono text-[#c5a880] uppercase">{pin.category} • Nota 0{i + 1}</div>
                    <div className="font-semibold text-white">{pin.title}</div>
                    <div className="text-white/70 text-[11px]">{pin.text}</div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => {
                    tactileAudio.playMechanicalSnap();
                    window.print();
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 border border-white/20 hover:border-white text-white font-mono text-xs uppercase cursor-pointer"
                >
                  Imprimir Ficha
                </button>

                <button
                  onClick={() => {
                    tactileAudio.playMechanicalSnap();
                    setExportModalOpen(false);
                    if (onOpenSchedulerWithDesign) {
                      onOpenSchedulerWithDesign({
                        roomType: uploadedImage ? "Espacio Propio (Foto Subida)" : "Espacio Muestra Vanden",
                        finishName: customFinishOverlay?.name,
                        notesCount: userPins.length,
                        furnitureCount: placedDecors.length,
                      });
                    }
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-mono text-xs font-semibold uppercase flex items-center justify-center space-x-2 transition-colors cursor-pointer shadow-lg"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Agendar Asesoría con este Diseño</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
                  Atelier Vanden • Dossier de Acabado de Espacio
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-white font-medium mt-1">
                  Ficha Técnica & Mantenimiento
                </h3>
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
                    Composición y Espesor
                  </div>
                  <div>• Composición: {selectedFinish.technicalSpecs.composition}</div>
                  <div>• Espesor: {selectedFinish.technicalSpecs.thickness}</div>
                  <div>• Color: {selectedFinish.technicalSpecs.colorCode}</div>
                </div>

                <div className="p-3 bg-white/[0.03] border border-white/10 space-y-1.5">
                  <div className="text-[#c5a880] uppercase tracking-wider text-[10px]">
                    Propiedades y Laboratorio
                  </div>
                  <div>• Resistencia: {selectedFinish.technicalSpecs.fireRating}</div>
                  <div>• Acústica/Luz: {selectedFinish.technicalSpecs.acousticCoeff}</div>
                  <div>• Laboratorio: {selectedFinish.technicalSpecs.supplier}</div>
                </div>
              </div>

              <div className="p-4 bg-[#c5a880]/10 border-l-2 border-[#c5a880] text-xs font-sans text-white/90">
                <strong>Recomendación del Estudio:</strong> {selectedFinish.recommendedFor}. Limpieza: {selectedFinish.cleaningEase}.
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => setDossierOpen(false)}
                  className="px-4 py-2 text-xs font-mono text-white/70 hover:text-white cursor-pointer"
                >
                  Cerrar
                </button>
                <button
                  onClick={() => {
                    tactileAudio.playMechanicalSnap();
                    window.print();
                  }}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-mono text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Imprimir / Descargar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
