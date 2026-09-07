"use client";

import React, { useState } from "react";
import { tactileAudio } from "@/utils/audio";
import { Calculator, ArrowRight, Clock, Users, ShieldCheck, Sparkles, Building, Home, Store } from "lucide-react";

interface EstimatorWizardProps {
  onScheduleWithData: (data: {
    propertyType: string;
    area: number;
    intervention: string;
    estimatedWeeks: number;
  }) => void;
}

export function EstimatorWizard({ onScheduleWithData }: EstimatorWizardProps) {
  const [propertyType, setPropertyType] = useState<string>("departamento");
  const [area, setArea] = useState<number>(240); // m2
  const [intervention, setIntervention] = useState<string>("reforma_integral");

  const propertyTypes = [
    { id: "departamento", label: "Departamento / Penthouse", icon: Building },
    { id: "casa", label: "Casa Unifamiliar / Villa", icon: Home },
    { id: "comercial", label: "Galería / Espacio Comercial", icon: Store },
  ];

  const interventions = [
    {
      id: "interiorismo",
      label: "Interiorismo Táctil & Acabados",
      desc: "Revestimientos de microcemento, lambrines de nogal, iluminación rasante y carpintería a medida sin alteración estructural.",
      multiplier: 1.0,
      weeksFactor: 0.08,
      costMin: 18000,
      costMax: 26000,
    },
    {
      id: "reforma_integral",
      label: "Reforma Integral (Albañilería + MEP)",
      desc: "Demolición selectiva, renovación total de tuberías, cableado estructurado, domótica, nivelación de pisos y carpinterías integradas.",
      multiplier: 1.45,
      weeksFactor: 0.12,
      costMin: 28000,
      costMax: 42000,
    },
    {
      id: "obra_nueva",
      label: "Obra Nueva / Llave en Mano Completa",
      desc: "Desde cimentación, estructura de concreto aparente o acero, cerramientos, instalaciones completas hasta entrega llave en mano.",
      multiplier: 2.1,
      weeksFactor: 0.18,
      costMin: 45000,
      costMax: 68000,
    },
  ];

  const selectedInterventionObj =
    interventions.find((i) => i.id === intervention) || interventions[1];

  // Parametric calculations
  const estimatedWeeks = Math.max(
    12,
    Math.round(area * selectedInterventionObj.weeksFactor + 6)
  );
  const estimatedCrew = Math.max(
    6,
    Math.round((area / 40) * (selectedInterventionObj.multiplier * 0.85))
  );

  const estimatedMinTotal = (area * selectedInterventionObj.costMin).toLocaleString("es-MX");
  const estimatedMaxTotal = (area * selectedInterventionObj.costMax).toLocaleString("es-MX");

  const handleAreaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setArea(val);
    if (val % 50 === 0) {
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
              <span>Módulo 05 / Herramienta de Planificación Paramétrica</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#f4f3ef] font-normal tracking-tight">
              Calculador de Estimación de Obra
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#e8e4dc]/70 font-sans leading-relaxed">
            Obtén una previsión preliminar basada en nuestra base de datos de rendimiento de cuadrilla
            y costos de construcción real llave en mano.
          </p>
        </div>

        {/* 3-Step Wizard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Controls: Left 7 Columns */}
          <div className="lg:col-span-7 space-y-8 bg-[#121214] p-6 sm:p-8 border border-white/10">
            {/* Step 1: Property Typology */}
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
                  <span>Superficie de Intervención</span>
                </div>
                <div className="font-editorial text-2xl text-[#c5a880] font-medium">
                  {area} <span className="text-sm font-mono text-white/50">m² útiles</span>
                </div>
              </div>

              <input
                type="range"
                min={80}
                max={1200}
                step={20}
                value={area}
                onChange={handleAreaChange}
                className="temp-slider w-full cursor-pointer"
              />

              <div className="flex justify-between text-[10px] font-mono text-white/40 mt-2">
                <span>80 m² (Loft / Apartamento)</span>
                <span>400 m² (Penthouse)</span>
                <span>1,200 m² (Residencia Grande)</span>
              </div>
            </div>

            {/* Step 3: Scope of Intervention */}
            <div>
              <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] mb-3">
                <span className="w-5 h-5 rounded-full bg-[#9d7e53]/20 flex items-center justify-center text-[#c5a880] text-[9px] font-bold">
                  03
                </span>
                <span>Nivel de Intervención</span>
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
            {/* Background CAD grid */}
            <div className="absolute inset-0 arch-grid-pattern opacity-30 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53] block mb-1">
                  Diagnóstico Preliminar de Ejecución
                </span>
                <h4 className="font-editorial text-2xl sm:text-3xl text-[#f4f3ef] font-medium">
                  Parámetros Estimados
                </h4>
              </div>

              {/* Execution Weeks */}
              <div className="p-4 bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-[#9d7e53]" />
                  <div>
                    <span className="text-[10px] font-mono text-white/40 uppercase block">
                      TIEMPO DE OBRA ESTIMADO:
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

              {/* Crew Size */}
              <div className="p-4 bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-[#9d7e53]" />
                  <div>
                    <span className="text-[10px] font-mono text-white/40 uppercase block">
                      CUADRILLA SIMULTÁNEA:
                    </span>
                    <span className="text-white font-editorial text-xl">
                      {estimatedCrew} especialistas
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#c5a880]">In-situ permanente</span>
              </div>

              {/* Estimated Parametric Investment */}
              <div className="p-4 bg-[#9d7e53]/10 border border-[#9d7e53]/30 space-y-1">
                <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-wider block">
                  RANGO DE INVERSIÓN ESTIMADO (MXN):
                </span>
                <div className="font-editorial text-2xl sm:text-3xl text-white font-medium">
                  ${estimatedMinTotal} – ${estimatedMaxTotal}
                </div>
                <p className="text-[10px] font-mono text-white/50 pt-1">
                  Incluye honorarios arquitectónicos ejecutivos, cuadrilla calificada, suministros y
                  supervisión técnica DRO.
                </p>
              </div>

              <div className="text-xs font-sans text-white/60 space-y-1">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#9d7e53]" />
                  <span>Catálogo de conceptos a precio alzado cerrado.</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-[#9d7e53]" />
                  <span>Supervisión directa 1:1 por directores socios.</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 mt-6 border-t border-white/10">
              <button
                onClick={handleFinishAndSchedule}
                className="w-full py-4 px-6 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer shadow-lg"
              >
                <span>Agendar Inspección con estos Datos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
