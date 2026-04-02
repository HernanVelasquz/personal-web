import React from "react";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section className="py-24 px-8 max-w-[1440px] mx-auto bg-black" id="contact">
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-5 space-y-12">
          <h2 className="font-headline text-4xl font-extrabold text-primary">
            Inicia una conversación.
          </h2>
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="font-label text-on-surface-variant uppercase text-xs tracking-widest">
                Correo Electrónico
              </p>
              <a
                className="text-xl font-bold hover:text-primary transition-colors text-white"
                href="mailto:hernanvelasquez025@gmail.com"
              >
                hernanvelasquez025@gmail.com
              </a>
            </div>
            <div className="space-y-2">
              <p className="font-label text-on-surface-variant uppercase text-xs tracking-widest">
                Teléfono
              </p>
              <a
                className="text-xl font-bold hover:text-primary transition-colors text-white"
                href="tel:+573017562594"
              >
                +57 301 756 2594
              </a>
            </div>
            <div className="space-y-4 pt-4">
              <p className="font-label text-on-surface-variant uppercase text-xs tracking-widest">
                Conectar
              </p>
              <div className="flex gap-4">
                <a
                  className="w-12 h-12 flex items-center justify-center border border-outline-variant/30 hover:border-primary transition-all"
                  href="#"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt="LinkedIn"
                    className="w-5 h-5 invert"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLvyP08foTJK4nJgLWQaHBw1mnH3Be3tCsD1S4r2tk9b3Fa6x1IDOyhQz3kPFECgMOfH0hIuHy2MjHqiiIkWXQiBg-PtOgzh2OL33GY3ophQxCE3OTOv3D5SJgg7ckqapgkGV7VfWYhC5bcX3FRp0TUx57dXdu60qQHUpGa7Gt4fGawTojg_4xCLLzsHREDwdY0NRsjlaiEXkhPdIApn048J21na0jdtJtHDEhqN4XXY3SXAkAcnWVNSPSzb_U8LQ-oA0Z0aUmWIoc"
                  />
                </a>
                <a
                  className="w-12 h-12 flex items-center justify-center border border-outline-variant/30 hover:border-primary transition-all"
                  href="#"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt="GitHub"
                    className="w-5 h-5 invert"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtyHvPFNHt-DcV9c4mXvAcvqZ1ww8uQnEcwpGbRyh-VbxBOztLzpzTP16s226h1pzKwIidNgerDxJFFohFMhxgHJCt2Zx95vspKb9APQbF7hkssmuBmh97J3cDAKfXNYMvf3WR5DYsbJbj5YqxWQ1g9oODmCMmbL8sSJGwvF8c4FdMM7STJDbkA_mUMmBN4uC0dOAXUj5S5drvgXNZqy8JVa3NXeRKsHtojsJ4-oM6XktJiRRWZisfPuAmbrRsOtkvcHc_GvCHf5Ls"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
