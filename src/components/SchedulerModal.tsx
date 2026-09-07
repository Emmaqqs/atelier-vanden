"use client";
import { useState } from "react";
import { ArrowRight, Check, Download } from "lucide-react";
import { Modal } from "./ui/Modal";
import { type ProjectBrief } from "./EstimatorWizard";
import { nextWorkingDates, downloadText } from "@/utils/projectPlanning";

export function SchedulerModal({
  isOpen,
  onClose,
  preloadData,
}: {
  isOpen: boolean;
  onClose: () => void;
  preloadData?: ProjectBrief | null;
}) {
  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title="Hablemos de tu espacio."
      className="scheduler-modal"
    >
      <ConsultationForm preloadData={preloadData} onClose={onClose} />
    </Modal>
  );
}
function ConsultationForm({
  preloadData,
  onClose,
}: {
  preloadData?: ProjectBrief | null;
  onClose: () => void;
}) {
  const [dates] = useState(() => nextWorkingDates(new Date()));
  const [date, setDate] = useState(dates[0].value);
  const [time, setTime] = useState("10:00");
  const [place, setPlace] = useState("Videollamada");
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const dateLabel = dates.find((item) => item.value === date)?.label;
  const content = `ATELIER VANDEN · SOLICITUD DE EJEMPLO\n\nNombre: ${name.trim()}\nCorreo: ${email}\nFecha preferida: ${dateLabel}, ${time} (hora de Ciudad de México)\nModalidad: ${place}\n${preloadData ? `Espacio: ${preloadData.propertyType || "Por definir"}\nSuperficie: ${preloadData.area ? `${preloadData.area} m²` : "Por definir"}\nAlcance: ${preloadData.intervention || "Por definir"}\n` : ""}Ideas: ${notes}\n\nDemo: no se ha enviado esta solicitud ni reservado una cita.`;
  if (submitted)
    return (
      <div className="consultation-success">
        <span className="success-mark">
          <Check size={30} />
        </span>
        <p className="eyebrow">Tu idea ya tiene un comienzo</p>
        <h3>Todo listo, {name.trim().split(" ")[0]}.</h3>
        <p>
          Preparaste una solicitud para el{" "}
          <strong>
            {dateLabel}, a las {time}
          </strong>
          , por {place.toLowerCase()}.
        </p>
        <p className="demo-note">
          Esta es una demostración: no se ha enviado información ni reservado
          una cita. Puedes descargar tu resumen para conservarlo.
        </p>
        <button
          className="button button-brass"
          onClick={() => downloadText("solicitud-vanden.txt", content)}
        >
          <Download size={17} />
          Descargar mi resumen
        </button>
        <button className="text-link" onClick={onClose}>
          Seguir explorando <ArrowRight size={17} />
        </button>
      </div>
    );
  return (
    <form
      className="consultation-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (name.trim()) setSubmitted(true);
      }}
    >
      <p>
        Una primera conversación para conocer cómo vives, cómo trabajas y qué te
        gustaría cambiar.
      </p>
      <p className="demo-note">
        Vista previa de la solicitud. Tus datos no se envían.
      </p>
      {preloadData && (
        <div className="brief-preview">
          <span className="eyebrow">Lo que tienes en mente</span>
          <p>
            {preloadData.propertyType}
            {preloadData.area ? ` · ${preloadData.area} m²` : ""}
          </p>
          <small>{preloadData.intervention}</small>
        </div>
      )}
      <fieldset>
        <legend>¿Cómo prefieres conversar?</legend>
        <div className="choice-row">
          {["Videollamada", "Visita a mi espacio"].map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={place === item}
              onClick={() => setPlace(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="form-grid">
        <label>
          Fecha preferida
          <select value={date} onChange={(e) => setDate(e.target.value)}>
            {dates.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Hora · Ciudad de México
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            {["10:00", "12:00", "16:00", "18:00"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          Tu nombre
          <input
            required
            autoComplete="name"
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="¿Cómo te llamas?"
            pattern=".*\S.*"
          />
        </label>
        <label>
          Correo electrónico
          <input
            required
            type="email"
            autoComplete="email"
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.com"
          />
        </label>
      </div>
      <label>
        ¿Qué imaginas para tu espacio? <span>(opcional)</span>
        <textarea
          rows={3}
          maxLength={1500}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tipo de espacio, ubicación, ideas o lo que te gustaría mejorar…"
        />
      </label>
      <button className="button button-brass" type="submit">
        Preparar mi solicitud <ArrowRight size={18} />
      </button>
      <p className="form-footnote">
        Sin compromiso. La fecha y el alcance se confirmarían personalmente con
        el estudio.
      </p>
    </form>
  );
}
