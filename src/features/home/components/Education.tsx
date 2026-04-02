
export function Education() {
  return (
    <section
      className="py-24 px-8 max-w-[1440px] mx-auto bg-surface-container-lowest"
      id="studies"
    >
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-3">
          <span className="font-label text-on-surface-variant tracking-[0.2em] uppercase text-xs">
            02. FORMACIÓN
          </span>
        </div>
        <div className="col-span-12 lg:col-span-9">
          <div className="space-y-12">
            <div className="group border-b border-outline-variant/20 pb-8 flex flex-col md:flex-row justify-between md:items-baseline gap-4">
              <div>
                <h3 className="font-headline text-2xl font-bold text-primary group-hover:pl-4 transition-all duration-300">
                  Ingeniería de Sistemas
                </h3>
                <p className="text-on-surface-variant font-body mt-2">
                  CORPORACIÓN UNIVERSITARIA DEL CARIBE CECAR
                </p>
              </div>
              <span className="font-label text-on-surface-variant shrink-0">
                Esperado Mayo 2025
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
