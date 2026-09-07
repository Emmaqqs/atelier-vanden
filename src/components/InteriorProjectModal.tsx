"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Download, Palette, Sofa, Sparkles, Layers, Check, Camera, ChevronLeft, ChevronRight } from "lucide-react";
import { InteriorProject } from "@/data/studioData";
import { tactileAudio } from "@/utils/audio";
import { useViewMode } from "@/context/ViewModeContext";

interface InteriorProjectModalProps {
  project: InteriorProject | null;
  onClose: () => void;
}

export function InteriorProjectModal({ project, onClose }: InteriorProjectModalProps) {
  const { mode } = useViewMode();
  const [activeTab, setActiveTab] = useState<"moodboard" | "galeria" | "muebles">("moodboard");
  const [activeGalleryPhotoIdx, setActiveGalleryPhotoIdx] = useState<number>(0);

  if (!project) return null;

  const currentPhoto = project.images[activeGalleryPhotoIdx] || project.images[0];
  const allPhotos = project.images;

  const handleNextPhoto = () => {
    tactileAudio.playClick(1700);
    setActiveGalleryPhotoIdx((prev) => (prev + 1) % allPhotos.length);
  };

  const handlePrevPhoto = () => {
    tactileAudio.playClick(1700);
    setActiveGalleryPhotoIdx((prev) => (prev - 1 + allPhotos.length) % allPhotos.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 select-none animate-fadeIn">
      <div className="relative w-full max-w-5xl h-[92vh] bg-[#121215] border border-[#c5a880]/50 shadow-2xl flex flex-col overflow-hidden text-left">
        {/* Top Header Bar */}
        <div className="px-6 py-4 bg-[#161619] border-b border-white/10 flex items-center justify-between z-20">
          <div className="flex items-center space-x-4">
            <div className="w-9 h-9 border border-[#c5a880] flex items-center justify-center text-[#c5a880] font-editorial text-sm font-semibold">
              AV
            </div>
            <div>
              <div className="flex items-center space-x-2 text-[10px] font-mono text-[#c5a880] uppercase tracking-widest">
                <span>FICHA EDITORIAL DE INTERIORISMO</span>
                <span>•</span>
                <span>{project.typology}</span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl text-white font-normal">
                {project.title} — {project.location}
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* View Tab Selector */}
            <div className="hidden sm:flex items-center bg-[#0d0d0e] border border-white/10 p-1 text-[11px] font-mono">
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setActiveTab("moodboard");
                }}
                className={`px-3 py-1 transition-colors cursor-pointer ${
                  activeTab === "moodboard"
                    ? "bg-[#c5a880] text-[#0d0d0e] font-bold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Moodboard & Paleta
              </button>
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setActiveTab("muebles");
                }}
                className={`px-3 py-1 transition-colors cursor-pointer ${
                  activeTab === "muebles"
                    ? "bg-[#c5a880] text-[#0d0d0e] font-bold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Mobiliario de Autor
              </button>
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setActiveTab("galeria");
                }}
                className={`px-3 py-1 transition-colors cursor-pointer ${
                  activeTab === "galeria"
                    ? "bg-[#c5a880] text-[#0d0d0e] font-bold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Fotografía ({allPhotos.length})
              </button>
            </div>

            {/* Print / Download Button */}
            <button
              onClick={() => {
                tactileAudio.playMechanicalSnap();
                window.print();
              }}
              className="p-2 border border-[#c5a880]/40 hover:bg-[#c5a880]/20 text-[#c5a880] transition-colors cursor-pointer"
              title="Descargar / Imprimir Dossier"
            >
              <Download className="w-4 h-4" />
            </button>

            {/* Close */}
            <button
              onClick={() => {
                tactileAudio.playClick();
                onClose();
              }}
              className="p-2 border border-white/20 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
              title="Cerrar Ficha"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Tab bar */}
        <div className="flex sm:hidden border-b border-white/10 bg-[#0d0d0e] text-xs font-mono">
          <button
            onClick={() => setActiveTab("moodboard")}
            className={`flex-1 py-2 text-center ${
              activeTab === "moodboard" ? "text-[#c5a880] border-b-2 border-[#c5a880]" : "text-white/60"
            }`}
          >
            Moodboard
          </button>
          <button
            onClick={() => setActiveTab("muebles")}
            className={`flex-1 py-2 text-center ${
              activeTab === "muebles" ? "text-[#c5a880] border-b-2 border-[#c5a880]" : "text-white/60"
            }`}
          >
            Mobiliario
          </button>
          <button
            onClick={() => setActiveTab("galeria")}
            className={`flex-1 py-2 text-center ${
              activeTab === "galeria" ? "text-[#c5a880] border-b-2 border-[#c5a880]" : "text-white/60"
            }`}
          >
            Galería
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* TAB 1: MOODBOARD & SENSORY PALETTE */}
          {activeTab === "moodboard" && (
            <div className="space-y-8">
              {/* Concept Story Callout */}
              <div className="p-6 bg-[#161619] border-l-4 border-[#c5a880] space-y-2">
                <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-widest">
                  {mode === "habitable" ? "Concepto de Confort & Vida Diaria" : "Memoria Descriptiva del Proyecto"}
                </span>
                <p className="font-editorial text-lg sm:text-xl text-white font-light leading-relaxed">
                  {mode === "habitable" ? project.buyerStory : project.techOverview}
                </p>
              </div>

              {/* Color Swatches Grid */}
              <div>
                <div className="flex items-center space-x-2 text-xs font-mono text-[#c5a880] uppercase tracking-widest mb-3">
                  <Palette className="w-4 h-4" />
                  <span>Paleta Cromática & Materiales Base:</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.colorPalette.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#18181c] border border-white/10 flex items-center space-x-3"
                    >
                      <div
                        className="w-8 h-8 rounded-full border border-white/20 shrink-0 shadow-md"
                        style={{ backgroundColor: item.hex }}
                      />
                      <div className="truncate">
                        <span className="font-editorial text-sm text-white block truncate font-medium">
                          {item.name}
                        </span>
                        <span className="text-[10px] font-mono text-white/50">{item.hex}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Materials Used List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                <div>
                  <span className="text-xs font-mono text-[#c5a880] uppercase tracking-widest block mb-3">
                    Materiales Nobles Seleccionados:
                  </span>
                  <ul className="space-y-2">
                    {project.materialsUsed.map((mat, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-white/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] mt-1.5 shrink-0" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hero Photo Preview in Moodboard */}
                <div className="relative h-60 w-full border border-white/10 overflow-hidden shadow-lg">
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white/80">
                    Estancia Principal • {project.title}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BESPOKE FURNITURE PIECES */}
          {activeTab === "muebles" && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-widest block mb-1">
                  Ebanistería y Piezas Especiales de Taller
                </span>
                <h4 className="font-editorial text-2xl text-white font-normal">
                  Mobiliario a Medida Fabricado para {project.title}
                </h4>
                <p className="text-xs text-white/60 font-sans mt-1">
                  Cada pieza fue fabricada en nuestro taller propio con maderas nobles seleccionadas y herrajes invisibles.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.keyFurniturePieces.map((piece, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-[#161619] border border-white/10 hover:border-[#c5a880]/50 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-6 h-6 rounded-full bg-[#c5a880]/10 border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880] text-xs font-mono mb-3">
                        0{idx + 1}
                      </div>
                      <h5 className="font-editorial text-lg text-white font-medium mb-1">
                        {piece.piece}
                      </h5>
                      <p className="text-xs text-[#c5a880] font-mono mb-2">
                        {piece.material}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/[0.08] text-[10px] font-mono text-white/50 flex justify-between">
                      <span>DIMENSIÓN:</span>
                      <span className="text-white font-semibold">{piece.dimension}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: HIGH-RES PHOTO GALLERY */}
          {activeTab === "galeria" && (
            <div className="space-y-6">
              {/* Main Photo Display with Chevron Controls */}
              <div className="relative h-[380px] sm:h-[480px] w-full border border-white/10 overflow-hidden shadow-2xl bg-black">
                <Image
                  src={currentPhoto}
                  alt={project.title}
                  fill
                  className="object-cover object-center"
                />

                {/* Left/Right Navigation on Modal Viewport */}
                <div className="absolute inset-y-0 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <button
                    onClick={handlePrevPhoto}
                    className="pointer-events-auto p-2.5 rounded-full bg-black/70 hover:bg-[#c5a880] text-white hover:text-[#0d0d0e] border border-white/20 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    onClick={handleNextPhoto}
                    className="pointer-events-auto p-2.5 rounded-full bg-black/70 hover:bg-[#c5a880] text-white hover:text-[#0d0d0e] border border-white/20 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/80 border border-white/20 text-xs font-mono text-[#c5a880]">
                  Imagen 0{activeGalleryPhotoIdx + 1} de 0{allPhotos.length}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {allPhotos.map((photo, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      tactileAudio.playClick();
                      setActiveGalleryPhotoIdx(i);
                    }}
                    className={`relative w-28 h-20 shrink-0 border transition-all cursor-pointer ${
                      activeGalleryPhotoIdx === i
                        ? "border-[#c5a880] scale-105 shadow-md"
                        : "border-white/20 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={photo} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Title Box */}
        <div className="px-6 py-4 bg-[#0d0d0e] border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-[11px] text-white/70">
          <div className="border-r border-white/10 pr-4">
            <span className="text-white/40 block text-[9px]">DIRECTOR DE PROYECTO:</span>
            <span className="text-white font-medium">{project.leadDesigner}</span>
          </div>

          <div className="border-r border-white/10 pr-4">
            <span className="text-white/40 block text-[9px]">SUPERFICIE:</span>
            <span className="text-white font-medium">{project.area}</span>
          </div>

          <div className="border-r border-white/10 pr-4">
            <span className="text-white/40 block text-[9px]">PLAZO DE ENTREGA:</span>
            <span className="text-white font-medium">{project.duration}</span>
          </div>

          <div>
            <span className="text-white/40 block text-[9px]">GARANTÍA TOTAL:</span>
            <span className="text-[#c5a880] font-bold">5 AÑOS EN EBANISTERÍA</span>
          </div>
        </div>
      </div>
    </div>
  );
}
