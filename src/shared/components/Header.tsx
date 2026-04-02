"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Inicio", href: "#home", active: true },
    { name: "Identidad", href: "#who" },
    { name: "Educación", href: "#studies" },
    { name: "Arsenal", href: "#tech" },
    { name: "Experiencia", href: "#experience" },
    { name: "Portafolio", href: "#portfolio" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-md">
      <div className="flex justify-between items-center max-w-[1440px] mx-auto px-8 py-6">
        <div className="text-xl font-black text-[#ffffff] tracking-tighter font-headline">
          Hernán David Velásquez Meriño
        </div>

        <div className="hidden md:flex items-center space-x-8 font-headline font-bold tracking-tight">
          {navLinks.map((link) => (
            <a
              key={link.name}
              className={link.active
                ? "text-[#ffffff] border-b border-[#ffffff] pb-1"
                : "text-[#c6c6c6] hover:text-[#ffffff] transition-colors duration-300"}
              href={link.href}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            className="bg-primary text-on-primary px-6 py-2.5 rounded-sm font-bold scale-95 hover:scale-100 duration-200 ease-in-out"
            href="#contact"
          >
            Contacto
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black border-b border-surface-variant flex flex-col p-6 shadow-2xl py-8 gap-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-headline font-medium text-on-surface-variant hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            className="bg-primary text-on-primary px-6 py-3 text-center rounded-sm font-bold"
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contacto
          </a>
        </div>
      )}
    </nav>
  );
}
