"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Download, Compass, Maximize2, Layers, Grid } from "lucide-react";
import { ProjectItem } from "@/data/studioData";
import { tactileAudio } from "@/utils/audio";

interface BlueprintModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function BlueprintModal({ project, onClose }: BlueprintModalProps) {
  const [viewMode, setViewMode] = useState<"cad" | "photo">("cad");

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-3 sm:p-6 select-none animate-fadeIn">
      <div className="relative w-full max-w-5xl h-[92vh] bg-[#08162b] border border-[#38bdf8]/50 shadow-2xl flex flex-col overflow-hidden blueprint-grid-pattern text-left">
        {/* Top Blueprint Title Block / Header */}
        <div className="px-6 py-4 bg-[#050e1c] border-b border-[#38bdf8]/30 flex items-center justify-between z-20">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 border border-[#38bdf8] flex items-center justify-center text-[#38bdf8] font-mono text-xs font-bold">
              CAD
            </div>
            <div>
              <div className="flex items-center space-x-2 text-[10px] font-mono text-[#38bdf8] uppercase tracking-widest">
                <span>PLANO TÉCNICO ARQUITECTÓNICO</span>
                <span>•</span>
                <span>{project.cadDetails.scale}</span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl text-white font-medium">
                {project.title} — {project.subtitle}
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* View Mode Toggle: CAD Blueprint vs Real Photography */}
            <div className="flex items-center bg-[#08162b] border border-[#38bdf8]/40 p-1 text-[11px] font-mono">
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setViewMode("cad");
                }}
                className={`px-3 py-1 transition-colors ${
                  viewMode === "cad"
                    ? "bg-[#38bdf8] text-[#050e1c] font-bold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Vector CAD
              </button>
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setViewMode("photo");
                }}
                className={`px-3 py-1 transition-colors ${
                  viewMode === "photo"
                    ? "bg-[#38bdf8] text-[#050e1c] font-bold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Fotografía
              </button>
            </div>

            {/* Print / Download Button */}
            <button
              onClick={() => {
                tactileAudio.playMechanicalSnap();
                window.print();
              }}
              className="p-2 border border-[#38bdf8]/40 hover:bg-[#38bdf8]/20 text-[#38bdf8] transition-colors"
              title="Descargar / Imprimir Plano"
            >
              <Download className="w-4 h-4" />
            </button>

            {/* Close */}
            <button
              onClick={() => {
                tactileAudio.playClick();
                onClose();
              }}
              className="p-2 border border-white/20 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              title="Cerrar Plano"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center Canvas Viewport */}
        <div className="relative flex-1 w-full overflow-hidden flex items-center justify-center p-4 sm:p-8">
          {viewMode === "cad" ? (
            <div className="relative w-full h-full border border-[#38bdf8]/30 flex flex-col justify-between p-6 bg-[#061122]/90 shadow-inner">
              {/* Architectural CAD Vector Mockup Drawing */}
              <div className="absolute inset-0 p-8 flex items-center justify-center pointer-events-none">
                <svg
                  className="w-full h-full max-h-[460px] stroke-[#38bdf8]/80 fill-none"
                  viewBox="0 0 800 500"
                >
                  {/* Outer structural perimeter walls */}
                  <rect
                    x="80"
                    y="60"
                    width="640"
                    height="360"
                    strokeWidth="3.5"
                    className="stroke-[#38bdf8]"
                  />
                  {/* Internal partitioning */}
                  <line x1="80" y1="220" x2="480" y2="220" strokeWidth="2.5" />
                  <line x1="480" y1="60" x2="480" y2="420" strokeWidth="2.5" />
                  <line x1="280" y1="220" x2="280" y2="420" strokeWidth="2" />
                  {/* Door swings (quarter arcs) */}
                  <path d="M 480 160 A 60 60 0 0 1 540 220" strokeDasharray="3 3" strokeWidth="1" />
                  <line x1="480" y1="160" x2="480" y2="220" strokeWidth="2" stroke="#ffffff" />
                  <path d="M 280 320 A 50 50 0 0 1 330 370" strokeDasharray="3 3" strokeWidth="1" />
                  <line x1="280" y1="320" x2="280" y2="370" strokeWidth="2" stroke="#ffffff" />
                  {/* Dimension lines with tick arrows */}
                  <line
                    x1="80"
                    y1="35"
                    x2="720"
                    y2="35"
                    strokeWidth="1"
                    stroke="#ffffff"
                    strokeOpacity="0.7"
                  />
                  <line x1="80" y1="25" x2="80" y2="45" strokeWidth="1" stroke="#ffffff" />
                  <line x1="720" y1="25" x2="720" y2="45" strokeWidth="1" stroke="#ffffff" />
                  <text
                    x="400"
                    y="30"
                    fill="#ffffff"
                    fontSize="11"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    COTA TOTAL EJE A-C: 24,800 MM
                  </text>
                  {/* Vertical dimension line */}
                  <line
                    x1="755"
                    y1="60"
                    x2="755"
                    y2="420"
                    strokeWidth="1"
                    stroke="#ffffff"
                    strokeOpacity="0.7"
                  />
                  <line x1="745" y1="60" x2="765" y2="60" strokeWidth="1" stroke="#ffffff" />
                  <line x1="745" y1="420" x2="765" y2="420" strokeWidth="1" stroke="#ffffff" />
                  <text
                    x="775"
                    y="245"
                    fill="#ffffff"
                    fontSize="11"
                    fontFamily="monospace"
                    transform="rotate(90 775 245)"
                    textAnchor="middle"
                  >
                    LONGITUD 14,200 MM
                  </text>
                  {/* Structural Column Markers */}
                  {[
                    [80, 60],
                    [280, 60],
                    [480, 60],
                    [720, 60],
                    [80, 220],
                    [480, 220],
                    [720, 220],
                    [80, 420],
                    [280, 420],
                    [480, 420],
                    [720, 420],
                  ].map(([cx, cy], i) => (
                    <g key={i}>
                      <rect
                        x={cx - 7}
                        y={cy - 7}
                        width="14"
                        height="14"
                        fill="#38bdf8"
                        stroke="#ffffff"
                        strokeWidth="1"
                      />
                      <line
                        x1={cx - 7}
                        y1={cy - 7}
                        x2={cx + 7}
                        y2={cy + 7}
                        stroke="#050e1c"
                        strokeWidth="1"
                      />
                    </g>
                  ))}
                  {/* Grid lines */}
                  <circle
                    cx="200"
                    cy="140"
                    r="30"
                    stroke="#38bdf8"
                    strokeWidth="1"
                    strokeDasharray="4 2"
                  />
                  <text
                    x="200"
                    y="144"
                    fill="#38bdf8"
                    fontSize="10"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    ZONA ESTAR
                  </text>
                </svg>
              </div>

              {/* Blueprint Callouts & Dimension List */}
              <div className="relative z-10 flex justify-between items-start">
                <div className="space-y-1 font-mono text-[10px] text-[#38bdf8]">
                  <div>SISTEMA ESTRUCTURAL: {project.cadDetails.structuralSystem}</div>
                  <div>ELEVACIÓN DATUM: {project.cadDetails.datumElevation}</div>
                  <div>ORIENTACIÓN SOLAR: {project.cadDetails.orientation}</div>
                </div>

                {/* Compass Rose */}
                <div className="w-14 h-14 border border-[#38bdf8]/40 rounded-full flex flex-col items-center justify-center text-[#38bdf8] font-mono text-[9px] relative">
                  <span className="font-bold">N</span>
                  <div className="w-0.5 h-6 bg-[#38bdf8] my-0.5" />
                  <span>S</span>
                  <span className="absolute right-1">E</span>
                  <span className="absolute left-1">W</span>
                </div>
              </div>

              {/* Elements Table at the bottom of CAD view */}
              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#050e1c]/90 p-3 border border-[#38bdf8]/30 font-mono text-[10px]">
                {project.cadDetails.planElements.map((elem, idx) => (
                  <div key={idx} className="border-l border-[#38bdf8]/40 pl-2">
                    <span className="text-[#38bdf8] font-bold block">{elem.code}</span>
                    <span className="text-white/80 block text-[9px] truncate">{elem.label}</span>
                    <span className="text-white/50 block text-[9px]">{elem.dimension}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full border border-[#38bdf8]/30 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover object-center"
              />
            </div>
          )}
        </div>

        {/* Blueprint Sheet Footer Title Box (Cartela de Plano) */}
        <div className="px-6 py-4 bg-[#050e1c] border-t border-[#38bdf8]/30 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-[11px] text-[#38bdf8]">
          <div className="border-r border-[#38bdf8]/20 pr-4">
            <span className="text-white/40 block text-[9px]">DIRECTOR DE PROYECTO:</span>
            <span className="text-white font-medium">{project.leadArchitect}</span>
          </div>

          <div className="border-r border-[#38bdf8]/20 pr-4">
            <span className="text-white/40 block text-[9px]">UBICACIÓN & SUPERFICIE:</span>
            <span className="text-white font-medium">
              {project.location} • {project.area}
            </span>
          </div>

          <div className="border-r border-[#38bdf8]/20 pr-4">
            <span className="text-white/40 block text-[9px]">PLAZO DE EJECUCIÓN:</span>
            <span className="text-white font-medium">{project.duration}</span>
          </div>

          <div>
            <span className="text-white/40 block text-[9px]">SELLO TÉCNICO:</span>
            <span className="text-[#38bdf8] font-bold">VANDEN ARCH-CAD / VERIFICADO 1:1</span>
          </div>
        </div>
      </div>
    </div>
  );
}
