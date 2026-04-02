"use client";

export function Hero() {
  return (
    <section
      className="min-h-screen flex items-center pt-24 px-8 max-w-[1440px] mx-auto overflow-hidden text-primary"
      id="home"
    >
      <div className="grid grid-cols-12 w-full items-center">
        <div className="col-span-12 lg:col-span-7 space-y-12">
          <h1 className="font-headline font-extrabold text-[3.5rem] leading-[1.1] tracking-tighter text-primary">
            Desarrollador Full Stack <br />{" "}
            <span className="text-outline">&amp; Ingeniero de Sistemas.</span>
          </h1>
          <p className="font-body text-on-surface-variant text-lg max-w-xl leading-relaxed">
            Especializado en el desarrollo de aplicaciones web y móviles robustas, optimización de
            rendimiento, seguridad y pipelines de CI/CD. Transformando desafíos
            complejos en soluciones digitales de alta eficiencia.
          </p>
          <div className="flex items-center gap-6">
            <a
              className="mono-gradient text-on-primary px-8 py-4 font-bold rounded-sm hover:opacity-90 transition-opacity"
              href="#contact"
            >
              Trabaja conmigo
            </a>
            <a
              className="border border-outline/30 px-8 py-4 font-bold rounded-sm hover:bg-surface-container-low transition-colors"
              href="#portfolio"
            >
              Ver Proyectos
            </a>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5 relative mt-20 lg:mt-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10"></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Hernán David Velásquez Meriño"
            className="w-full h-auto grayscale contrast-110 opacity-90 rounded-sm"
            src="https://lh3.googleusercontent.com/aida/ADBb0ujanlasaTfzW_CETWA25P6zoYWA9LfjBR6J8ZUe5wCUx-IbFUV4CGX6ICQ4j9O4tU7I7HKKurwcI9MCYQ6z1q3iuCFu7ZOOi_OvHjvtGht3ewGxodk3TCS_fCmV0P3NMVwBVS8a1Uj_XTxnD69X28JG4z0EWZesvl4634DNTEDR6Isa2EdeTmnNRzDCMMaaNrx7za801XlMjoElb4F6kUbNezWiFGRUNjTdKQjnvsGaHC9WzwEdt_wSz881S5vv9Aiw9J4ZmE_03t8"
          />
        </div>
      </div>
    </section>
  );
}
