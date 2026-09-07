"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const [cursorText, setCursorText] = useState<string>("");
  const [cursorVariant, setCursorVariant] = useState<"default" | "hover" | "action">("default");
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only run on desktop
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorAttr = target.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (cursorAttr) {
        setCursorText(cursorAttr);
        setCursorVariant("action");
      } else if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.getAttribute("role") === "button"
      ) {
        setCursorText("");
        setCursorVariant("hover");
      } else {
        setCursorText("");
        setCursorVariant("default");
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-9999 overflow-hidden hidden md:block">
      {/* Outer follow circle */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
        }}
        animate={{
          scale: cursorVariant === "action" ? 1 : cursorVariant === "hover" ? 1.5 : 1,
          width: cursorText ? "auto" : cursorVariant === "hover" ? 48 : 28,
          height: cursorVariant === "hover" ? 48 : 28,
        }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-colors duration-200 ${
          cursorVariant === "action"
            ? "bg-[#9d7e53] text-[#0d0d0e] px-3.5 py-1.5 shadow-lg border border-[#c5a880]/30"
            : cursorVariant === "hover"
            ? "border border-[#c5a880] bg-[#c5a880]/10 backdrop-blur-xs"
            : "border border-[#e8e4dc]/30 bg-transparent"
        }`}
      >
        {cursorText && (
          <span className="text-[10px] font-mono tracking-widest uppercase font-semibold whitespace-nowrap">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Center point dot */}
      {cursorVariant !== "action" && (
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
          }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#9d7e53]"
        />
      )}
    </div>
  );
}
