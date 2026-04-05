"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { ContactFormData } from "../schemas/contact.schema";

interface ContactFormProps {
  register: UseFormRegister<ContactFormData>;
  errors: FieldErrors<ContactFormData>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isSubmitting: boolean;
  labels: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
  };
}

export const ContactForm = ({
  register,
  errors,
  onSubmit,
  isSubmitting,
  labels,
}: ContactFormProps) => {
  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="font-label text-[0.7rem] text-on-surface-variant uppercase tracking-widest">
            {labels.name}
          </label>
          <input
            {...register("name")}
            disabled={isSubmitting}
            className={`w-full bg-transparent border-b ${
              errors.name ? "border-error" : "border-outline-variant/30 focus:border-primary"
            } focus:ring-0 transition-colors py-3 px-0 text-primary uppercase placeholder:text-on-surface-variant/30`}
            placeholder={labels.namePlaceholder}
            type="text"
          />
          {errors.name && <p className="text-error text-[0.6rem] mt-1 uppercase tracking-tighter font-label">{errors.name.message as string}</p>}
        </div>
        <div className="space-y-2">
          <label className="font-label text-[0.7rem] text-on-surface-variant uppercase tracking-widest">
            {labels.email}
          </label>
          <input
            {...register("email")}
            disabled={isSubmitting}
            className={`w-full bg-transparent border-b ${
              errors.email ? "border-error" : "border-outline-variant/30 focus:border-primary"
            } focus:ring-0 transition-colors py-3 px-0 text-primary uppercase placeholder:text-on-surface-variant/30`}
            placeholder={labels.emailPlaceholder}
            type="email"
          />
          {errors.email && <p className="text-error text-[0.6rem] mt-1 uppercase tracking-tighter font-label">{errors.email.message as string}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <label className="font-label text-[0.7rem] text-on-surface-variant uppercase tracking-widest">
          {labels.message}
        </label>
        <textarea
          {...register("message")}
          disabled={isSubmitting}
          className={`w-full bg-transparent border-b ${
            errors.message ? "border-error" : "border-outline-variant/30 focus:border-primary"
          } focus:ring-0 transition-colors py-3 px-0 text-primary resize-y uppercase placeholder:text-on-surface-variant/30`}
          placeholder={labels.messagePlaceholder}
          rows={4}
        ></textarea>
        {errors.message && <p className="text-error text-[0.6rem] mt-1 uppercase tracking-tighter font-label">{errors.message.message as string}</p>}
      </div>
      <button
        disabled={isSubmitting}
        className="mono-gradient text-on-primary px-12 py-5 font-bold rounded-sm w-full md:w-auto disabled:opacity-50 transition-all hover:opacity-90"
        type="submit"
      >
        {isSubmitting ? labels.sending : labels.submit}
      </button>
    </form>
  );
};
