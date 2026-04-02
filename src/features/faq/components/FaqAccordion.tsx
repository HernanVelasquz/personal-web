import React from "react";

export function FaqAccordion() {
  const faqs = [
    {
      question: "Ubicación de Trabajo y Disponibilidad",
      answer: "Residente en Colombia, estoy totalmente equipado y con experiencia en entornos remotos a través de múltiples zonas horarias (EST/CET/BRT).",
    },
    {
      question: "Especialización Técnica Principal",
      answer: "Cierro la brecha entre backends de alto rendimiento en Java/Spring Boot y frontends fluidos en React/Next.js, gestionados mediante Docker/K8s en AWS.",
    },
    {
      question: "Situación Académica",
      answer: "Estoy cursando mi último año de Ingeniería de Sistemas, aportando tanto rigor académico como una significativa experiencia en la industria.",
    },
  ];

  return (
    <section
      className="py-24 px-8 max-w-[1440px] mx-auto bg-surface-container-lowest relative overflow-hidden"
      id="faq"
    >
      <div className="absolute right-0 top-0 opacity-5 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
        <span className="material-symbols-outlined text-[30rem]">
          terminal
        </span>
      </div>
      <div className="grid grid-cols-12 gap-12 relative z-10">
        <div className="col-span-12 lg:col-span-4">
          <h2 className="font-headline text-3xl font-bold mb-6 text-white">
            Datos rápidos.
          </h2>
          <p className="text-on-surface-variant leading-relaxed">
            Información esencial sobre mi perfil profesional y disponibilidad.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-8 space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-surface p-6 rounded-sm cursor-pointer transition-all duration-300"
            >
              <summary className="flex justify-between items-center list-none font-bold text-lg text-white">
                {faq.question}
                <span className="material-symbols-outlined group-open:rotate-180 transition-transform text-white">
                  expand_more
                </span>
              </summary>
              <div className="mt-4 text-on-surface-variant leading-relaxed text-sm">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
