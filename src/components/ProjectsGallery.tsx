"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Grid2X2,
  GalleryHorizontalEnd,
} from "lucide-react";
import { INTERIOR_PROJECTS, type InteriorProject } from "@/data/studioData";
import { InteriorProjectModal } from "./InteriorProjectModal";
import { useSavedProjects } from "@/hooks/useSavedProjects";

export function ProjectsGallery({
  onOpenScheduler,
}: {
  onOpenScheduler: () => void;
}) {
  const [filter, setFilter] = useState("Todos");
  const [active, setActive] = useState<InteriorProject | null>(null);
  const [rail, setRail] = useState(true);
  const [message, setMessage] = useState("");
  const track = useRef<HTMLDivElement>(null);
  const { saved, toggle } = useSavedProjects();
  const ordered = [
    INTERIOR_PROJECTS[2],
    INTERIOR_PROJECTS[0],
    INTERIOR_PROJECTS[1],
    INTERIOR_PROJECTS[3],
  ];
  const projects = ordered.filter(
    (p) =>
      filter === "Todos" ||
      (filter === "Guardados"
        ? saved.includes(p.id)
        : filter === "Residencial"
          ? p.typology.includes("Residencial")
          : !p.typology.includes("Residencial")),
  );
  return (
    <section id="proyectos" className="projects-section section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">02 — Espacios con intención</p>
          <h2>
            Cada lugar,
            <br />
            <em>una historia.</em>
          </h2>
        </div>
        <p>
          Una selección de ambientes para imaginar cómo quieres vivir y
          trabajar. Guarda los que conecten contigo.
        </p>
      </div>
      <div className="portfolio-toolbar">
        <div
          className="filter-tabs"
          role="group"
          aria-label="Filtrar proyectos"
        >
          {["Todos", "Residencial", "Oficinas", "Guardados"].map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item);
                track.current?.scrollTo({ left: 0 });
              }}
            >
              {item}
              {item === "Guardados" && <span>{saved.length}</span>}
            </button>
          ))}
        </div>
        <div className="portfolio-layout">
          <button
            className="icon-button"
            aria-label="Ver cuadrícula"
            aria-pressed={!rail}
            onClick={() => setRail(false)}
          >
            <Grid2X2 size={17} />
          </button>
          <button
            className="icon-button"
            aria-label="Ver galería horizontal"
            aria-pressed={rail}
            onClick={() => setRail(true)}
          >
            <GalleryHorizontalEnd size={19} />
          </button>
        </div>
      </div>
      <div ref={track} className={rail ? "project-rail" : "project-grid"}>
        <AnimatePresence mode="popLayout">
          {projects.map((project, index) => (
            <motion.article
              layout={!rail}
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="project-card"
            >
              <div className="project-photo">
                <button
                  className="project-open"
                  aria-label={`Explorar ${project.title}`}
                  onClick={() => setActive(project)}
                >
                  <Image
                    src={project.images[0]}
                    alt={`Interior de referencia para ${project.title}`}
                    fill
                    sizes={
                      rail
                        ? "(max-width: 760px) 85vw, 55vw"
                        : "(max-width: 760px) 100vw, 50vw"
                    }
                    className="object-cover"
                  />
                  <span className="project-explore">
                    Explorar el espacio <ArrowUpRight size={18} />
                  </span>
                </button>
                <span className="project-number">
                  0{ordered.indexOf(project) + 1}
                </span>
                <button
                  className="save-project icon-button"
                  aria-label={`${saved.includes(project.id) ? "Quitar" : "Guardar"} ${project.title}`}
                  aria-pressed={saved.includes(project.id)}
                  onClick={() => {
                    const wasSaved = saved.includes(project.id);
                    setMessage(
                      toggle(project.id)
                        ? `${project.title}: ${wasSaved ? "eliminado de" : "añadido a"} tus guardados.`
                        : "Tu navegador no permite guardar preferencias.",
                    );
                  }}
                >
                  <Bookmark
                    size={19}
                    fill={saved.includes(project.id) ? "currentColor" : "none"}
                  />
                </button>
              </div>
              <div className="project-caption">
                <div>
                  <p className="eyebrow">
                    {project.typology.includes("Residencial")
                      ? "Residencial"
                      : "Oficinas"}{" "}
                    <span> / {project.area}</span>
                  </p>
                  <button onClick={() => setActive(project)}>
                    <h3>{project.title}</h3>
                  </button>
                  <p>{project.location}</p>
                </div>
                <button
                  className="circle-arrow"
                  aria-label={`Ver detalles de ${project.title}`}
                  onClick={() => setActive(project)}
                >
                  <ArrowUpRight size={23} />
                </button>
              </div>
              {index === 0 && (
                <span className="sr-only">Proyecto destacado</span>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      {projects.length === 0 && (
        <div className="empty-projects">
          <Bookmark size={28} />
          <h3>Tu próxima inspiración empieza aquí.</h3>
          <p>
            Usa el marcador de cada proyecto para reunir tus favoritos en este
            navegador.
          </p>
          <button className="text-link" onClick={() => setFilter("Todos")}>
            Explorar todos los proyectos <ArrowRight size={17} />
          </button>
        </div>
      )}
      <div className="portfolio-bottom">
        <p>Selección conceptual · Imágenes de referencia para esta demo.</p>
        {rail && (
          <div>
            <button
              className="icon-button"
              aria-label="Proyectos anteriores"
              onClick={() =>
                track.current?.scrollBy({
                  left: -(track.current.clientWidth * 0.75),
                  behavior: "smooth",
                })
              }
            >
              <ArrowLeft size={20} />
            </button>
            <button
              className="icon-button"
              aria-label="Siguientes proyectos"
              onClick={() =>
                track.current?.scrollBy({
                  left: track.current.clientWidth * 0.75,
                  behavior: "smooth",
                })
              }
            >
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
      <p className="sr-only" role="status">
        {message}
      </p>
      <InteriorProjectModal
        key={active?.id || "closed"}
        project={active}
        onClose={() => setActive(null)}
        onOpenScheduler={() => {
          setActive(null);
          onOpenScheduler();
        }}
      />
    </section>
  );
}
