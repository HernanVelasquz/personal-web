"use client";

import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { name: t("header.home"), href: "#home", active: true },
    { name: t("header.identity"), href: "#who" },
    { name: t("header.education"), href: "#studies" },
    { name: t("header.arsenal"), href: "#tech" },
    { name: t("header.experience"), href: "#experience" },
    { name: t("header.portfolio"), href: "#portfolio" },
    { name: t("header.faq"), href: "#faq" },
  ];

  const changeLanguage = () => {
    const newLang = i18n.language === "es" ? "en" : "es";
    i18n.changeLanguage(newLang);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-md">
      <div className="flex justify-between items-center max-w-360 mx-auto px-8 py-6">
        <div className="text-xl font-black text-[#ffffff] tracking-tighter font-headline">
          Hernán David Velásquez Meriño
        </div>

        <div className="hidden md:flex items-center space-x-8 font-headline font-bold tracking-tight">
          {navLinks.map((link) => (
            <a
              key={link.name}
              className={link.active
                ? "text-[#ffffff] border-b border-[#ffffff] pb-1"
                : "text-on-surface-variant hover:text-[#ffffff] transition-colors duration-300"}
              href={link.href}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={changeLanguage}
            className="flex items-center gap-2 text-on-surface-variant hover:text-white transition-colors"
          >
            <Globe className="w-5 h-5" />
            <span className="font-bold uppercase text-sm">{mounted ? i18n.language : "..."}</span>
          </button>
          <a
            className="bg-primary text-on-primary px-6 py-2.5 rounded-sm font-bold scale-95 hover:scale-100 duration-200 ease-in-out"
            href="#contact"
          >
            {t("header.contact")}
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={changeLanguage}
            className="text-on-surface-variant hover:text-white transition-colors"
          >
            <span className="font-bold uppercase text-sm block">{mounted ? i18n.language : "..."}</span>
          </button>
          <button
            className="text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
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
            {t("header.contact")}
          </a>
        </div>
      )}
    </nav>
  );
};
