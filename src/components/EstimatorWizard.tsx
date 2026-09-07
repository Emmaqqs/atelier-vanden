"use client";
import { useState } from "react";
import { ArrowUpRight, Building2, Home, Check, Download } from "lucide-react";
import {
  estimateProject,
  interventions,
  downloadText,
} from "@/utils/projectPlanning";

export interface ProjectBrief {
  propertyType?: string;
  area?: number;
  intervention?: string;
  estimatedWeeks?: number;
}
export function EstimatorWizard({
  onScheduleWithData,
}: {
  onScheduleWithData: (data: ProjectBrief) => void;
}) {
  const [step, setStep] = useState(0);
  const [property, setProperty] = useState("Casa / departamento");
  const [area, setArea] = useState(180);
  const [areaDraft, setAreaDraft] = useState("180");
  const [intervention, setIntervention] = useState("integral");
  const result = estimateProject(area, intervention);
  const money = (value: number) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      maximumFractionDigits: 0,
    }).format(value);
  const brief = {
    propertyType: property,
    area,
    intervention: result.intervention.label,
    estimatedWeeks: result.weeks,
  };
  return (
    <section id="estimador" className="planner-section section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">06 — Tu siguiente capítulo</p>
          <h2>
            Las grandes ideas
            <br />
            <em>empiezan aquí.</em>
          </h2>
        </div>
        <p>
          Explora el alcance de tu proyecto. Tres decisiones para empezar una
          conversación con más claridad.
        </p>
      </div>
      <div className="planning-steps" role="group" aria-label="Pasos del planificador">{["Espacio", "Superficie", "Alcance", "Resumen"].map((label, index) => <button key={label} aria-pressed={step === index} onClick={() => setStep(index)}><span>0{index + 1}</span>{label}</button>)}</div>
      <div className="planner-grid" data-step={step}>
        <div className="planner-inputs">
          <fieldset hidden={step !== 0}>
            <legend>
              <span>01</span> ¿Qué espacio tienes en mente?
            </legend>
            <div className="property-options">
              {[
                { name: "Casa / departamento", icon: Home },
                { name: "Oficina / despacho", icon: Building2 },
              ].map(({ name, icon: Icon }) => (
                <button
                  key={name}
                  aria-pressed={property === name}
                  onClick={() => setProperty(name)}
                >
                  <Icon size={23} />
                  <span>{name}</span>
                  {property === name && <Check size={17} />}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset hidden={step !== 1}>
            <legend>
              <span>02</span> ¿Cuánto espacio quieres transformar?
            </legend>
            <div className="area-value">
              <label htmlFor="area-number">Superficie aproximada</label>
              <div>
                <input
                  id="area-number"
                  type="number"
                  min={40}
                  max={1000}
                  step={10}
                  value={areaDraft}
                  onChange={(e) => {
                    setAreaDraft(e.target.value);
                    const value = e.target.valueAsNumber;
                    if (Number.isFinite(value) && value >= 40 && value <= 1000)
                      setArea(value);
                  }}
                  onBlur={() => {
                    const value = estimateProject(
                      Number(areaDraft),
                      intervention,
                    ).area;
                    setArea(value);
                    setAreaDraft(String(value));
                  }}
                />
                <span>m²</span>
              </div>
            </div>
            <input
              id="area-range"
              aria-label="Superficie a transformar en metros cuadrados"
              type="range"
              min={40}
              max={1000}
              step={10}
              value={area}
              onChange={(e) => {
                setArea(Number(e.target.value));
                setAreaDraft(e.target.value);
              }}
            />
            <div className="range-labels">
              <span>40 m²</span>
              <span>1,000 m²</span>
            </div>
          </fieldset>
          <fieldset hidden={step !== 2}>
            <legend>
              <span>03</span> ¿Qué tan grande es el cambio?
            </legend>
            <div className="scope-options">
              {interventions.map((item) => (
                <button
                  key={item.id}
                  aria-pressed={intervention === item.id}
                  onClick={() => setIntervention(item.id)}
                >
                  <span className="radio-mark">
                    {intervention === item.id && <span />}
                  </span>
                  <span>
                    <strong>{item.label}</strong>
                    <small>{item.description}</small>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
          <div className="planning-controls"><button className="text-link" disabled={step === 0} onClick={() => setStep(Math.max(0, step - 1))}>Anterior</button><span>{step < 3 ? `Paso ${step + 1} de 3` : "Resumen"}</span><button className="button button-brass" onClick={() => setStep(Math.min(3, step + 1))}>{step === 2 ? "Ver mi resumen" : "Continuar"}<ArrowUpRight size={16} /></button></div>
        </div>
        <aside className="planner-result" aria-label="Resumen de tu proyecto">
          <p className="eyebrow">Tu proyecto, a primera vista</p>
          <h3>Tu proyecto, en perspectiva.</h3>
          <div
            className="estimate-values"
            aria-live="polite"
            aria-atomic="true"
          >
            <p>
              {property} <span>{area} m²</span>
            </p>
            <div>
              <small>Tiempo orientativo</small>
              <strong>
                {result.weeks}–{result.maxWeeks}
                <em> semanas</em>
              </strong>
            </div>
            <div>
              <small>Inversión de ejemplo · MXN</small>
              <p className="estimate-money">
                {money(result.minCost)} — {money(result.maxCost)}
              </p>
            </div>
          </div>
<p className="estimate-disclaimer">Ejemplo orientativo. El alcance y la visita al inmueble definen una cotización real.</p>
          <button
            className="button button-brass"
            onClick={() => onScheduleWithData(brief)}
          >
            Conversar sobre este proyecto <ArrowUpRight size={18} />
          </button>
          <button
            className="text-link"
            onClick={() =>
              downloadText(
                "mi-proyecto-vanden.txt",
                `ATELIER VANDEN · BRIEF DE PROYECTO\n\nEspacio: ${property}\nSuperficie: ${area} m²\nAlcance: ${result.intervention.label}\nTiempo ilustrativo: ${result.weeks}–${result.maxWeeks} semanas\nInversión ilustrativa: ${money(result.minCost)} – ${money(result.maxCost)} MXN\n\nDemo. No es una cotización ni una reserva.`,
              )
            }
          >
            <Download size={16} />
            Guardar resumen
          </button>
        </aside>
      </div>
    </section>
  );
}
