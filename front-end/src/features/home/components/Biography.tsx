"use client";

import { useBiographyViewModel } from "../viewModels/useBiographyViewModel";

export const Biography = () => {
  const { data, loading } = useBiographyViewModel();

  return (
    <section className="py-24 px-8 max-w-360 mx-auto bg-black text-on-surface" id="who">
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-3">
          <span className="font-label text-on-surface-variant tracking-[0.2em] uppercase text-xs">
            {data.tag}
          </span>
        </div>
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <h2 className="font-headline text-3xl font-bold">
            {data.title}
          </h2>
          <div className="space-y-6 text-on-surface text-lg leading-relaxed max-w-3xl">
            <p>{data.p1}</p>
            <p>{data.p2}</p>
            <div className="flex gap-12 pt-4">
              <div>
                <span className="block text-xs font-label uppercase tracking-widest text-on-surface-variant">
                  {data.languagesLabel}
                </span>
                <span className="font-bold text-white">
                  {data.languagesText}
                </span>
              </div>
              <div>
                <span className="block text-xs font-label uppercase tracking-widest text-on-surface-variant">
                  {data.statusLabel}
                </span>
                <span className="font-bold text-green-500">
                  {data.statusText}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
