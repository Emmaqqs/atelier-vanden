"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { tactileAudio } from "@/utils/audio";
import { X, Calendar, Clock, MapPin, User, Mail, Phone, CheckCircle, ArrowRight } from "lucide-react";

interface PreloadData {
  propertyType?: string;
  area?: number;
  intervention?: string;
  estimatedWeeks?: number;
}

interface SchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
  preloadData?: PreloadData | null;
}

export function SchedulerModal({ isOpen, onClose, preloadData }: SchedulerModalProps) {
  const [selectedDate, setSelectedDate] = useState<string>("2026-09-15");
  const [selectedTime, setSelectedTime] = useState<string>("10:00 AM");
  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [propertyAddress, setPropertyAddress] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const availableDates = [
    { date: "2026-09-15", day: "Mar 15", label: "Septiembre" },
    { date: "2026-09-17", day: "Jue 17", label: "Septiembre" },
    { date: "2026-09-21", day: "Lun 21", label: "Septiembre" },
    { date: "2026-09-24", day: "Jue 24", label: "Septiembre" },
    { date: "2026-09-28", day: "Lun 28", label: "Septiembre" },
  ];

  const timeSlots = ["10:00 AM", "12:30 PM", "04:00 PM", "05:30 PM"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    tactileAudio.playMechanicalSnap();
    setSubmitted(true);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#c5a880", "#9d7e53", "#e8e4dc", "#18181b"],
      });
    } catch {
      // Confetti fallback
    }
  };

  const handleClose = () => {
    tactileAudio.playClick();
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 select-none animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#121215] border border-[#c5a880]/60 p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[92vh] text-left">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 text-white/40 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="border-b border-white/10 pb-4 mb-6">
              <span className="text-[10px] font-mono tracking-widest text-[#9d7e53] uppercase">
                Protocolo de Inicio de Obra • Paso 01
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#f4f3ef] font-medium mt-1">
                Agendar Inspección Técnica en Sitio
              </h3>
              <p className="text-xs text-white/60 font-sans mt-1">
                Uno de nuestros arquitectos directores visitará el inmueble con escáner láser y
                equipo de diagnóstico estructural.
              </p>
            </div>

            {/* Preloaded Estimator Pill if available */}
            {preloadData && preloadData.area && (
              <div className="mb-6 p-3 bg-[#9d7e53]/10 border border-[#9d7e53]/30 text-xs font-mono text-[#c5a880] flex flex-wrap items-center justify-between gap-2">
                <span>PARÁMETROS SELECCIONADOS:</span>
                <span className="text-white">
                  {preloadData.propertyType} • {preloadData.area} m² • {preloadData.intervention}
                </span>
                <span className="text-[#c5a880] font-bold">
                  ~{preloadData.estimatedWeeks} semanas
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Date Selection */}
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-white/50 block mb-2">
                  Selecciona Fecha de Visita:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {availableDates.map((item) => (
                    <button
                      type="button"
                      key={item.date}
                      onClick={() => {
                        tactileAudio.playClick();
                        setSelectedDate(item.date);
                      }}
                      className={`p-2.5 border text-center transition-colors cursor-pointer ${
                        selectedDate === item.date
                          ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold"
                          : "bg-white/[0.02] border-white/10 text-white/70 hover:text-white"
                      }`}
                    >
                      <span className="text-xs font-mono block">{item.day}</span>
                      <span className="text-[9px] block opacity-70">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slot Selection */}
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-white/50 block mb-2">
                  Horario de Entrada a Sitio:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => {
                        tactileAudio.playClick();
                        setSelectedTime(slot);
                      }}
                      className={`p-2 border text-center transition-colors text-xs font-mono cursor-pointer ${
                        selectedTime === slot
                          ? "bg-[#c5a880] text-[#0d0d0e] border-[#c5a880] font-semibold"
                          : "bg-white/[0.02] border-white/10 text-white/70 hover:text-white"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Client Info Inputs */}
              <div className="space-y-3 font-mono text-xs">
                <div>
                  <label className="text-[10px] uppercase text-white/50 block mb-1">
                    Nombre Completo del Propietario / Representante:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Arq. / Ing. / Lic. Nombre y Apellido"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-[#18181c] border border-white/10 focus:border-[#c5a880] px-3.5 py-2.5 text-white outline-none rounded-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase text-white/50 block mb-1">
                      Correo Electrónico:
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="nombre@dominio.com"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full bg-[#18181c] border border-white/10 focus:border-[#c5a880] px-3.5 py-2.5 text-white outline-none rounded-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-white/50 block mb-1">
                      Teléfono Directo:
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+52 55 0000 0000"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full bg-[#18181c] border border-white/10 focus:border-[#c5a880] px-3.5 py-2.5 text-white outline-none rounded-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/50 block mb-1">
                    Dirección / Ubicación del Inmueble a Intervenir:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Colonia, Municipio / Alcaldía, Ciudad"
                    value={propertyAddress}
                    onChange={(e) => setPropertyAddress(e.target.value)}
                    className="w-full bg-[#18181c] border border-white/10 focus:border-[#c5a880] px-3.5 py-2.5 text-white outline-none rounded-xs"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#c5a880] hover:bg-[#dfcaa8] text-[#0d0d0e] font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <span>Confirmar y Reservar Inspección</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="py-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#9d7e53]/20 border border-[#c5a880] flex items-center justify-center text-[#c5a880] mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#9d7e53]">
                Protocolo Activado • Folio #VND-2026-982
              </span>
              <h3 className="font-editorial text-3xl text-white font-medium mt-1">
                Inspección Técnica Programada
              </h3>
              <p className="text-xs text-white/70 font-sans max-w-md mx-auto mt-2 leading-relaxed">
                Hemos reservado la cita para el <strong>{selectedDate}</strong> a las{" "}
                <strong>{selectedTime}</strong> en <strong>{propertyAddress || "el sitio"}</strong>.
                Un director de obra se comunicará al <strong>{clientPhone}</strong> para
                coordinar el acceso.
              </p>
            </div>

            <div className="p-4 bg-white/[0.02] border border-white/10 max-w-md mx-auto text-left font-mono text-xs text-white/80 space-y-1">
              <div>• Cliente: {clientName}</div>
              <div>• Correo: {clientEmail}</div>
              <div>• Equipo asignado: Unidad Móvil de Escaneo Topográfico 3D</div>
            </div>

            <button
              onClick={handleClose}
              className="px-8 py-3 bg-[#c5a880] text-[#0d0d0e] font-mono text-xs uppercase tracking-wider font-semibold hover:bg-[#dfcaa8] transition-colors"
            >
              Volver al Sitio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
