"use client";
import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero({ onOpenScheduler }: { onOpenScheduler: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);
  return (
    <section id="inicio" ref={ref} className="editorial-hero">
      <motion.div className="hero-image" style={{ scale: reduce ? 1 : scale }}>
        <Image
          src="/images/residence-open.jpg"
          alt="Estancia abierta con sofás de tonos naturales, madera y luz de un ventanal"
          fill
          sizes="100vw"
          priority
          className="object-cover"
          
        />
      </motion.div>
      <div className="hero-shade" />
      <div className="hero-side-note" aria-hidden="true">
        ARQUITECTURA INTERIOR · MÉXICO
      </div>
      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Espacios para vivir. Lugares para ser.
        </motion.p>
        <h1>
          <span className="hero-line">
            <motion.span
              initial={{ y: reduce ? 0 : "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              El espacio cambia.
            </motion.span>
          </span>
          <span className="hero-line">
            <motion.em
              initial={{ y: reduce ? 0 : "105%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1.1,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              Tu vida también.
            </motion.em>
          </span>
        </h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          <p className="hero-description">
            Diseñamos casas y oficinas alrededor de ti.
            <br className="hidden sm:block" /> De la primera idea al último
            detalle.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#proyectos">
              Explorar proyectos <ArrowUpRight size={18} />
            </a>
            <button className="text-link" onClick={onOpenScheduler}>
              Hablemos de tu espacio <ArrowUpRight size={17} />
            </button>
          </div>
        </motion.div>
      </div>
      <div className="hero-bottom">
        <a href="#estudio" className="hero-scroll">
          <span className="circle-arrow">
            <ArrowDown size={18} />
          </span>
          <span>
            Una forma de habitar
            <br />
            <small>Conoce el estudio</small>
          </span>
        </a>
        <a href="#proyectos" className="hero-project-note">
          <span>01 / SELECCIÓN RESIDENCIAL</span>
          <span>
            La calma, hecha espacio <ArrowUpRight size={16} />
          </span>
        </a>
      </div>
    </section>
  );
}
