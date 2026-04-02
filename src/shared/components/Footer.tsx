export function Footer() {
  return (
    <footer className="w-full py-16 bg-black border-t border-white/5">
      <div className="flex flex-col items-center justify-center space-y-6">
        <div className="flex space-x-8">
          <a
            className="font-body text-[0.75rem] uppercase tracking-widest text-[#c6c6c6] hover:text-[#ffffff] transition-all opacity-80 hover:opacity-100"
            href="#"
          >
            LinkedIn
          </a>
          <a
            className="font-body text-[0.75rem] uppercase tracking-widest text-[#c6c6c6] hover:text-[#ffffff] transition-all opacity-80 hover:opacity-100"
            href="#"
          >
            GitHub
          </a>
        </div>
        <p className="font-body text-[0.75rem] uppercase tracking-widest text-[#c6c6c6] text-center">
          © {new Date().getFullYear()} Hernán David Velásquez Meriño. Profesional en Ingeniería de Sistemas.
        </p>
      </div>
    </footer>
  );
}
