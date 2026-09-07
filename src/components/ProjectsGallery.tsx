"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { PROJECTS_DATA, ProjectItem } from "@/data/studioData";
import { tactileAudio } from "@/utils/audio";
import { BlueprintModal } from "./BlueprintModal";
import { ArrowLeft, ArrowRight, Grid, Compass, ExternalLink } from "lucide-react";

export function ProjectsGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [activeBlueprintProject, setActiveBlueprintProject] = useState<ProjectItem | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = ["Todos", "Residencial", "Comercial", "Restauración", "Llave en Mano"];

  const filteredProjects =
    selectedCategory === "Todos"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-white/[0.08] pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
              <span className="w-2 h-2 bg-[#9d7e53]" />
              <span>Módulo 03 / Monografía Editorial & Planos</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              Obras Construidas & Dossiers Técnicos
            </h2>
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
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Rail of Architectural Project Cards */}
      <div
        ref={scrollContainerRef}
        className="flex space-x-6 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-8 no-scrollbar scroll-smooth"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            style={{ scrollSnapAlign: "start" }}
            className="flex-none w-[320px] sm:w-[440px] md:w-[500px] bg-[#121214] border border-white/10 hover:border-[#c5a880]/60 transition-all duration-300 flex flex-col justify-between group"
          >
            {/* Top Sheet Identification Bar */}
            <div className="p-4 bg-[#161619] border-b border-white/[0.06] flex items-center justify-between text-[10px] font-mono tracking-wider text-[#e8e4dc]/60">
              <span className="text-[#c5a880] font-bold uppercase">FICHA 0{index + 1}</span>
              <span>{project.location}</span>
              <span className="text-white/40">{project.year}</span>
            </div>

            {/* Project Image Frame */}
            <div className="relative h-[280px] sm:h-[340px] w-full overflow-hidden bg-black">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover object-center filter grayscale-[15%] contrast-[1.08] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

              {/* Tag overlay */}
              <div className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-black/70 backdrop-blur-xs border border-white/20 text-[10px] font-mono text-[#e8e4dc] uppercase">
                {project.category}
              </div>

              {/* Surface & Duration badge */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-[11px] font-mono text-white/80">
                <span>{project.area}</span>
                <span>{project.duration}</span>
              </div>
            </div>

            {/* Project Editorial Content & Materials */}
            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#f4f3ef] font-normal leading-snug mb-2 group-hover:text-[#c5a880] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-[#e8e4dc]/70 font-sans leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Materials Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.keyMaterials.slice(0, 3).map((mat, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-white/[0.03] border border-white/[0.08] text-[9px] font-mono text-[#c5a880]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Blueprint Trigger Button */}
              <button
                onClick={() => {
                  tactileAudio.playMechanicalSnap();
                  setActiveBlueprintProject(project);
                }}
                data-cursor="VER PLANO"
                className="w-full py-3 px-4 bg-[#18181c] hover:bg-[#c5a880] border border-[#c5a880]/40 text-[#f4f3ef] hover:text-[#0d0d0e] font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Ver Ficha Técnica / Blueprint CAD</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Blueprint Modal Overlay */}
      <BlueprintModal
        project={activeBlueprintProject}
        onClose={() => setActiveBlueprintProject(null)}
      />
    </section>
  );
}
