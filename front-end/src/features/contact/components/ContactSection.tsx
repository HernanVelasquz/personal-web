"use client";

import { useContactViewModel } from "../viewModels/useContactViewModel";
import { ContactForm } from "./ContactForm";

export const ContactSection = () => {
  const { data, isSubmitting, submitSuccess, onSubmit, register, formState } = useContactViewModel();

  return (
    <section className="py-24 px-8 max-w-360 mx-auto" id="contact">
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-5 space-y-12">
          <div className="space-y-4">
            <h2 className="font-headline text-5xl font-bold text-white tracking-tight">
              {data.title}
            </h2>
          </div>

          <div className="space-y-8">
            <div>
              <span className="block text-xs font-label uppercase tracking-widest text-on-surface-variant mb-2">
                {data.emailLabel}
              </span>
              <a
                className="text-2xl font-headline text-white hover:text-primary transition-colors hover:underline"
                href="mailto:hernandavidvelasquez@gmail.com"
              >
                hernandavidvelasquez@gmail.com
              </a>
            </div>

            <div>
              <span className="block text-xs font-label uppercase tracking-widest text-on-surface-variant mb-2">
                {data.phoneLabel}
              </span>
              <a
                className="text-2xl font-headline text-white hover:text-primary transition-colors hover:underline"
                href="https://wa.me/573012351234"
                target="_blank"
                rel="noopener noreferrer"
              >
                +57 301 235 1234
              </a>
            </div>

            <div>
              <span className="block text-xs font-label uppercase tracking-widest text-on-surface-variant mb-2">
                {data.connectLabel}
              </span>
              <div className="flex gap-6">
                {["LinkedIn", "GitHub", "Twitter"].map((social) => (
                  <a
                    key={social}
                    className="text-on-surface-variant hover:text-white transition-colors"
                    href="#"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <div className="bg-surface-container p-8 lg:p-12 rounded-sm relative overflow-hidden">
            {submitSuccess ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                  <svg
                    className="w-8 h-8 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M5 13l4 4L19 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-headline font-bold text-white">
                  {data.successTitle}
                </h3>
                <p className="text-on-surface-variant max-w-sm">
                  {data.successMessage}
                </p>
              </div>
            ) : (
              <ContactForm
                isSubmitting={isSubmitting}
                onSubmit={onSubmit}
                register={register}
                errors={formState.errors}
                labels={{
                  name: data.nameLabel,
                  namePlaceholder: data.namePlaceholder,
                  email: data.emailLabelForm,
                  emailPlaceholder: data.emailPlaceholder,
                  message: data.messageLabel,
                  messagePlaceholder: data.messagePlaceholder,
                  submit: data.submit,
                  sending: data.sending
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
