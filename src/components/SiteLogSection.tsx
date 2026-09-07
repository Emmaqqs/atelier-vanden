"use client";
import { useState } from "react";
import Image from "next/image";
import { PROCESS_IMAGES } from "@/data/studioData";
import { ArrowUpRight, Check, ArrowRight } from "lucide-react";
const steps = [
  {
    title: "Escuchamos",
    subtitle: "Todo empieza contigo.",
    text: "Antes del primer trazo, entendemos tus rutinas, tus prioridades y lo que esperas del espacio. Visitamos, observamos y hacemos las preguntas que importan.",
    output: [
      "Necesidades y prioridades",
      "Levantamiento del espacio",
      "Alcance inicial",
    ],
  },
  {
    title: "Imaginamos",
    subtitle: "Le damos forma a tu idea.",
    text: "Exploramos la distribución, la luz y las proporciones. Planos y visualizaciones te ayudan a entender las decisiones antes de llevarlas a la obra.",
    output: [
      "Concepto y distribución",
      "Visualizaciones del ambiente",
      "Primera selección de materiales",
    ],
  },
  {
    title: "Afinamos",
    subtitle: "Cada decisión tiene su lugar.",
    text: "Tocamos materiales, contrastamos muestras y resolvemos detalles. Definimos acabados, piezas a medida y un presupuesto que puedas revisar con claridad.",
    output: [
      "Paleta de materiales",
      "Proyecto y detalles de mobiliario",
      "Presupuesto y calendario",
    ],
  },
  {
    title: "Construimos",
    subtitle: "La intención se vuelve materia.",
    text: "Coordinamos a los especialistas y supervisamos la ejecución. Revisamos avances y resolvemos los encuentros entre carpintería, iluminación y acabados.",
    output: [
      "Coordinación de especialistas",
      "Seguimiento de avances",
      "Revisión de acabados",
    ],
  },
  {
    title: "Habitamos",
    subtitle: "Ahora, el espacio es tuyo.",
    text: "Ajustamos la luz, colocamos las últimas piezas y recorremos el resultado contigo. Entregamos las recomendaciones para cuidar el espacio y acompañar su uso.",
    output: [
      "Recorrido de entrega",
      "Revisión de pendientes",
      "Guía de cuidados y seguimiento",
    ],
  },
];
export function SiteLogSection() {
  const [step, setStep] = useState(0);
  const active = steps[step];
  return (
    <section id="bitacora" className="process-section section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">05 — De principio a fin</p>
          <h2>
            Una visión completa.
            <br />
            <em>Un proceso cercano.</em>
          </h2>
        </div>
        <p>
          Sabes qué sigue, qué estamos resolviendo y qué necesitas decidir. Así
          construimos confianza, paso a paso.
        </p>
      </div>
      <div
        className="process-tabs"
        role="group"
        aria-label="Etapas del proyecto"
      >
        {steps.map((item, index) => (
          <button
            key={item.title}
            aria-pressed={step === index}
            onClick={() => setStep(index)}
          >
            <span>0{index + 1}</span>
            <strong>{item.title}</strong>
            <ArrowUpRight size={17} />
          </button>
        ))}
      </div>
      <div className="process-body">
        <div className="process-photo">
          <Image
            key={step}
            src={PROCESS_IMAGES[step].src}
            alt={PROCESS_IMAGES[step].alt}
            style={{ objectPosition: PROCESS_IMAGES[step].position }}
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            className="object-cover"
          />
          <span>0{step + 1} / {active.title.toUpperCase()}</span>
        </div>
        <div key={step} className="process-story" aria-live="polite">
          <span className="process-big-number" aria-hidden="true">
            0{step + 1}
          </span>
          <p className="eyebrow">Etapa {step + 1} de 5</p>
          <h3>{active.subtitle}</h3>
          <p>{active.text}</p>
          <ul>
            {active.output.map((item) => (
              <li key={item}>
                <Check size={16} />
                {item}
              </li>
            ))}
          </ul>
          <button
            className="text-link"
            onClick={() => setStep((step + 1) % steps.length)}
          >
            {step === 4 ? "Volver al comienzo" : "Siguiente etapa"}
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
      <div className="craft-strip">
        <p className="eyebrow">El cuidado está en los detalles</p>
        {[
          "Diseño integral",
          "Carpintería a medida",
          "Iluminación",
          "Coordinación de obra",
        ].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}
