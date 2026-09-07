"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { INTERIOR_PROJECTS, InteriorProject } from "@/data/studioData";
import { tactileAudio } from "@/utils/audio";
import { InteriorProjectModal } from "./InteriorProjectModal";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Palette,
  Briefcase,
  Building2,
  Sparkles,
  Layers,
  Images,
} from "lucide-react";
import { useViewMode } from "@/context/ViewModeContext";

export function ProjectsGallery() {
  const { mode } = useViewMode();
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [activeProject, setActiveProject] = useState<InteriorProject | null>(null);
  // Store the active image index for EACH project independently
  const [projectImageIndexes, setProjectImageIndexes] = useState<{ [projectId: string]: number }>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = [
    "Todos",
    "Oficinas Corporativas",
    "Despacho Boutique",
    "Penthouse Residencial",
  ];

  const filteredProjects =
    selectedCategory === "Todos"
      ? INTERIOR_PROJECTS
      : INTERIOR_PROJECTS.filter((p) => p.typology === selectedCategory);

  const handleScroll = (direction: "left" | "right") => {
    tactileAudio.playClick(1400);
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -480 : 480;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const handleNextCardImage = (projectId: string, totalImages: number, e: React.MouseEvent) => {
    e.stopPropagation();
    tactileAudio.playClick(1700);
    setProjectImageIndexes((prev) => {
      const current = prev[projectId] || 0;
      return { ...prev, [projectId]: (current + 1) % totalImages };
    });
  };

  const handlePrevCardImage = (projectId: string, totalImages: number, e: React.MouseEvent) => {
    e.stopPropagation();
    tactileAudio.playClick(1700);
    setProjectImageIndexes((prev) => {
      const current = prev[projectId] || 0;
      return { ...prev, [projectId]: (current - 1 + totalImages) % totalImages };
    });
  };

  const handleSelectCardImageDot = (projectId: string, index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    tactileAudio.playClick(1900);
    setProjectImageIndexes((prev) => ({ ...prev, [projectId]: index }));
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
                  ? "Módulo 03 / Portafolio de Espacios Ejecutivos & Residenciales"
                  : "Módulo 03 / Monografía de Interiorismo & Ebanistería Corporativa"}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              {mode === "habitable"
                ? "Espacios Diseñados para Trabajar y Vivir en Calma"
                : "Sedes Corporativas & Proyectos de Interiorismo Integral"}
            </h2>
            <p className="font-editorial italic text-base sm:text-xl text-[#c5a880] mt-2">
              {mode === "habitable"
                ? "“Oficinas de dirección, salas de consejo y residencias con madera noble, acústica serena y luz cálida.”"
                : "“Acondicionamiento fónico de alta prestación, ebanistería fija a eje y mobiliario exclusivo de dirección.”"}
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
              {cat === "Todos" ? "Todos los Espacios" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Rail of Luxury Interior Design Cards with Multi-Image Carousels */}
      <div
        ref={scrollContainerRef}
        className="flex space-x-6 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-8 no-scrollbar scroll-smooth"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {filteredProjects.map((project, index) => {
          const currentImgIdx = projectImageIndexes[project.id] || 0;
          const currentImageSrc = project.images[currentImgIdx] || project.images[0];

          return (
            <div
              key={project.id}
              style={{ scrollSnapAlign: "start" }}
              className="flex-none w-[330px] sm:w-[450px] md:w-[490px] bg-[#121214] border border-white/10 hover:border-[#c5a880]/60 transition-all duration-300 flex flex-col justify-between group text-left shadow-2xl"
            >
              {/* Top Identification Bar */}
              <div className="p-4 bg-[#161619] border-b border-white/[0.06] flex items-center justify-between text-[10px] font-mono tracking-wider text-[#e8e4dc]/60">
                <span className="text-[#c5a880] font-bold uppercase">PROYECTO 0{index + 1}</span>
                <span>{project.location}</span>
                <span className="text-white/40">{project.area}</span>
              </div>

              {/* In-Card Interactive Image Carousel */}
              <div className="relative h-[290px] sm:h-[350px] w-full overflow-hidden bg-black">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImageSrc}
                    initial={{ opacity: 0.2 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.4 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={currentImageSrc}
                      alt={`${project.title} - imagen ${currentImgIdx + 1}`}
                      fill
                      className="object-cover object-center filter contrast-[1.06] transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

                {/* Typology Badge */}
                <div className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-black/75 backdrop-blur-xs border border-[#c5a880]/40 text-[10px] font-mono text-[#e8e4dc] uppercase">
                  {project.typology}
                </div>

                {/* Carousel Image Counter Badge */}
                <div className="absolute top-4 right-4 z-10 flex items-center space-x-1 px-2.5 py-1 bg-black/75 backdrop-blur-xs border border-white/20 text-[10px] font-mono text-[#c5a880]">
                  <Images className="w-3 h-3 mr-1 text-[#c5a880]" />
                  <span>0{currentImgIdx + 1} / 0{project.images.length}</span>
                </div>

                {/* In-Card Carousel Arrow Navigation Buttons */}
                <div className="absolute inset-y-0 left-2 right-2 flex items-center justify-between pointer-events-none z-20">
                  <button
                    onClick={(e) => handlePrevCardImage(project.id, project.images.length, e)}
                    className="pointer-events-auto p-2 rounded-full bg-black/60 hover:bg-[#c5a880] text-white hover:text-[#0d0d0e] border border-white/20 transition-all opacity-80 group-hover:opacity-100 cursor-pointer shadow-lg"
                    title="Foto anterior"
                    aria-label="Foto anterior"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => handleNextCardImage(project.id, project.images.length, e)}
                    className="pointer-events-auto p-2 rounded-full bg-black/60 hover:bg-[#c5a880] text-white hover:text-[#0d0d0e] border border-white/20 transition-all opacity-80 group-hover:opacity-100 cursor-pointer shadow-lg"
                    title="Siguiente foto"
                    aria-label="Siguiente foto"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Dots indicator at the bottom of the carousel */}
                <div className="absolute bottom-3 left-0 right-0 z-20 flex items-center justify-center space-x-1.5">
                  {project.images.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      onClick={(e) => handleSelectCardImageDot(project.id, dotIdx, e)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        currentImgIdx === dotIdx
                          ? "w-6 bg-[#c5a880]"
                          : "w-1.5 bg-white/40 hover:bg-white/70"
                      }`}
                      title={`Ir a imagen ${dotIdx + 1}`}
                      aria-label={`Ir a imagen ${dotIdx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Project Editorial Content & Materials */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#f4f3ef] font-normal leading-snug group-hover:text-[#c5a880] transition-colors">
                      {project.title}
                    </h3>
                  </div>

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
                  className="w-full py-3.5 px-4 bg-[#18181c] hover:bg-[#c5a880] border border-[#c5a880]/40 text-[#f4f3ef] hover:text-[#0d0d0e] font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer shadow-md"
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>Ver Ficha de Estilo & Mobiliario a Medida</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interior Project Modal Overlay */}
      <InteriorProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
