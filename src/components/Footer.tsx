"use client";
import { ArrowUp, ArrowUpRight } from "lucide-react";
export function Footer({ onOpenScheduler }: { onOpenScheduler: () => void }) {
  return (
    <footer id="contacto" className="studio-footer section-shell">
      <div className="footer-invitation">
        <p className="eyebrow">El siguiente espacio puede ser el tuyo.</p>
        <button onClick={onOpenScheduler}>
          Hagámoslo <em>real.</em>
          <ArrowUpRight />
        </button>
        <p>
          Una casa para desconectar. Una oficina para crecer.
          <br />
          Cuéntanos lo que tienes en mente.
        </p>
        <button className="button button-light" onClick={onOpenScheduler}>
          Empezar una conversación <ArrowUpRight size={18} />
        </button>
      </div>
      <div className="footer-main">
        <a className="wordmark" href="#inicio">
          <span>ATELIER VANDEN</span>
          <small>ARQUITECTURA & INTERIORISMO</small>
        </a>
        <div>
          <p>
            Diseño con intención.
            <br />
            Espacios con identidad.
          </p>
        </div>
        <nav aria-label="Navegación de pie de página">
          <a href="#estudio">El estudio</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#materialoteca">Materiales</a>
          <a href="#estimador">Planea tu proyecto</a>
        </nav>
        <a
          href="#inicio"
          className="circle-arrow"
          aria-label="Volver al inicio"
        >
          <ArrowUp size={20} />
        </a>
      </div>
      <div className="footer-legal">
        <p>© 2026 Atelier Vanden · Concepto de demostración</p>
        <p>
          Portafolio e imágenes de referencia. Datos del estudio por confirmar.
        </p>
      </div>
    </footer>
  );
}
