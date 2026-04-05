"use client";

import { useState } from "react";
import { useFaqViewModel } from "../viewModels/useFaqViewModel";

export const FaqAccordion = () => {
  const { items, title, subtitle, loading } = useFaqViewModel();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-8 max-w-360 mx-auto" id="faq">
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <h2 className="font-headline text-4xl font-bold text-white tracking-tight">
            {title}
          </h2>
          <p className="text-on-surface-variant text-lg">
            {subtitle}
          </p>
        </div>
        <div className="col-span-12 lg:col-span-8 space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="border-b border-outline-variant/30 overflow-hidden"
            >
              <button
                className="w-full py-6 flex justify-between items-center text-left hover:text-primary transition-colors group"
                onClick={() => toggleAccordion(index)}
              >
                <span className="font-headline text-xl font-medium text-white group-hover:text-primary transition-colors">
                  {item.question}
                </span>
                <span
                  className={`transform transition-transform duration-300 text-primary ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M19 9l-7 7-7-7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </span>
              </button>
              <div
                className={`transition-all duration-500 ease-in-out ${
                  activeIndex === index ? "max-h-96 pb-8" : "max-h-0"
                }`}
              >
                <p className="text-on-surface-variant leading-relaxed text-lg">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
