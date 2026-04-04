"use client";

import { useTranslation } from "react-i18next";

export const Biography = () => {
  const { t } = useTranslation();

  return (
    <section className="py-24 px-8 max-w-360 mx-auto bg-black text-on-surface" id="who">
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-3">
          <span className="font-label text-on-surface-variant tracking-[0.2em] uppercase text-xs">
            {t("biography.tag")}
          </span>
        </div>
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <h2 className="font-headline text-3xl font-bold">
            {t("biography.title")}
          </h2>
          <div className="space-y-6 text-on-surface text-lg leading-relaxed max-w-3xl">
            <p>{t("biography.p1")}</p>
            <p>{t("biography.p2")}</p>
            <div className="flex gap-12 pt-4">
              <div>
                <span className="block text-xs font-label uppercase tracking-widest text-on-surface-variant">
                  {t("biography.languagesLabel")}
                </span>
                <span className="font-bold text-white">
                  {t("biography.languagesText")}
                </span>
              </div>
              <div>
                <span className="block text-xs font-label uppercase tracking-widest text-on-surface-variant">
                  {t("biography.statusLabel")}
                </span>
                <span className="font-bold text-green-500">
                  {t("biography.statusText")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
