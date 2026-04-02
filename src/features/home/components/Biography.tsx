export function Biography() {
  return (
    <section className="py-24 px-8 max-w-[1440px] mx-auto bg-black text-on-surface" id="who">
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-3">
          <span className="font-label text-on-surface-variant tracking-[0.2em] uppercase text-xs">
            01. Identidad
          </span>
        </div>
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <h2 className="font-headline text-3xl font-bold">
            Ingeniería de software escalable desde Colombia.
          </h2>
          <div className="space-y-6 text-on-surface text-lg leading-relaxed max-w-3xl">
            <p>
              Soy un Desarrollador Full Stack ubicado en Colombia, trabajando de
              forma remota para proyectos globales. Mi enfoque principal es la
              arquitectura de ecosistemas web y móviles seguros, optimizados y
              escalables.
            </p>
            <p>
              Con experiencia que abarca todo el ciclo de vida del desarrollo —desde
              la lógica del backend en Java y .NET hasta frameworks modernos de
              frontend— me especializo en crear experiencias de usuario fluidas
              respaldadas por rigurosos estándares de seguridad y flujos de CI/CD
              automatizados.
            </p>
            <div className="flex gap-12 pt-4">
              <div>
                <span className="block text-xs font-label uppercase tracking-widest text-on-surface-variant">
                  Idiomas
                </span>
                <span className="font-bold text-white">Español (Nativo) / Inglés (B1)</span>
              </div>
              <div>
                <span className="block text-xs font-label uppercase tracking-widest text-on-surface-variant">
                  Estado
                </span>
                <span className="font-bold text-green-500">Disponible para Remoto</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
