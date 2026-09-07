"use client";

import React, { useState } from "react";
import Image from "next/image";
import { tactileAudio } from "@/utils/audio";
import {
  SITE_LOG_TIMELINE,
  CRAFTS_MATRIX,
  JOINT_DETAILS,
  STUDIO_METRICS,
  SiteLogEntry,
  JointDetail,
} from "@/data/studioData";
import {
  CheckCircle2,
  Users,
  Compass,
  Check,
  Shield,
  Clock,
  Hammer,
  Eye,
  Crosshair,
  HeartHandshake,
} from "lucide-react";
import { useViewMode } from "@/context/ViewModeContext";

export function SiteLogSection() {
  const { mode } = useViewMode();
  const [activeDayIdx, setActiveDayIdx] = useState<number>(0);
  const [selectedJoint, setSelectedJoint] = useState<JointDetail>(JOINT_DETAILS[0]);

  const activeEntry: SiteLogEntry = SITE_LOG_TIMELINE[activeDayIdx];

  const handleTimelineClick = (idx: number) => {
    tactileAudio.playMechanicalSnap();
    setActiveDayIdx(idx);
  };

  const handleJointClick = (joint: JointDetail) => {
    tactileAudio.playClick(1500);
    setSelectedJoint(joint);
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
              <span>Módulo 04 / Demostración de Mano de Obra en Sitio</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              Bitácora de Obra (Día 01 – Día 90)
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#e8e4dc]/70 font-sans leading-relaxed">
            {mode === "habitable"
              ? "Cero estrés para ti. Mientras tú continúas con tu vida diaria, nuestros directores coordinan a los mejores canteros y carpinteros para que tu casa se entregue perfecta y a tiempo."
              : "90 jornadas de rigor constructivo, tolerancias milimétricas DIN 18202 y supervisión presencial DRO certificada."}
          </p>
        </div>

        {/* 1. INTERACTIVE TIMELINE TABS (Día 01 to Día 90) */}
        <div className="mb-12">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 border-b border-white/10 pb-4">
            {SITE_LOG_TIMELINE.map((entry, idx) => {
              const isActive = activeDayIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleTimelineClick(idx)}
                  className={`p-3 text-left border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#18181c] border-[#c5a880] text-white shadow-lg"
                      : "bg-[#111113]/50 border-white/[0.06] text-white/50 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <span className="text-[10px] font-mono text-[#c5a880] block mb-0.5">
                    {entry.day}
                  </span>
                  <span className="font-editorial text-sm font-medium block truncate">
                    {entry.phase.split(":")[1] || entry.phase}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Log Entry Display Card */}
          <div className="mt-6 p-6 sm:p-8 bg-[#121215] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            {/* Left Narrative & Checklist */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                  {activeEntry.phase} • {activeEntry.day}
                </span>
                <h3 className="font-editorial text-2xl sm:text-4xl text-[#f4f3ef] font-medium mt-1">
                  {activeEntry.title}
                </h3>
                <p className="font-editorial italic text-base text-[#c5a880] mt-1">
                  &ldquo;{activeEntry.subtitle}&rdquo;
                </p>

                {/* Human summary callout */}
                <div className="mt-3 p-3 bg-[#c5a880]/10 border-l-2 border-[#c5a880] text-xs sm:text-sm text-[#e8e4dc] font-sans">
                  <strong>Lo que esto significa para ti:</strong> {activeEntry.humanSummary}
                </div>
              </div>

              {/* Metrics Badge row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-[11px] pt-2">
                <div className="p-3 bg-white/[0.02] border border-white/[0.06]">
                  <span className="text-white/40 block text-[9px]">CUADRILLA EN SITIO:</span>
                  <span className="text-white font-semibold">{activeEntry.metrics.crewCount} especialistas</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/[0.06]">
                  <span className="text-white/40 block text-[9px]">ÍNDICE DE APROBACIÓN:</span>
                  <span className="text-[#c5a880] font-semibold">{activeEntry.metrics.inspectionPassRate}</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/[0.06]">
                  <span className="text-white/40 block text-[9px]">CONTROL DE CALIDAD:</span>
                  <span className="text-white font-semibold truncate block">
                    {activeEntry.metrics.toleranceChecked.split(" ")[0]} {activeEntry.metrics.toleranceChecked.split(" ")[1]}
                  </span>
                </div>
              </div>

              {/* Checklist items */}
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block mb-2">
                  Protocolo Auditado en esta Etapa:
                </span>
                <ul className="space-y-1.5">
                  {activeEntry.checklist.map((item, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs text-[#e8e4dc]/80 font-sans">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#9d7e53] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Photo in Site */}
            <div className="lg:col-span-5 relative h-[320px] sm:h-[400px] w-full border border-white/10 overflow-hidden">
              <Image
                src={activeEntry.image}
                alt={activeEntry.title}
                fill
                className="object-cover object-center filter contrast-[1.1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-[10px] font-mono text-white/80 flex items-center justify-between">
                <span>SUPERVISIÓN EN SITIO</span>
                <span className="text-[#c5a880]">FASE 0{activeDayIdx + 1} DE 05</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. PRECISION JOINT QUALITY BREAKDOWN (Detalle 1:1) */}
        <div className="my-20 pt-12 border-t border-white/[0.08] text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                Calidad de Encuentros & Juntas
              </span>
              <h3 className="font-editorial text-2xl sm:text-4xl text-[#f4f3ef] font-medium">
                Desglose Constructivo 1:1
              </h3>
            </div>
            <div className="flex items-center space-x-2">
              {JOINT_DETAILS.map((joint) => (
                <button
                  key={joint.id}
                  onClick={() => handleJointClick(joint)}
                  className={`px-3 py-1.5 text-xs font-mono border transition-colors cursor-pointer ${
                    selectedJoint.id === joint.id
                      ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold"
                      : "bg-white/[0.02] border-white/10 text-white/60 hover:text-white"
                  }`}
                >
                  {joint.code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#121215] border border-white/10 p-6 sm:p-8">
            <div className="lg:col-span-5 relative h-[260px] sm:h-[340px] w-full border border-white/10 overflow-hidden">
              <Image
                src={selectedJoint.image}
                alt={selectedJoint.title}
                fill
                className="object-cover object-center"
              />
              <div className="absolute top-4 left-4 px-2.5 py-1 bg-black/80 border border-[#c5a880] text-[10px] font-mono text-[#c5a880]">
                {selectedJoint.code}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-wider">
                  Principio: {selectedJoint.principle}
                </span>
                <h4 className="font-editorial text-2xl sm:text-3xl text-white font-medium mt-1">
                  {selectedJoint.title}
                </h4>
                <p className="font-mono text-xs text-white/50 mt-1">
                  {selectedJoint.subtitle}
                </p>

                {/* Human Benefit */}
                <div className="mt-3 p-3 bg-[#c5a880]/10 border-l-2 border-[#c5a880] text-xs font-sans text-white/90">
                  <strong>Para tu hogar:</strong> {selectedJoint.humanBenefit}
                </div>

                <p className="text-xs sm:text-sm text-[#e8e4dc]/75 font-sans leading-relaxed mt-3">
                  {selectedJoint.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
                <span className="text-white/50">Tolerancia constructiva garantizada:</span>
                <span className="text-[#c5a880] font-bold">{selectedJoint.tolerance}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. CRAFTSMEN & GUILDS MATRIX */}
        <div className="my-20 pt-12 border-t border-white/[0.08] text-left">
          <div className="mb-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
              Sinergia de Especialistas
            </span>
            <h3 className="font-editorial text-2xl sm:text-4xl text-[#f4f3ef] font-medium">
              Mapeo de Cuadrillas y Oficios de Autor
            </h3>
            <p className="text-xs text-white/60 font-sans mt-1">
              No subcontratamos cuadrillas desconocidas. Cada persona en tu obra pertenece a nuestro taller o a gremios de artesanos certificados.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CRAFTS_MATRIX.map((craft, idx) => (
              <div
                key={idx}
                className="p-5 bg-[#121214] border border-white/[0.08] hover:border-[#c5a880]/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] font-mono uppercase text-[#c5a880] px-2 py-0.5 bg-[#c5a880]/10 border border-[#c5a880]/20">
                      {craft.guild}
                    </span>
                    <span className="text-[10px] font-mono text-white/40">
                      {craft.activeCount} en activo
                    </span>
                  </div>
                  <h4 className="font-editorial text-xl text-white font-medium mb-1">
                    {craft.title}
                  </h4>
                  <p className="text-xs text-[#c5a880] font-sans font-medium mb-2">
                    {craft.humanRole}
                  </p>
                  <p className="text-xs text-[#e8e4dc]/75 font-sans leading-relaxed">
                    {craft.responsibilities}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.06] text-[10px] font-mono flex items-center justify-between text-white/50">
                  <span>HERRAMIENTA CLAVE:</span>
                  <span className="text-[#c5a880] truncate max-w-[160px]">{craft.precisionTool}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. DIRECT SUPERVISION METRIC BADGES */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-8 bg-[#131316] border border-[#c5a880]/40 text-left">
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
