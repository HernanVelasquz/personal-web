import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { fetchStrapi } from "@/shared/utils/strapi";
import { contactSchema, ContactFormData } from "../schemas/contact.schema";

export interface ContactContent {
  title: string;
  emailLabel: string;
  phoneLabel: string;
  connectLabel: string;
  successTitle: string;
  successMessage: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabelForm: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  sending: string;
  submit: string;
}

export function useContactViewModel() {
  const { i18n, t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [content, setContent] = useState<ContactContent | null>(null);

  useEffect(() => {
    const fetchContactContent = async () => {
      try {
        const locale = i18n.language || 'es';
        const res = await fetchStrapi<any>('contact', { locale });
        if (res?.data) {
          setContent(res.data);
        }
      } catch (err) {
        console.error('Contact Content Error:', err);
      }
    };
    fetchContactContent();
  }, [i18n.language]);

  const data: ContactContent = {
    title: content?.title || t('contact.title'),
    emailLabel: content?.emailLabel || t('contact.emailLabel'),
    phoneLabel: content?.phoneLabel || t('contact.phoneLabel'),
    connectLabel: content?.connectLabel || t('contact.connectLabel'),
    successTitle: content?.successTitle || t('contact.form.successTitle'),
    successMessage: content?.successMessage || t('contact.form.successMessage'),
    nameLabel: content?.nameLabel || t('contact.form.nameLabel'),
    namePlaceholder: content?.namePlaceholder || t('contact.form.namePlaceholder'),
    emailLabelForm: content?.emailLabelForm || t('contact.form.emailLabel'),
    emailPlaceholder: content?.emailPlaceholder || t('contact.form.emailPlaceholder'),
    messageLabel: content?.messageLabel || t('contact.form.messageLabel'),
    messagePlaceholder: content?.messagePlaceholder || t('contact.form.messagePlaceholder'),
    sending: content?.sending || t('contact.form.sending'),
    submit: content?.submit || t('contact.form.submit'),
  };

  const formOptions = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (formData: ContactFormData) => {
    setIsSubmitting(true);
    try {
      // simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Form submitted", formData);
      setSubmitSuccess(true);
      formOptions.reset();
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    ...formOptions,
    isSubmitting,
    submitSuccess,
    data,
    onSubmit: formOptions.handleSubmit(onSubmit),
  };
}
