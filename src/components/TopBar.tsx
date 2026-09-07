"use client";
import { useEffect, useState } from "react";
import { Eye, Volume2, VolumeX, X } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import { tactileAudio } from "@/utils/audio";
import { useViewMode } from "@/context/ViewModeContext";
export function TopBar() {
  const { mode, toggleMode } = useViewMode();
  const { scrollYProgress } = useScroll();
  const [sound, setSound] = useState(false);
  const [immersed, setImmersed] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("lights-out", immersed);
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setImmersed(false);
    };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.classList.remove("lights-out");
      window.removeEventListener("keydown", escape);
    };
  }, [immersed]);
  return (
    <>
      <motion.div
        className="reading-progress"
        style={{ scaleX: scrollYProgress }}
      />
      <aside
        className="experience-tools"
        aria-label="Preferencias de visualización"
      >
        <button aria-pressed={mode === "tecnico"} onClick={toggleMode}>
          {mode === "tecnico" ? "Vista técnica" : "Vista esencial"}
        </button>
        <span />
        <button
          className="icon-button"
          aria-label={sound ? "Desactivar sonido" : "Activar sonido"}
          aria-pressed={sound}
          onClick={() => {
            tactileAudio.isSoundEnabled = !sound;
            setSound(!sound);
            if (!sound) tactileAudio.playClick();
          }}
        >
          {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
        <button
          className="icon-button"
          aria-label={
            immersed ? "Salir de inmersión" : "Activar vista de inmersión"
          }
          aria-pressed={immersed}
          onClick={() => setImmersed(!immersed)}
        >
          {immersed ? <X size={16} /> : <Eye size={16} />}
        </button>
      </aside>
    </>
  );
}
