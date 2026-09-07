"use client";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown } from "lucide-react";
const chapters = [
  { id: "inicio", label: "Bienvenido" }, { id: "estudio", label: "El estudio" },
  { id: "proyectos", label: "Proyectos" }, { id: "materialoteca", label: "Materiales" },
  { id: "comparador", label: "Comparar" }, { id: "bitacora", label: "El proceso" },
  { id: "estimador", label: "Tu proyecto" }, { id: "manifiesto", label: "Tus dudas" },
  { id: "contacto", label: "Hablemos" },
];
export function ChapterNav() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => { frame = 0; let current = 0; chapters.forEach((chapter, index) => { const rect = document.getElementById(chapter.id)?.getBoundingClientRect(); if (rect && rect.top <= Math.max(140, window.innerHeight * .3)) current = index; }); if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) current = chapters.length - 1; setActive(current); };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update(); window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  const next = active === chapters.length - 1 ? 0 : active + 1;
  return <nav className="chapter-nav" aria-label="Recorrido por apartados"><a className="chapter-back icon-button" href={`#${chapters[Math.max(0, active - 1)].id}`} aria-label={active ? `Volver a ${chapters[active - 1].label}` : "Volver al inicio"}><ArrowUp size={17} /></a><div className="chapter-picker"><span aria-hidden="true">{String(active + 1).padStart(2,"0")} <small>/ 09</small></span><label className="sr-only" htmlFor="chapter-select">Ir a un apartado</label><select id="chapter-select" value={chapters[active].id} onChange={e => document.getElementById(e.target.value)?.scrollIntoView({ behavior: "smooth", block: "start" })}>{chapters.map(chapter => <option key={chapter.id} value={chapter.id}>{chapter.label}</option>)}</select><ChevronDown size={13} /></div><a className="chapter-next" href={`#${chapters[next].id}`} aria-label={`${active === chapters.length - 1 ? "Volver" : "Seguir"}: ${chapters[next].label}`}><span>{active === chapters.length - 1 ? "Inicio" : "Seguir"}</span>{active === chapters.length - 1 ? <ArrowUp size={17} /> : <ArrowDown size={17} />}</a></nav>;
}
