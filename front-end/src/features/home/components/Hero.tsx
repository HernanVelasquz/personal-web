"use client";

import Image from "next/image";
import { useHeroViewModel } from "../viewModels/useHeroViewModel";

export const Hero = () => {
  const { data, loading } = useHeroViewModel();

  return (
    <section
      className="min-h-screen flex items-center pt-24 px-8 max-w-360 mx-auto overflow-hidden text-primary"
      id="home"
    >
      <div className="grid grid-cols-12 w-full items-center">
        <div className="col-span-12 lg:col-span-7 space-y-12 z-20">
          <h1 className="font-headline font-extrabold text-5xl md:text-[3.5rem] leading-[1.1] tracking-tighter text-primary">
            {data.title1} <br />{" "}
            <span className="text-outline">{data.title2}</span>
          </h1>
          <p className="font-body text-on-surface-variant text-lg max-w-xl leading-relaxed">
            {data.description}
          </p>
          <div className="flex items-center gap-6">
            <a
              className="mono-gradient text-on-primary px-8 py-4 font-bold rounded-sm hover:opacity-90 transition-opacity"
              href="#contact"
            >
              {data.workWithMe}
            </a>
            <a
              className="border border-outline/30 px-8 py-4 font-bold rounded-sm hover:bg-surface-container-low transition-colors"
              href="#portfolio"
            >
              {data.viewProjects}
            </a>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5 relative mt-20 lg:mt-0 flex justify-center lg:justify-end">
          <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent z-10"></div>
          {data.profileImage?.url && (
            <Image
              alt={data.profileImage.alternativeText || "Profile Picture"}
              className="w-full h-auto max-w-xl grayscale contrast-110 opacity-90 rounded-sm object-cover shadow-2xl"
              src={data.profileImage.url}
              width={600}
              height={800}
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
};
