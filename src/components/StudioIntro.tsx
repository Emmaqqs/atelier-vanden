"use client";
import { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const services = {
  casa: {
    title: "Una casa que se parece a ti.",
    text: "Tu forma de recibir, descansar y compartir es el punto de partida. Damos sentido a cada rincón con materiales honestos, luz natural y mobiliario a medida.",
    items: [
      "Casas y departamentos",
      "Cocinas, estancias y espacios privados",
      "Mobiliario e iluminación",
    ],
  },
  oficina: {
    title: "Trabajar también puede sentirse bien.",
    text: "Espacios que expresan quién eres y acompañan a tu equipo. Equilibramos concentración, encuentros y comodidad, desde la recepción hasta la última sala de juntas.",
    items: [
      "Oficinas y despachos",
      "Salas de reunión y áreas de colaboración",
      "Acústica, iluminación y mobiliario",
    ],
  },
};
export function StudioIntro({
  onOpenScheduler,
}: {
  onOpenScheduler: () => void;
}) {
  const [service, setService] = useState<"casa" | "oficina">("casa");
  const selected = services[service];
  return (
    <section id="estudio" className="studio-intro section-shell">
      <div className="intro-top">
        <p className="eyebrow">01 — Nuestra manera de ver</p>
        <p className="intro-location">
          ATELIER VANDEN
          <br />
          Arquitectura interior, México
        </p>
      </div>
      <motion.h2
        initial={{ opacity: 0.4, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
      >
        Un buen espacio no solo
        <br className="hidden md:block" /> se ve. <em>Se siente.</em>
      </motion.h2>
      <div className="intro-bottom">
        <div className="intro-statement">
          <p>
            Creemos en los lugares que te invitan a quedarte. En la madera que
            envejece contigo. En la luz que transforma una mañana cualquiera.
          </p>
          <a href="#bitacora" className="text-link">
            Del concepto a la vida real <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="service-selector">
          <div
            className="service-tabs"
            role="group"
            aria-label="Explora nuestros servicios"
          >
            <button
              aria-pressed={service === "casa"}
              onClick={() => setService("casa")}
            >
              Para tu casa <ArrowUpRight size={16} />
            </button>
            <button
              aria-pressed={service === "oficina"}
              onClick={() => setService("oficina")}
            >
              Para tu oficina <ArrowUpRight size={16} />
            </button>
          </div>
          <div key={service} className="service-content" aria-live="polite">
            <h3>{selected.title}</h3>
            <p>{selected.text}</p>
            <ul>
              {selected.items.map((item) => (
                <li key={item}>
                  <ArrowRight size={14} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <button className="text-link" onClick={onOpenScheduler}>
            Cuéntanos lo que imaginas <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
