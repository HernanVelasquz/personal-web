"use client";

import { useFooterViewModel } from "../viewModels/useFooterViewModel";

export const Footer = () => {
  const { data, loading } = useFooterViewModel();

  return (
    <footer className="w-full py-16 bg-black border-t border-white/5">
      <div className="flex flex-col items-center justify-center space-y-6">
        <div className="flex space-x-8">
          <a
            className="font-body text-[0.75rem] uppercase tracking-widest text-on-surface-variant hover:text-[#ffffff] transition-all opacity-80 hover:opacity-100"
            href="https://linkedin.com/in/hernanvelasquez"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="font-body text-[0.75rem] uppercase tracking-widest text-on-surface-variant hover:text-[#ffffff] transition-all opacity-80 hover:opacity-100"
            href="https://github.com/hernanvelasquez"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
        <p className="font-body text-[0.75rem] uppercase tracking-widest text-on-surface-variant text-center">
          {data.copyright}
        </p>
      </div>
    </footer>
  );
};
