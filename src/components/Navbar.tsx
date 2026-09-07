"use client";

import React, { useState, useEffect } from "react";
import { tactileAudio } from "@/utils/audio";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenScheduler: () => void;
}

export function Navbar({ onOpenScheduler }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "01. Filosofía", href: "#manifiesto" },
    { label: "02. Materialoteca", href: "#materialoteca" },
    { label: "03. Antes / Después", href: "#comparador" },
    { label: "04. Proyectos", href: "#proyectos" },
    { label: "05. Proceso de Diseño", href: "#bitacora" },
    { label: "06. Calculador", href: "#estimador" },
  ];

  const handleNavClick = (href: string) => {
    tactileAudio.playClick(1300);
    setMobileMenuOpen(false);
    const elem = document.querySelector(href);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed left-0 right-0 z-40 transition-all duration-500 lights-dimmable ${
          isScrolled
            ? "top-12 px-4 md:px-8 py-2 max-w-6xl mx-auto"
            : "top-10 px-4 md:px-8 py-4 w-full"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            isScrolled
              ? "bg-[#131315]/90 backdrop-blur-md border border-white/10 px-5 py-3 rounded-full shadow-2xl shadow-black/60"
              : "bg-transparent border-b border-white/[0.06] pb-4"
          }`}
        >
          {/* Brand Logo & Editorial Monogram */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              tactileAudio.playMechanicalSnap();
            }}
            className="group flex items-center space-x-3 cursor-pointer"
          >
            <div className="w-7 h-7 border border-[#9d7e53] flex items-center justify-center text-[#c5a880] font-mono text-xs font-bold transition-transform group-hover:scale-105">
              V
            </div>
            <div className="flex flex-col text-left">
              <span className="font-editorial text-lg tracking-wider text-[#f4f3ef] leading-tight font-medium group-hover:text-[#c5a880] transition-colors">
                ATELIER VANDEN
              </span>
              <span className="text-[9px] font-mono tracking-widest text-[#e8e4dc]/50 uppercase">
                Interiorismo & Mobiliario a Medida
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-6 text-[12px] font-mono tracking-wider">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="text-[#e8e4dc]/70 hover:text-[#c5a880] transition-colors py-1 relative group cursor-pointer"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-px bg-[#c5a880] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Right Action: Direct Consultation CTA */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={() => {
                tactileAudio.playMechanicalSnap();
                onOpenScheduler();
              }}
              className="relative inline-flex items-center space-x-2 text-[11px] font-mono tracking-widest uppercase px-4 py-2 border border-[#9d7e53]/60 hover:border-[#c5a880] bg-[#9d7e53]/10 hover:bg-[#9d7e53]/20 text-[#e8e4dc] transition-all duration-300 rounded-xs cursor-pointer group"
            >
              <span>Agendar Asesoría</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#c5a880] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden p-2 text-[#e8e4dc]/80 hover:text-white"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-35 bg-[#0d0d0e]/98 backdrop-blur-xl flex flex-col justify-center px-8 lg:hidden animate-fadeIn text-left">
          <div className="flex flex-col space-y-6">
            <div className="text-[11px] font-mono tracking-widest text-[#9d7e53] uppercase border-b border-white/10 pb-3">
              Directorio de Secciones
            </div>
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="text-left font-editorial text-2xl text-[#f4f3ef] hover:text-[#c5a880] transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-8">
              <button
                onClick={() => {
                  tactileAudio.playMechanicalSnap();
                  setMobileMenuOpen(false);
                  onOpenScheduler();
                }}
                className="w-full py-4 text-center text-xs font-mono tracking-widest uppercase bg-[#9d7e53] text-[#0d0d0e] font-semibold"
              >
                Agendar Asesoría de Interiorismo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
