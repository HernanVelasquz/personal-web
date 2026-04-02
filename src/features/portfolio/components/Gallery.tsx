export function Gallery() {
  const projects = [
    {
      title: "Dale 2.0 - Grupo Aval",
      description:
        "Rediseño y migración integral de la aplicación para una de las billeteras digitales líderes de Colombia, mejorando la escalabilidad y el flujo de usuario.",
      tags: ["FINTECH", "MÓVIL"],
    },
    {
      title: "Diners Club - Ecuador",
      description:
        "Migración de aplicación bancaria de extremo a extremo enfocada en protocolos de seguridad de alto nivel y modernización de sistemas legados.",
      tags: ["BANCA", "SEGURIDAD"],
    },
    {
      title: "Cotizadores - SURA México",
      description:
        "Plataforma de unificación de servicios diseñada para agilizar los procesos de cotización de seguros a través de una arquitectura de API unificada.",
      tags: ["SERVICIOS", "API MESH"],
    },
  ];

  return (
    <section className="py-24 px-8 max-w-[1440px] mx-auto" id="portfolio">
      <div className="mb-16">
        <h2 className="font-headline text-[4rem] font-black tracking-tighter text-primary/10 select-none uppercase">
          PORTAFOLIO
        </h2>
        <p className="font-headline text-3xl font-bold -mt-10 relative z-10 pl-2 border-l-4 border-primary text-white">
          Casos de Estudio Destacados
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group bg-surface hover:bg-surface-container transition-all duration-500 rounded-sm overflow-hidden flex flex-col"
          >
            <div className="p-8 space-y-4 flex-grow">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="font-label text-[0.6rem] px-2 py-1 bg-surface-container-highest text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-headline text-2xl font-bold text-white">
                {project.title}
              </h3>
              <p className="text-on-surface-variant font-body text-sm leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
