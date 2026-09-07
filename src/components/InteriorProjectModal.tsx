"use client";
import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";
import { type InteriorProject } from "@/data/studioData";
import { useViewMode } from "@/context/ViewModeContext";
import { Modal } from "./ui/Modal";

export function InteriorProjectModal({
  project,
  onClose,
  onOpenScheduler,
}: {
  project: InteriorProject | null;
  onClose: () => void;
  onOpenScheduler: () => void;
}) {
  const { mode } = useViewMode();
  const [tab, setTab] = useState("galeria");
  const [photo, setPhoto] = useState(0);
  const shift = (direction: number) => {
    if (project)
      setPhoto(
        (current) =>
          (current + direction + project.images.length) % project.images.length,
      );
  };
  return (
    <Modal
      open={!!project}
      onClose={onClose}
      title={project?.title || "Proyecto"}
      className="project-modal"
    >
      {project && (
        <>
          <div className="project-facts">
            <span>{project.location}</span>
            <span>{project.area}</span>
            <span>{project.duration} · Referencia</span>
          </div>
          <div
            className="filter-tabs modal-tabs"
            role="group"
            aria-label="Contenido del proyecto"
          >
            {[
              { id: "galeria", label: "Fotografías" },
              { id: "concepto", label: "Concepto y paleta" },
              { id: "muebles", label: "Mobiliario" },
            ].map((item) => (
              <button
                key={item.id}
                aria-pressed={tab === item.id}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          {tab === "galeria" && (
            <div className="project-gallery">
              <div
                className="modal-project-photo"
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    shift(-1);
                  }
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    shift(1);
                  }
                }}
                tabIndex={0}
                role="region"
                aria-label="Galería; usa las flechas izquierda y derecha"
              >
                <Image
                  key={photo}
                  src={project.images[photo]}
                  alt={`${project.title}, referencia ${photo + 1}`}
                  fill
                  sizes="(max-width: 760px) 90vw, 1000px"
                  className="object-cover"
                />
                <div className="photo-controls">
                  <button
                    className="icon-button"
                    aria-label="Foto anterior"
                    onClick={() => shift(-1)}
                  >
                    <ChevronLeft />
                  </button>
                  <span aria-live="polite">
                    {photo + 1} / {project.images.length}
                  </span>
                  <button
                    className="icon-button"
                    aria-label="Foto siguiente"
                    onClick={() => shift(1)}
                  >
                    <ChevronRight />
                  </button>
                </div>
              </div>
              <p>{project.subtitle}</p>
            </div>
          )}
          <div
            className={tab === "concepto" ? "project-concept" : "print-only"}
          >
            <p className="project-story">
              {mode === "habitable" ? project.buyerStory : project.techOverview}
            </p>
            <div className="palette">
              {project.colorPalette.map((color) => (
                <div key={color.hex}>
                  <span style={{ background: color.hex }} />
                  <p>{color.name}</p>
                  <small>{color.hex}</small>
                </div>
              ))}
            </div>
            <h3>Materiales que dan carácter</h3>
            <ul className="material-list">
              {project.materialsUsed.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={tab === "muebles" ? "furniture-list" : "print-only"}>
            {project.keyFurniturePieces.map((item, index) => (
              <div key={item.piece}>
                <span className="eyebrow">0{index + 1}</span>
                <h3>{item.piece}</h3>
                <p>{item.material}</p>
                <small>{item.dimension}</small>
              </div>
            ))}
          </div>
          <div className="modal-footer">
            <p>Proyecto conceptual e imágenes de referencia.</p>
            <button className="text-link" onClick={() => window.print()}>
              <Download size={17} /> Imprimir dossier / PDF
            </button>
            <button className="button button-brass" onClick={onOpenScheduler}>
              Quiero un espacio así <ArrowUpRight size={17} />
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}
