"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { Modal } from "./ui/Modal";
const links = [
  { label: "El estudio", href: "#estudio" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Materiales", href: "#materialoteca" },
  { label: "El proceso", href: "#bitacora" },
];
export function Navbar({ onOpenScheduler }: { onOpenScheduler: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 40);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    links.forEach((link) => {
      const element = document.querySelector(link.href);
      if (element) observer.observe(element);
    });
    return () => {
      window.removeEventListener("scroll", scroll);
      observer.disconnect();
    };
  }, []);
  return (
    <>
      <header className={`main-header ${scrolled ? "is-scrolled" : ""}`}>
        <a
          href="#inicio"
          className="wordmark"
          aria-label="Atelier Vanden, inicio"
        >
          <span>
            ATELIER VANDEN<span className="wordmark-dot">®</span>
          </span>
          <small>ARQUITECTURA & INTERIORISMO</small>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button className="header-contact" onClick={onOpenScheduler}>
          Hablemos de tu proyecto <ArrowUpRight size={17} />
        </button>
        <button
          className="mobile-menu-button icon-button"
          aria-label="Abrir menú"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(true)}
        >
          <Menu />
        </button>
      </header>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Explora el estudio"
        className="navigation-modal"
      >
        <nav id="mobile-navigation" aria-label="Navegación móvil">
          {[
            ...links,
            { label: "Antes y después", href: "#comparador" },
            { label: "Planea tu proyecto", href: "#estimador" },
          ].map((link, i) => (
            <a href={link.href} key={link.href} onClick={() => setOpen(false)}>
              <small>0{i + 1}</small>
              {link.label}
              <ArrowUpRight size={22} />
            </a>
          ))}
        </nav>
        <button
          className="button button-brass"
          onClick={() => {
            setOpen(false);
            onOpenScheduler();
          }}
        >
          Hablemos de tu espacio <ArrowUpRight size={18} />
        </button>
      </Modal>
    </>
  );
}
