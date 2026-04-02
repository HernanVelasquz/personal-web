import React from "react";

export function Timeline() {
  const experiences = [
    {
      period: "AGO 2025 — ACTUALIDAD",
      role: "Desarrollador Full Stack @ Carvajal Tecnologías y Servicios",
      description: "Construyendo aplicaciones empresariales con un enfoque en eficiencia de extremo a extremo y arquitecturas de backend robustas.",
      active: true,
    },
    {
      period: "OCT 2024 — SEPT 2025",
      role: "Desarrollador Frontend @ KronosDS S.A.S.",
      description: "Liderazgo de iniciativas frontend enfocadas en la optimización del rendimiento e implementación de UI/UX moderna utilizando ecosistemas React y Vue.",
      active: false,
    },
    {
      period: "AGO 2022 — ABRIL 2024",
      role: "Desarrollador Full Stack @ Sofka Technologies",
      description: "Contribución a migraciones bancarias y financieras de alto impacto, garantizando el cumplimiento de seguridad y la estabilidad del sistema.",
      active: false,
    },
  ];

  return (
    <section
      className="py-24 px-8 max-w-[1440px] mx-auto bg-surface-container-lowest"
      id="experience"
    >
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-3">
          <span className="font-label text-on-surface-variant tracking-[0.2em] uppercase text-xs">
            04. TRAYECTORIA
          </span>
        </div>
        <div className="col-span-12 lg:col-span-9 space-y-16">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-12 border-l border-outline-variant/30">
              <div
                className={`absolute -left-[5px] top-0 w-2 h-2 rounded-full ${
                  exp.active ? "bg-primary" : "bg-outline"
                }`}
              ></div>
              <div className="space-y-4">
                <span
                  className={`font-label ${
                    exp.active ? "text-primary" : "text-on-surface-variant"
                  }`}
                >
                  {exp.period}
                </span>
                <h3 className="font-headline text-2xl font-bold text-white">
                  {exp.role}
                </h3>
                <p className="text-on-surface-variant leading-relaxed max-w-2xl">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
