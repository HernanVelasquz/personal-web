"use client";

import React from "react";
import { useContactViewModel } from "../viewModels/useContactViewModel";

export function ContactForm() {
  const { register, formState: { errors }, onSubmit, isSubmitting, submitSuccess } = useContactViewModel();

  if (submitSuccess) {
    return (
      <div className="flex flex-col items-center justify-center p-8 border border-outline-variant/30 bg-surface-container-low text-center w-full h-full animate-in fade-in zoom-in duration-300">
        <h3 className="mb-2 text-green-400 font-headline text-2xl font-bold">¡Mensaje Enviado!</h3>
        <p className="text-on-surface-variant font-body">Gracias por contactarme. Te responderé a la brevedad posible.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="font-label text-[0.7rem] text-on-surface-variant uppercase tracking-widest">
            Tu Nombre
          </label>
          <input
            {...register("name")}
            disabled={isSubmitting}
            className={`w-full bg-transparent border-b ${
              errors.name ? "border-error" : "border-outline-variant/30 focus:border-primary"
            } focus:ring-0 transition-colors py-3 px-0 text-primary`}
            placeholder="John Doe"
            type="text"
          />
          {errors.name && <p className="text-error text-xs">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="font-label text-[0.7rem] text-on-surface-variant uppercase tracking-widest">
            Correo Electrónico
          </label>
          <input
            {...register("email")}
            disabled={isSubmitting}
            className={`w-full bg-transparent border-b ${
              errors.email ? "border-error" : "border-outline-variant/30 focus:border-primary"
            } focus:ring-0 transition-colors py-3 px-0 text-primary`}
            placeholder="john@example.com"
            type="email"
          />
          {errors.email && <p className="text-error text-xs">{errors.email.message}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <label className="font-label text-[0.7rem] text-on-surface-variant uppercase tracking-widest">
          Mensaje
        </label>
        <textarea
          {...register("message")}
          disabled={isSubmitting}
          className={`w-full bg-transparent border-b ${
            errors.message ? "border-error" : "border-outline-variant/30 focus:border-primary"
          } focus:ring-0 transition-colors py-3 px-0 text-primary resize-y`}
          placeholder="¿Cómo puedo ayudarte en tu próximo proyecto?"
          rows={4}
        ></textarea>
        {errors.message && <p className="text-error text-xs">{errors.message.message}</p>}
      </div>
      <button
        disabled={isSubmitting}
        className="mono-gradient text-on-primary px-12 py-5 font-bold rounded-sm w-full md:w-auto disabled:opacity-50"
        type="submit"
      >
        {isSubmitting ? "Enviando..." : "Enviar Consulta"}
      </button>
    </form>
  );
}
