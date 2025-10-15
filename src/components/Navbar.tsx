// Navbar.tsx
import React from "react";
import Brand from "./Brand";

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#f9d5e5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#inicio" className="shrink-0">
          <Brand />
        </a>
        <nav className="hidden sm:flex items-center gap-6 text-[#2e2e2e]">
          <a href="#servicios" className="hover:text-[#e07a9a]">Servicios</a>
          <a href="#galeria" className="hover:text-[#e07a9a]">Galería</a>
          <a href="#nosotros" className="hover:text-[#e07a9a]">Nosotros</a>
          <a href="#testimonios" className="hover:text-[#e07a9a]">Testimonios</a>
          <a href="#contacto" className="hover:text-[#e07a9a]">Contacto</a>
        </nav>
      </div>
    </header>
  );
}
