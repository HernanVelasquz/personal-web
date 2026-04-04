"use client";

import { useTranslation } from "react-i18next";

export const Gallery = () => {
  const { t } = useTranslation();

  const projects = t("portfolio.projects", { returnObjects: true }) as Array<{
    title: string;
    description: string;
    tags: string[];
  }>;

  return (
    <section className="py-24 px-8 max-w-360 mx-auto" id="portfolio">
      <div className="mb-16">
        <h2 className="font-headline text-[4rem] font-black tracking-tighter text-primary/10 select-none uppercase">
          {t("portfolio.bgTitle")}
        </h2>
        {/* Adjusted spacing from -mt-10 to -mt-5 as requested */}
        <p className="font-headline text-3xl font-bold -mt-5 relative z-10 pl-2 border-l-4 border-primary text-white">
          {t("portfolio.title")}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group bg-surface hover:bg-surface-container transition-all duration-500 rounded-sm overflow-hidden flex flex-col"
          >
            <div className="p-8 space-y-4 grow">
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
};
