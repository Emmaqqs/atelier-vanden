"use client";

import React, { useState } from "react";
import { ViewModeProvider } from "@/context/ViewModeContext";
import { MotionConfig } from "framer-motion";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WallSimulator } from "@/components/WallSimulator";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { SiteLogSection } from "@/components/SiteLogSection";
import { EstimatorWizard } from "@/components/EstimatorWizard";
import { ManifestoAndFaq } from "@/components/ManifestoAndFaq";
import { Footer } from "@/components/Footer";
import { SchedulerModal } from "@/components/SchedulerModal";
import { StudioIntro } from "@/components/StudioIntro";
import { ChapterNav } from "@/components/ChapterNav";
import type { ProjectBrief } from "@/components/EstimatorWizard";

export default function Home() {
  const [schedulerOpen, setSchedulerOpen] = useState<boolean>(false);
  const [preloadData, setPreloadData] = useState<{
    propertyType?: string;
    area?: number;
    intervention?: string;
    estimatedWeeks?: number;
  } | null>(null);

  const handleOpenScheduler = () => {
    setPreloadData(null);
    setSchedulerOpen(true);
  };

  const handleScheduleWithData = (data: ProjectBrief) => {
    setPreloadData(data);
    setSchedulerOpen(true);
  };

  const handleScheduleWithDesign = (design: {
    roomType: string;
    finishName?: string;
    notesCount: number;
    furnitureCount: number;
  }) => {
    setPreloadData({
      propertyType: design.roomType,
      intervention: `Diseño de Espacio (${design.furnitureCount} piezas de mobiliario, acabado ${design.finishName || "personalizado"}, ${design.notesCount} notas de intervención)`,
    });
    setSchedulerOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <ViewModeProvider>
        <div className="relative min-h-screen bg-[#0d0d0e] text-[#e8e4dc] selection:bg-[#9d7e53] selection:text-[#0d0d0e]">
          {/* Custom Adaptive Magnetic Cursor */}
          <a href="#contenido" className="skip-link">
            Ir al contenido
          </a>

          {/* Top Graphic Scale & Status Bar with ViewMode Switcher */}
          <TopBar />
          <ChapterNav />

          {/* Floating Collapsible Sticky Navbar */}
          <Navbar onOpenScheduler={handleOpenScheduler} />

          <main id="contenido" className="w-full">
            {/* Hero Section with masked line reveal, ambient light switch, and finish ticker */}
            <Hero onOpenScheduler={handleOpenScheduler} />
            <StudioIntro onOpenScheduler={handleOpenScheduler} />
            <ProjectsGallery onOpenScheduler={handleOpenScheduler} />

            {/* Core Interactive Space Simulator with Upload, Hotspots, Draggable Scalable Pieces & Design Export */}
            <WallSimulator
              onOpenSchedulerWithDesign={handleScheduleWithDesign}
            />

            {/* Split-screen Before/After Slider: Espacio Vacío vs Entrega Final (3 distinct spaces with clip-path) */}
            <BeforeAfterSlider />

            {/* Horizontal Rail Projects Gallery with Multi-Image Carousels & Moodboard Modal */}

            {/* 5-Step Process, Specialists Matrix & Studio Metrics */}
            <SiteLogSection />

            {/* 3-Step Parametric Execution & Cost Estimator Wizard */}
            <EstimatorWizard onScheduleWithData={handleScheduleWithData} />

            {/* Editorial Author Manifesto & Municipal Logistics FAQ */}
            <ManifestoAndFaq />
          </main>

          {/* Architectural Monolithic Footer */}
          <Footer onOpenScheduler={handleOpenScheduler} />

          {/* Technical & Design Consultation Booking Modal */}
          <SchedulerModal
            isOpen={schedulerOpen}
            onClose={() => setSchedulerOpen(false)}
            preloadData={preloadData}
          />
        </div>
      </ViewModeProvider>
    </MotionConfig>
  );
}
