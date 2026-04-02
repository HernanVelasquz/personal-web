"use client";

import { useTranslation } from "react-i18next";

export const TechGrid = () => {
  const { t } = useTranslation();

  const techItems = [
    { icon: "terminal", label: "Java / Spring Boot" },
    { icon: "settings_ethernet", label: "C# / .NET" },
    { icon: "code", label: "TypeScript" },
    { icon: "layers", label: "Next.js / React" },
    { icon: "token", label: "Vue.js" },
    { icon: "dns", label: "Node.js" },
    { icon: "cloud", label: "AWS" },
    { icon: "deployed_code", label: "Docker" },
    { icon: "hub", label: "Kubernetes" },
    { icon: "palette", label: "TailwindCSS" },
  ];

  return (
    <section className="py-24 px-8 max-w-360 mx-auto bg-black" id="tech">
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-3">
          <span className="font-label text-on-surface-variant tracking-[0.2em] uppercase text-xs">
            {t("tech.tag")}
          </span>
        </div>
        <div className="col-span-12 lg:col-span-9 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-1">
          {techItems.map((item, index) => (
            <div
              key={index}
              className="bg-surface-container p-6 flex flex-col items-center justify-center space-y-3 hover:bg-surface-bright transition-colors duration-300 text-center"
            >
              <span className="material-symbols-outlined text-2xl text-white">
                {item.icon}
              </span>
              <span className="font-label text-[0.65rem] tracking-widest uppercase text-white">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
