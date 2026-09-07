"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { INTERIOR_PROJECTS, InteriorProject } from "@/data/studioData";
import { tactileAudio } from "@/utils/audio";
import { InteriorProjectModal } from "./InteriorProjectModal";
import { ArrowLeft, ArrowRight, Palette, Sofa, Sparkles, Layers } from "lucide-react";
import { useViewMode } from "@/context/ViewModeContext";

export function ProjectsGallery() {
  const { mode } = useViewMode();
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [activeProject, setActiveProject] = useState<InteriorProject | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = ["Todos", "Penthouse Residencial", "Residencia Unifamiliar", "Residencia Contemporánea"];

  const filteredProjects =
    selectedCategory === "Todos"
      ? INTERIOR_PROJECTS
      : INTERIOR_PROJECTS.filter((p) => p.typology === selectedCategory);

  const handleScroll = (direction: "left" | "right") => {
    tactileAudio.playClick(1400);
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -460 : 460;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section
      id="proyectos"
      className="relative py-24 sm:py-32 bg-[#0d0d0e] border-b border-white/[0.08] overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-white/[0.08] pb-8 gap-6 text-left">
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
              <span className="w-2 h-2 bg-[#9d7e53]" />
              <span>
                {mode === "habitable"
                  ? "Módulo 03 / Portafolio de Espacios Habitados"
                  : "Módulo 03 / Monografía Editorial & Acabados"}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              {mode === "habitable"
                ? "Espacios Diseñados para Vivir en Calma"
                : "Proyectos de Interiorismo & Arquitectura Interior"}
            </h2>
            <p className="font-editorial italic text-base sm:text-xl text-[#c5a880] mt-2">
              {mode === "habitable"
                ? "“Departamentos y residencias transformadas con maderas nobles, telas naturales y luz envolvente.”"
                : "“Ejecución de carpintería fija al milímetro, modulación de paneles y diseño de mobiliario de autor.”"}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleScroll("left")}
              className="p-3 border border-white/20 hover:border-[#c5a880] hover:text-[#c5a880] text-white/70 transition-colors cursor-pointer"
              aria-label="Desplazar a la izquierda"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll("right")}
              className="p-3 border border-white/20 hover:border-[#c5a880] hover:text-[#c5a880] text-white/70 transition-colors cursor-pointer"
              aria-label="Desplazar a la derecha"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                tactileAudio.playClick();
                setSelectedCategory(cat);
              }}
              className={`px-4 py-2 text-xs font-mono tracking-wider transition-colors cursor-pointer border ${
                selectedCategory === cat
                  ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold"
                  : "bg-white/[0.02] border-white/10 text-white/60 hover:text-white hover:border-white/20"
              }`}
            >
              {cat === "Todos" ? "Todos los Proyectos" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Rail of Luxury Interior Design Cards */}
      <div
        ref={scrollContainerRef}
        className="flex space-x-6 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-8 no-scrollbar scroll-smooth"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            style={{ scrollSnapAlign: "start" }}
            className="flex-none w-[320px] sm:w-[440px] md:w-[480px] bg-[#121214] border border-white/10 hover:border-[#c5a880]/60 transition-all duration-300 flex flex-col justify-between group text-left"
          >
            {/* Top Sheet Identification Bar */}
            <div className="p-4 bg-[#161619] border-b border-white/[0.06] flex items-center justify-between text-[10px] font-mono tracking-wider text-[#e8e4dc]/60">
              <span className="text-[#c5a880] font-bold uppercase">ESPACIO 0{index + 1}</span>
              <span>{project.location}</span>
              <span className="text-white/40">{project.area}</span>
            </div>

            {/* Project Image Frame */}
            <div className="relative h-[280px] sm:h-[340px] w-full overflow-hidden bg-black">
              <Image
                src={project.heroImage}
                alt={project.title}
                fill
                className="object-cover object-center filter contrast-[1.06] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

              {/* Tag overlay */}
              <div className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-black/75 backdrop-blur-xs border border-[#c5a880]/40 text-[10px] font-mono text-[#e8e4dc] uppercase">
                {project.typology}
              </div>

              {/* Color Palette preview dots on image */}
              <div className="absolute bottom-4 left-4 z-10 flex items-center space-x-1.5 p-1.5 bg-black/70 backdrop-blur-xs border border-white/20">
                <span className="text-[9px] font-mono text-white/60 mr-1">Paleta:</span>
                {project.colorPalette.map((col, i) => (
                  <span
                    key={i}
                    className="w-3 h-3 rounded-full border border-white/30"
                    style={{ backgroundColor: col.hex }}
                    title={col.name}
                  />
                ))}
              </div>

              {/* Duration badge */}
              <div className="absolute bottom-4 right-4 z-10 text-[10px] font-mono text-white/80 bg-black/60 px-2 py-1 border border-white/10">
                {project.duration}
              </div>
            </div>

            {/* Project Editorial Content & Materials */}
            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#f4f3ef] font-normal leading-snug mb-1 group-hover:text-[#c5a880] transition-colors">
                  {project.title}
                </h3>
                <p className="font-editorial italic text-xs text-[#c5a880] mb-3">
                  {project.subtitle}
                </p>
                <p className="text-xs text-[#e8e4dc]/75 font-sans leading-relaxed mb-4 line-clamp-3">
                  {mode === "habitable" ? project.buyerStory : project.techOverview}
                </p>

                {/* Materials Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.materialsUsed.slice(0, 3).map((mat, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-white/[0.03] border border-white/[0.08] text-[9px] font-mono text-[#c5a880]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Moodboard Trigger Button */}
              <button
                onClick={() => {
                  tactileAudio.playMechanicalSnap();
                  setActiveProject(project);
                }}
                data-cursor="VER FICHA"
                className="w-full py-3 px-4 bg-[#18181c] hover:bg-[#c5a880] border border-[#c5a880]/40 text-[#f4f3ef] hover:text-[#0d0d0e] font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Ver Moodboard & Mobiliario</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Interior Project Modal Overlay */}
      <InteriorProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
