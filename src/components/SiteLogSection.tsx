"use client";

import React, { useState } from "react";
import Image from "next/image";
import { tactileAudio } from "@/utils/audio";
import {
  DESIGN_STEPS,
  CRAFTS_MATRIX,
  STUDIO_METRICS,
  DesignStep,
  CraftProfile,
} from "@/data/studioData";
import {
  CheckCircle2,
  Users,
  Compass,
  Check,
  Shield,
  Clock,
  HeartHandshake,
  Sparkles,
  Sofa,
  Layers,
  Wrench,
  Calendar,
  Briefcase,
} from "lucide-react";
import { useViewMode } from "@/context/ViewModeContext";

export function SiteLogSection() {
  const { mode } = useViewMode();
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const activeStep: DesignStep = DESIGN_STEPS[activeStepIdx];

  const handleStepClick = (idx: number) => {
    tactileAudio.playMechanicalSnap();
    setActiveStepIdx(idx);
  };

  return (
    <section
      id="bitacora"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#0a0a0b] border-b border-white/[0.08] select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 border-b border-white/[0.08] pb-8 gap-6 text-left">
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
              <span className="w-2 h-2 bg-[#9d7e53]" />
              <span>
                {mode === "habitable"
                  ? "Módulo 04 / El Proceso Vanden para tu Tranquilidad"
                  : "Módulo 04 / Metodología de Proyecto & Producción en Taller"}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              {mode === "habitable"
                ? "Cómo Creamos tu Espacio en 5 Pasos (Cero Estrés)"
                : "Metodología de Interiorismo & Fabricación en Taller"}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#e8e4dc]/70 font-sans leading-relaxed">
            {mode === "habitable"
              ? "Cero molestias en tus operaciones o vida diaria. Todo el mobiliario y lambrines se fabrican en nuestro propio taller y llegamos a tu oficina o departamento solo a montar en seco, limpiar y equipar."
              : "Control integral de la cadena de valor: modelado paramétrico 3D, selección sensorial de partidas y fabricación de ebanistería propia."}
          </p>
        </div>

        {/* 1. INTERACTIVE 5-STEP DESIGN PROCESS */}
        <div className="mb-20">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 border-b border-white/10 pb-4">
            {DESIGN_STEPS.map((step, idx) => {
              const isActive = activeStepIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleStepClick(idx)}
                  className={`p-3 text-left border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#18181c] border-[#c5a880] text-white shadow-lg"
                      : "bg-[#111113]/50 border-white/[0.06] text-white/50 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <span className="text-[10px] font-mono text-[#c5a880] block mb-0.5">
                    PASO {step.stepNumber} • {step.timeframe}
                  </span>
                  <span className="font-editorial text-sm font-medium block truncate">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Step Content Card */}
          <div className="mt-6 p-6 sm:p-8 bg-[#121215] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                  <span>Paso {activeStep.stepNumber}</span>
                  <span>•</span>
                  <span>{activeStep.timeframe}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-4xl text-[#f4f3ef] font-medium mt-1">
                  {mode === "habitable" ? activeStep.buyerHeading : activeStep.techHeading}
                </h3>

                {/* Explanation text */}
                <p className="text-xs sm:text-sm text-[#e8e4dc]/80 font-sans leading-relaxed mt-3">
                  {mode === "habitable" ? activeStep.buyerDescription : activeStep.techDescription}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block mb-2">
                  {mode === "habitable"
                    ? "Lo que recibes en esta etapa:"
                    : "Entregables del Hito:"}
                </span>
                <ul className="space-y-2">
                  {activeStep.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-[#e8e4dc]/90 font-sans">
                      <CheckCircle2 className="w-4 h-4 text-[#9d7e53] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reassurance Badge */}
              <div className="p-3 bg-[#c5a880]/10 border-l-2 border-[#c5a880] text-xs font-sans text-white/90">
                <strong>Garantía Vanden:</strong>{" "}
                {mode === "habitable"
                  ? "Tienes un solo Director de Proyecto a cargo. Nunca tendrás que buscar proveedores ni preocuparte por los detalles técnicos."
                  : "Supervisión directa por arquitectos interioristas y pruebas de ensamble previo en seco en nuestro taller."}
              </div>
            </div>

            {/* Right Photo */}
            <div className="lg:col-span-5 relative h-[320px] sm:h-[400px] w-full border border-white/10 overflow-hidden shadow-2xl">
              <Image
                src={activeStep.image}
                alt={activeStep.title}
                fill
                className="object-cover object-center filter contrast-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-[10px] font-mono text-white/80 flex items-center justify-between">
                <span>{activeStep.title}</span>
                <span className="text-[#c5a880]">ETAPA 0{activeStepIdx + 1} DE 05</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. SPECIALISTS & INTERNAL WORKSHOP MATRIX */}
        <div className="my-20 pt-12 border-t border-white/[0.08] text-left">
          <div className="mb-8">
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#9d7e53] mb-2">
              <Users className="w-3.5 h-3.5" />
              <span>Especialistas Técnicos de Taller Propio</span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-4xl text-[#f4f3ef] font-medium">
              {mode === "habitable"
                ? "Los Especialistas que Harán Realidad tu Espacio"
                : "Matriz de Oficios Técnicos & Ebanistas Especializados"}
            </h3>
            <p className="text-xs text-white/60 font-sans mt-1">
              No subcontratamos cuadrillas desconocidas. Cada especialista en tu proyecto pertenece a nuestro taller central de ebanistería o a divisiones técnicas de alta precisión.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CRAFTS_MATRIX.map((craft, idx) => (
              <div
                key={idx}
                className="p-5 bg-[#121214] border border-white/[0.08] hover:border-[#c5a880]/50 transition-colors flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[9px] font-mono uppercase text-[#c5a880] px-2 py-0.5 bg-[#c5a880]/10 border border-[#c5a880]/20">
                      {craft.teamDivision}
                    </span>
                    <span className="text-[10px] font-mono text-white/40">
                      {craft.experience}
                    </span>
                  </div>
                  <h4 className="font-editorial text-xl text-white font-medium mb-1">
                    {craft.title}
                  </h4>
                  <p className="text-xs text-[#c5a880] font-mono mb-2">
                    {craft.trade}
                  </p>
                  <p className="text-xs text-[#e8e4dc]/75 font-sans leading-relaxed">
                    {mode === "habitable" ? craft.buyerRole : craft.techRole}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.06] text-[10px] font-mono flex items-center justify-between text-white/50">
                  <span>EQUIPO PROPIO:</span>
                  <span className="text-[#c5a880]">Vanden Atelier</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. STUDIO METRICS SUMMARY */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-8 bg-[#131316] border border-[#c5a880]/40 text-left shadow-2xl">
          <div className="border-r border-white/10 pr-4">
            <span className="font-editorial text-3xl sm:text-5xl text-[#c5a880] block font-light">
              {STUDIO_METRICS.sqmDelivered}
            </span>
            <span className="text-xs font-mono text-white/70 uppercase tracking-wider mt-1 block">
              {STUDIO_METRICS.sqmLabel}
            </span>
          </div>

          <div className="border-r border-white/10 pr-4">
            <span className="font-editorial text-3xl sm:text-5xl text-[#f4f3ef] block font-light">
              {STUDIO_METRICS.supervisionHours}
            </span>
            <span className="text-xs font-mono text-white/70 uppercase tracking-wider mt-1 block">
              {STUDIO_METRICS.supervisionLabel}
            </span>
          </div>

          <div className="border-r border-white/10 pr-4">
            <span className="font-editorial text-3xl sm:text-5xl text-[#c5a880] block font-light">
              {STUDIO_METRICS.onTimeRate}
            </span>
            <span className="text-xs font-mono text-white/70 uppercase tracking-wider mt-1 block">
              {STUDIO_METRICS.onTimeLabel}
            </span>
          </div>

          <div>
            <span className="font-editorial text-3xl sm:text-5xl text-[#f4f3ef] block font-light">
              {STUDIO_METRICS.warrantyYears}
            </span>
            <span className="text-xs font-mono text-white/70 uppercase tracking-wider mt-1 block">
              {STUDIO_METRICS.warrantyLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
