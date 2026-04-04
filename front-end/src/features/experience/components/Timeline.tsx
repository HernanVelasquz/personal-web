"use client";

import { useTranslation } from "react-i18next";

export const Timeline = () => {
  const { t } = useTranslation();

  // Use the returnFromTranslation parameter to get an array of jobs translation items
  const jobs = t("experience.jobs", { returnObjects: true }) as Array<{
    period: string;
    role: string;
    description: string;
  }>;

  return (
    <section
      className="py-24 px-8 max-w-360 mx-auto bg-surface-container-lowest"
      id="experience"
    >
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-3">
          <span className="font-label text-on-surface-variant tracking-[0.2em] uppercase text-xs">
            {t("experience.tag")}
          </span>
        </div>
        <div className="col-span-12 lg:col-span-9 space-y-16">
          {jobs.map((exp, index) => {
            const active = index === 0; // Assuming the first item is the active one
            return (
              <div key={index} className="relative pl-12 border-l border-outline-variant/30">
                <div
                  className={`absolute -left-1.25 top-0 w-2 h-2 rounded-full ${
                    active ? "bg-primary" : "bg-outline"
                  }`}
                ></div>
                <div className="space-y-4">
                  <span
                    className={`font-label ${
                      active ? "text-primary" : "text-on-surface-variant"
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
            );
          })}
        </div>
      </div>
    </section>
  );
};
