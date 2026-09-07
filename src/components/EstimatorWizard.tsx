"use client";

import React, { useState } from "react";
import { tactileAudio } from "@/utils/audio";
import { ArrowRight, Clock, Users, ShieldCheck, Sparkles, Building, Home, Layout } from "lucide-react";
import { useViewMode } from "@/context/ViewModeContext";

interface EstimatorWizardProps {
  onScheduleWithData: (data: {
    propertyType: string;
    area: number;
    intervention: string;
    estimatedWeeks: number;
  }) => void;
}

export function EstimatorWizard({ onScheduleWithData }: EstimatorWizardProps) {
  const { mode } = useViewMode();
  const [propertyType, setPropertyType] = useState<string>("departamento");
  const [area, setArea] = useState<number>(180); // m2
  const [intervention, setIntervention] = useState<string>("integral");

  const propertyTypes = [
    { id: "departamento", label: "Departamento / Penthouse", icon: Building },
    { id: "casa", label: "Casa o Residencia", icon: Home },
    { id: "estancia", label: "Área Específica (Sala / Suite)", icon: Layout },
  ];

  const interventions = [
    {
      id: "estilismo",
      label: "Mobiliario, Textiles & Iluminación",
      desc: "Selección y curaduría de sofás a medida, tapetes de lana, cortinas de lino, lámparas de diseño y piezas de arte sin tocar muros.",
      multiplier: 1.0,
      weeksFactor: 0.04,
      costMin: 12000,
      costMax: 18000,
    },
    {
      id: "integral",
      label: "Interiorismo Integral & Ebanistería",
      desc: "Lambrines de nogal, armarios empotrados a medida, plafones con luz indirecta 2700K, microcemento y amueblado de autor completo.",
      multiplier: 1.5,
      weeksFactor: 0.06,
      costMin: 22000,
      costMax: 35000,
    },
    {
      id: "transformacion",
      label: "Transformación Total (Cocina + Baños + Ebanistería)",
      desc: "Rediseño de cocina con isla de cuarcita, baños en mármol, puertas pivotantes ocultas, ebanistería integral y decoración llave en mano.",
      multiplier: 2.1,
      weeksFactor: 0.08,
      costMin: 38000,
      costMax: 55000,
    },
  ];

  const selectedInterventionObj =
    interventions.find((i) => i.id === intervention) || interventions[1];

  const estimatedWeeks = Math.max(
    6,
    Math.round(area * selectedInterventionObj.weeksFactor + 4)
  );
  const estimatedCrew = Math.max(
    4,
    Math.round((area / 50) * (selectedInterventionObj.multiplier * 0.9))
  );

  const estimatedMinTotal = (area * selectedInterventionObj.costMin).toLocaleString("es-MX");
  const estimatedMaxTotal = (area * selectedInterventionObj.costMax).toLocaleString("es-MX");

  const handleAreaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setArea(val);
    if (val % 30 === 0) {
      tactileAudio.playClick(1800, 0.01);
    }
  };

  const handleFinishAndSchedule = () => {
    tactileAudio.playMechanicalSnap();
    onScheduleWithData({
      propertyType: propertyTypes.find((p) => p.id === propertyType)?.label || propertyType,
      area,
      intervention: selectedInterventionObj.label,
      estimatedWeeks,
    });
  };

  return (
    <section
      id="estimador"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#0d0d0e] border-b border-white/[0.08] select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 border-b border-white/[0.08] pb-8 gap-6 text-left">
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
              <span className="w-2 h-2 bg-[#9d7e53]" />
              <span>Módulo 05 / Planificador de Proyecto</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              Calculador de Interiorismo
            </h2>
            <p className="font-editorial italic text-base sm:text-xl text-[#c5a880] mt-2">
              {mode === "habitable"
                ? "“Conoce los tiempos y alcances estimados para renovar tu departamento sin compromiso.”"
                : "“Estimación paramétrica de partidas de interiorismo, ebanistería fija y mobiliario.”"}
            </p>
          </div>
          <p className="max-w-md text-sm text-[#e8e4dc]/70 font-sans leading-relaxed">
            Obtén una previsión transparente de semanas de diseño, fabricación en taller y presupuesto estimado con muebles a medida incluidos.
          </p>
        </div>

        {/* 3-Step Wizard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Controls: Left 7 Columns */}
          <div className="lg:col-span-7 space-y-8 bg-[#121214] p-6 sm:p-8 border border-white/10">
            {/* Step 1: Typology */}
            <div>
              <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
                <span className="w-5 h-5 rounded-full bg-[#9d7e53]/20 flex items-center justify-center text-[#c5a880] text-[9px] font-bold">
                  01
                </span>
                <span>Tipo de Inmueble</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {propertyTypes.map((type) => {
                  const Icon = type.icon;
                  const isSelected = propertyType === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => {
                        tactileAudio.playClick(1400);
                        setPropertyType(type.id);
                      }}
                      className={`p-4 border transition-all text-left flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? "bg-[#18181c] border-[#c5a880] text-white shadow-md"
                          : "bg-white/[0.02] border-white/[0.08] text-white/60 hover:text-white hover:border-white/20"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 mb-3 ${
                          isSelected ? "text-[#c5a880]" : "text-white/40"
                        }`}
                      />
                      <span className="font-editorial text-base font-medium">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Surface Slider */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                  <span className="w-5 h-5 rounded-full bg-[#9d7e53]/20 flex items-center justify-center text-[#c5a880] text-[9px] font-bold">
                    02
                  </span>
                  <span>Superficie a Diseñar</span>
                </div>
                <div className="font-editorial text-2xl text-[#c5a880] font-medium">
                  {area} <span className="text-sm font-mono text-white/50">m² de interiorismo</span>
                </div>
              </div>

              <input
                type="range"
                min={40}
                max={700}
                step={10}
                value={area}
                onChange={handleAreaChange}
                className="temp-slider w-full cursor-pointer"
              />

              <div className="flex justify-between text-[10px] font-mono text-white/40 mt-2">
                <span>40 m² (Área Social / Recámara)</span>
                <span>200 m² (Departamento Completo)</span>
                <span>700 m² (Residencia Grande)</span>
              </div>
            </div>

            {/* Step 3: Scope of Intervention */}
            <div>
              <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
                <span className="w-5 h-5 rounded-full bg-[#9d7e53]/20 flex items-center justify-center text-[#c5a880] text-[9px] font-bold">
                  03
                </span>
                <span>Alcance del Proyecto</span>
              </div>

              <div className="space-y-3">
                {interventions.map((item) => {
                  const isSelected = intervention === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        tactileAudio.playClick(1500);
                        setIntervention(item.id);
                      }}
                      className={`w-full p-4 border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#18181c] border-[#c5a880] text-white shadow-md"
                          : "bg-white/[0.02] border-white/[0.08] text-white/60 hover:text-white hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-editorial text-lg text-white font-medium">
                          {item.label}
                        </span>
                        {isSelected && (
                          <span className="text-[10px] font-mono text-[#c5a880] uppercase">
                            Seleccionado
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-white/70 font-sans leading-relaxed">
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Results Card: Right 5 Columns */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#151518] p-6 sm:p-8 border border-[#c5a880]/40 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 arch-grid-pattern opacity-30 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] block mb-1">
                  Diagnóstico Preliminar de Interiorismo
                </span>
                <h4 className="font-editorial text-2xl sm:text-3xl text-[#f4f3ef] font-medium">
                  Tiempos & Estimación
                </h4>
              </div>

              {/* Execution Weeks */}
              <div className="p-4 bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-[#9d7e53]" />
                  <div>
                    <span className="text-[10px] font-mono text-white/40 uppercase block">
                      TIEMPO TOTAL DEL PROYECTO:
                    </span>
                    <span className="text-white font-editorial text-xl">
                      {estimatedWeeks} semanas
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#c5a880]">
                  ~{(estimatedWeeks / 4.2).toFixed(1)} meses
                </span>
              </div>

              {/* Team Size */}
              <div className="p-4 bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-[#9d7e53]" />
                  <div>
                    <span className="text-[10px] font-mono text-white/40 uppercase block">
                      EQUIPO DEDICADO:
                    </span>
                    <span className="text-white font-editorial text-xl">
                      {estimatedCrew} interioristas & ebanistas
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#c5a880]">Fabricación propia</span>
              </div>

              {/* Estimated Investment Range */}
              <div className="p-4 bg-[#9d7e53]/10 border border-[#9d7e53]/30 space-y-1">
                <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-wider block">
                  RANGO ESTIMADO DE INTERIORISMO (MXN):
                </span>
                <div className="font-editorial text-2xl sm:text-3xl text-white font-medium">
                  ${estimatedMinTotal} – ${estimatedMaxTotal}
                </div>
                <p className="text-[10px] font-mono text-white/50 pt-1">
                  Incluye proyecto de diseño 3D, ebanistería a medida, plafones con iluminación indirecta, revestimientos y selección de mobiliario.
                </p>
              </div>

              <div className="text-xs font-sans text-white/60 space-y-1">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#9d7e53]" />
                  <span>Presupuesto cerrado por escrito antes de comenzar.</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-[#9d7e53]" />
                  <span>Un solo interlocutor: cero molestias de obra para ti.</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 mt-6 border-t border-white/10">
              <button
                onClick={handleFinishAndSchedule}
                className="w-full py-4 px-6 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer shadow-lg"
              >
                <span>Agendar Asesoría con estos Datos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
